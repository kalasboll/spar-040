(() => {
  'use strict';

  const SPOTS = window.SPOTS || [];
  const STORE_KEY = 'spar040.v1';
  const MAX_ACCURACY = 80; // meter. Sämre GPS än så låser inte upp något.
  const HOME_VIEW = { center: [12.992, 55.592], zoom: 11.4, pitch: 48, bearing: -12 };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = window.matchMedia('(min-width: 900px)');
  const $ = (id) => document.getElementById(id);

  const el = {
    sheet: $('sheet'), sheetToggle: $('sheetToggle'), count: $('count'), segments: $('segments'),
    focus: $('focus'), list: $('trackList'), chip: $('gpsChip'), testBanner: $('testBanner'),
    introDlg: $('introDlg'), unlockDlg: $('unlockDlg'), menuDlg: $('menuDlg'),
    testToggle: $('testToggle'), resetBtn: $('resetBtn')
  };

  // ---------- Sparat läge ----------

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function save() {
    if (state.test) return; // testläget sparar ingenting
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ unlocked: state.unlocked, started: state.started }));
    } catch (e) { /* privat läge eller fullt: jakten funkar ändå tills sidan stängs */ }
  }

  const saved = load();
  const state = {
    unlocked: saved.unlocked || {},
    started: !!saved.started,
    test: false,
    pos: null,          // { lat, lng, acc }
    gps: 'off',         // off | search | on | denied | unavailable | insecure
    selected: null,     // id på spåret i fokus
    userPicked: false   // true när användaren själv valt spår, annars följer fokus närmaste låsta
  };
  let realUnlocked = null; // riktiga upplåsningar, undanlagda medan testläget är på

  // ---------- Geometri ----------

  const rad = (d) => d * Math.PI / 180;

  function distance(a, b) {
    const R = 6371000;
    const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function bearing(a, b) {
    const y = Math.sin(rad(b.lng - a.lng)) * Math.cos(rad(b.lat));
    const x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lng - a.lng));
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }

  function circle(lng, lat, radius, steps = 48) {
    const ring = [];
    const dLat = radius / 111320;
    const dLng = radius / (111320 * Math.cos(rad(lat)));
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * 2 * Math.PI;
      ring.push([lng + dLng * Math.cos(t), lat + dLat * Math.sin(t)]);
    }
    return { type: 'Polygon', coordinates: [ring] };
  }

  function fmtDist(m) {
    if (m < 50) return Math.round(m) + ' m';
    if (m < 1000) return Math.round(m / 10) * 10 + ' m';
    if (m < 10000) return (m / 1000).toFixed(1).replace('.', ',') + ' km';
    return Math.round(m / 1000) + ' km';
  }

  const COMPASS = ['norr', 'nordost', 'öster', 'sydost', 'söder', 'sydväst', 'väster', 'nordväst'];
  const compass = (deg) => COMPASS[Math.round(deg / 45) % 8];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Spårens läge ----------

  const isUnlocked = (s) => !!state.unlocked[s.id];
  const byId = (id) => SPOTS.find((s) => s.id === id);
  const distTo = (s) => (state.pos ? distance(state.pos, s) : null);
  const unlockedCount = () => SPOTS.filter(isUnlocked).length;

  function nearestLocked() {
    const locked = SPOTS.filter((s) => !isUnlocked(s));
    if (!locked.length) return null;
    if (!state.pos) return locked[0];
    return locked.reduce((best, s) => (distTo(s) < distTo(best) ? s : best));
  }

  function focusSpot() {
    if (state.userPicked && state.selected && byId(state.selected)) return byId(state.selected);
    return nearestLocked() || SPOTS[SPOTS.length - 1];
  }

  // ---------- Karta ----------

  let map = null;
  let mapReady = false;
  let meMarker = null;
  const pins = new Map();

  function mapStyle() {
    const C = {
      land: '#0c0d14', water: '#0f1838', green: '#0e1814', sand: '#17161a',
      path: '#232534', minor: '#2a2c3c', mid: '#4a3a36', major: '#b96a22', glow: '#ff8a1f',
      rail: '#4d4478', pier: '#2c2e3d', bldg: '#191b29',
      label: '#a39eb3', labelDim: '#6d697b', labelBig: '#ece8e0', halo: '#0a0b11', waterLabel: '#4c5da3'
    };
    const cls = (...c) => ['match', ['get', 'class'], c, true, false];
    const w = (z10, z14, z18) => ['interpolate', ['exponential', 1.5], ['zoom'], 10, z10, 14, z14, 18, z18];
    const name = ['coalesce', ['get', 'name:latin'], ['get', 'name']];
    const road = (id, filter, paint, extra = {}) => ({
      id, type: 'line', source: 'omt', 'source-layer': 'transportation', filter,
      layout: { 'line-cap': 'round', 'line-join': 'round' }, paint, ...extra
    });
    return {
      version: 8,
      glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
      sources: { omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
      layers: [
        { id: 'land', type: 'background', paint: { 'background-color': C.land } },
        { id: 'landcover', type: 'fill', source: 'omt', 'source-layer': 'landcover',
          paint: { 'fill-color': ['match', ['get', 'class'], 'sand', C.sand, 'farmland', C.land, C.green] } },
        { id: 'park', type: 'fill', source: 'omt', 'source-layer': 'park', paint: { 'fill-color': C.green } },
        { id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: { 'fill-color': C.water } },
        { id: 'waterway', type: 'line', source: 'omt', 'source-layer': 'waterway', paint: { 'line-color': C.water, 'line-width': 1.5 } },
        road('pier', cls('pier'), { 'line-color': C.pier, 'line-width': w(0.6, 1.6, 7) }),
        road('road-path', cls('path', 'track'), { 'line-color': C.path, 'line-width': w(0.3, 0.8, 3), 'line-dasharray': [2, 2] }, { minzoom: 14, layout: {} }),
        road('road-minor', cls('minor', 'service', 'busway'), { 'line-color': C.minor, 'line-width': w(0.3, 1.2, 9) }, { minzoom: 12 }),
        road('road-mid', cls('secondary', 'tertiary'), { 'line-color': C.mid, 'line-width': w(0.6, 2.2, 13) }),
        road('road-major-glow', cls('motorway', 'trunk', 'primary'), { 'line-color': C.glow, 'line-opacity': 0.2, 'line-blur': w(2, 5, 14), 'line-width': w(3, 9, 30) }),
        road('road-major', cls('motorway', 'trunk', 'primary'), { 'line-color': C.major, 'line-width': w(0.9, 2.6, 14) }),
        road('rail', cls('rail', 'transit'), { 'line-color': C.rail, 'line-width': w(0.5, 1.1, 3), 'line-dasharray': [4, 3] }, { layout: {} }),
        { id: 'building-3d', type: 'fill-extrusion', source: 'omt', 'source-layer': 'building', minzoom: 13,
          paint: {
            'fill-extrusion-color': C.bldg,
            'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 6],
            'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
            'fill-extrusion-opacity': 0.92
          } },
        { id: 'water-label', type: 'symbol', source: 'omt', 'source-layer': 'water_name',
          layout: { 'text-field': name, 'text-font': ['Noto Sans Italic'], 'text-size': 12, 'text-letter-spacing': 0.15, 'text-max-width': 6 },
          paint: { 'text-color': C.waterLabel, 'text-halo-color': C.water, 'text-halo-width': 1 } },
        { id: 'road-label', type: 'symbol', source: 'omt', 'source-layer': 'transportation_name', minzoom: 14.5,
          layout: { 'symbol-placement': 'line', 'text-field': name, 'text-font': ['Noto Sans Regular'], 'text-size': 10.5 },
          paint: { 'text-color': C.labelDim, 'text-halo-color': C.halo, 'text-halo-width': 1.2 } },
        { id: 'place-small', type: 'symbol', source: 'omt', 'source-layer': 'place', minzoom: 11.5,
          filter: cls('suburb', 'quarter', 'neighbourhood'),
          layout: { 'text-field': name, 'text-font': ['Noto Sans Regular'], 'text-transform': 'uppercase', 'text-letter-spacing': 0.16,
            'text-size': ['interpolate', ['linear'], ['zoom'], 12, 10, 15, 13], 'text-max-width': 7 },
          paint: { 'text-color': C.label, 'text-halo-color': C.halo, 'text-halo-width': 1.4 } },
        { id: 'place-big', type: 'symbol', source: 'omt', 'source-layer': 'place', maxzoom: 13,
          filter: cls('city', 'town', 'village'),
          layout: { 'text-field': name, 'text-font': ['Noto Sans Bold'], 'text-transform': 'uppercase', 'text-letter-spacing': 0.2,
            'text-size': ['match', ['get', 'class'], 'city', 16, 10.5], 'text-max-width': 7 },
          paint: { 'text-color': ['match', ['get', 'class'], 'city', C.labelBig, C.labelDim], 'text-halo-color': C.halo, 'text-halo-width': 1.6 } }
      ]
    };
  }

  function initMap() {
    if (!window.maplibregl) return mapFailed();
    try {
      map = new maplibregl.Map({
        container: 'map', style: mapStyle(), ...HOME_VIEW,
        minZoom: 9.5, maxZoom: 18, maxPitch: 60,
        maxBounds: [[12.55, 55.42], [13.35, 55.74]],
        attributionControl: false
      });
    } catch (e) {
      return mapFailed();
    }
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'top-left');
    // Källraden börjar hopfälld, annars täcker den halva mobilskärmen.
    const attrib = map.getContainer().querySelector('.maplibregl-ctrl-attrib');
    if (attrib) {
      const fold = new MutationObserver(() => {
        if (!attrib.classList.contains('maplibregl-compact-show')) return;
        fold.disconnect();
        attrib.classList.remove('maplibregl-compact-show');
        attrib.removeAttribute('open');
      });
      fold.observe(attrib, { attributes: true, attributeFilter: ['class'] });
    }
    const syncZoom = () => map.getContainer().classList.toggle('far', map.getZoom() < 12.4);
    map.on('zoom', syncZoom);
    syncZoom();

    SPOTS.forEach((s) => {
      const wrap = document.createElement('div');
      wrap.className = 'pin-wrap';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pin';
      btn.textContent = s.code;
      btn.addEventListener('click', (e) => { e.stopPropagation(); pick(s.id); });
      wrap.appendChild(btn);
      new maplibregl.Marker({ element: wrap }).setLngLat([s.lng, s.lat]).addTo(map);
      pins.set(s.id, { wrap, btn });
    });

    map.on('load', () => {
      const empty = { type: 'FeatureCollection', features: [] };
      map.addSource('zones', { type: 'geojson', data: empty });
      map.addSource('me-acc', { type: 'geojson', data: empty });
      const zoneColor = ['match', ['get', 'state'], 'unlocked', '#ff8a1f', '#a57bff'];
      map.addLayer({ id: 'zones-fill', type: 'fill', source: 'zones', paint: { 'fill-color': zoneColor, 'fill-opacity': 0.13 } }, 'building-3d');
      map.addLayer({ id: 'zones-line', type: 'line', source: 'zones', paint: { 'line-color': zoneColor, 'line-opacity': 0.7, 'line-width': 1.2, 'line-dasharray': [3, 3] } }, 'building-3d');
      map.addLayer({ id: 'me-acc-fill', type: 'fill', source: 'me-acc', paint: { 'fill-color': '#7fd3ff', 'fill-opacity': 0.12 } }, 'building-3d');
      mapReady = true;
      renderZones();
      renderMe();
      fitAll(false);
    });

    map.on('click', (e) => {
      if (state.test) onPosition(e.lngLat.lat, e.lngLat.lng, 5);
    });
    map.on('rotate', updateFocusLive);
    renderPins();
  }

  function mapFailed() {
    map = null;
    const box = document.createElement('p');
    box.className = 'map-fallback';
    box.textContent = 'Kartan gick inte att ladda. Kontrollera uppkopplingen och ladda om sidan. Jakten funkar ändå, avstånden syns i listan.';
    $('map').appendChild(box);
  }

  function viewPadding() {
    if (wide.matches) return { top: 90, bottom: 50, left: 450, right: 70 };
    const h = el.sheet.getBoundingClientRect().height;
    return { top: 84, bottom: Math.min(h, window.innerHeight * 0.55) + 26, left: 30, right: 30 };
  }

  function fitAll(animate = true) {
    if (!map) return;
    const b = new maplibregl.LngLatBounds();
    SPOTS.forEach((s) => b.extend([s.lng, s.lat]));
    if (state.pos && distance(state.pos, { lat: HOME_VIEW.center[1], lng: HOME_VIEW.center[0] }) < 15000) b.extend([state.pos.lng, state.pos.lat]);
    map.fitBounds(b, { padding: viewPadding(), pitch: HOME_VIEW.pitch, bearing: HOME_VIEW.bearing, maxZoom: 14, animate: animate && !reduceMotion, duration: 900 });
  }

  function flyTo(lng, lat, minZoom = 14.6) {
    if (!map) return;
    map.easeTo({ center: [lng, lat], zoom: Math.max(map.getZoom(), minZoom), padding: viewPadding(), animate: !reduceMotion, duration: 900 });
  }

  function renderPins() {
    const next = nearestLocked();
    const focus = focusSpot();
    SPOTS.forEach((s) => {
      const pin = pins.get(s.id);
      if (!pin) return;
      const open = isUnlocked(s);
      pin.btn.dataset.state = open ? 'unlocked' : 'locked';
      pin.btn.setAttribute('aria-label', open ? `${s.code}, ${s.title} av ${s.artist}, upplåst` : `${s.code}, ${s.place}, låst`);
      pin.wrap.classList.toggle('is-next', !!next && next.id === s.id);
      pin.wrap.classList.toggle('is-selected', !!focus && focus.id === s.id);
    });
  }

  function renderZones() {
    if (!mapReady) return;
    map.getSource('zones').setData({
      type: 'FeatureCollection',
      features: SPOTS.map((s) => ({
        type: 'Feature', properties: { state: isUnlocked(s) ? 'unlocked' : 'locked' }, geometry: circle(s.lng, s.lat, s.radius)
      }))
    });
  }

  function renderMe() {
    if (!map) return;
    if (!state.pos) {
      if (meMarker) { meMarker.remove(); meMarker = null; }
      if (mapReady) map.getSource('me-acc').setData({ type: 'FeatureCollection', features: [] });
      return;
    }
    const { lat, lng, acc } = state.pos;
    if (!meMarker) {
      const dot = document.createElement('div');
      dot.className = 'me';
      dot.setAttribute('aria-label', 'Din position');
      meMarker = new maplibregl.Marker({ element: dot }).setLngLat([lng, lat]).addTo(map);
    } else {
      meMarker.setLngLat([lng, lat]);
    }
    if (mapReady) {
      map.getSource('me-acc').setData({ type: 'Feature', properties: {}, geometry: circle(lng, lat, Math.max(acc, 8)) });
    }
  }

  // ---------- GPS ----------

  let watchId = null;

  function startGps() {
    if (state.test || watchId !== null) return;
    if (!('geolocation' in navigator)) { state.gps = 'unavailable'; return render(); }
    if (!window.isSecureContext) { state.gps = 'insecure'; return render(); }
    state.gps = 'search';
    render();
    watchId = navigator.geolocation.watchPosition(
      (p) => {
        if (state.test) return;
        state.gps = 'on';
        onPosition(p.coords.latitude, p.coords.longitude, p.coords.accuracy);
      },
      (err) => {
        if (err.code === 1) { state.gps = 'denied'; stopGps(); }
        else if (!state.pos) state.gps = 'search';
        render();
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 30000 }
    );
  }

  function stopGps() {
    if (watchId !== null) navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  function onPosition(lat, lng, acc) {
    const first = !state.pos;
    state.pos = { lat, lng, acc };
    renderMe();
    const goodFix = state.test || acc <= MAX_ACCURACY;
    if (goodFix) {
      SPOTS.forEach((s) => { if (!isUnlocked(s) && distance(state.pos, s) <= s.radius) unlock(s); });
    }
    render();
    if (first && map && !unlockQueue.length && !el.unlockDlg.open) fitAll(true);
  }

  // ---------- Upplåsning ----------

  const unlockQueue = [];

  function unlock(s) {
    state.unlocked[s.id] = Date.now();
    save();
    unlockQueue.push(s);
    renderZones();
    showNextUnlock();
  }

  function showNextUnlock() {
    if (el.unlockDlg.open || !unlockQueue.length) return;
    const s = unlockQueue.shift();
    $('unlockCode').textContent = s.code;
    $('unlockPlace').textContent = `${s.place} · ${s.area}`;
    $('unlockTitle').textContent = s.title;
    $('unlockArtist').textContent = s.artist;
    $('unlockNote').textContent = unlockedCount() === SPOTS.length
      ? `${s.note} Det var sista spåret. Hela tolvan är din.`
      : s.note;
    $('unlockLink').href = s.spotify;
    if (el.menuDlg.open) el.menuDlg.close();
    if (el.introDlg.open) el.introDlg.close();
    el.unlockDlg.showModal();
    if (navigator.vibrate) { try { navigator.vibrate([60, 40, 160]); } catch (e) { /* inte alla enheter */ } }
  }

  // ---------- Rendering ----------

  function render() {
    renderTally();
    renderChip();
    renderPins();
    renderFocus();
    renderList();
  }

  function renderTally() {
    el.count.textContent = unlockedCount();
    if (el.segments.children.length !== SPOTS.length) {
      el.segments.innerHTML = SPOTS.map(() => '<i></i>').join('');
    }
    SPOTS.forEach((s, i) => el.segments.children[i].classList.toggle('on', isUnlocked(s)));
  }

  function renderChip() {
    let text = 'GPS av', level = 'off';
    if (state.test) { text = 'Testläge'; level = 'test'; }
    else if (state.gps === 'search') { text = 'Söker GPS'; level = 'search'; }
    else if (state.gps === 'on' && state.pos) {
      const a = Math.round(state.pos.acc);
      if (a <= MAX_ACCURACY) { text = `GPS ±${a} m`; level = 'on'; }
      else { text = `Svag GPS ±${a} m`; level = 'warn'; }
    }
    else if (state.gps === 'denied') { text = 'GPS nekad'; level = 'warn'; }
    else if (state.gps === 'unavailable' || state.gps === 'insecure') { text = 'Ingen GPS'; level = 'warn'; }
    el.chip.textContent = text;
    el.chip.dataset.level = level;
  }

  // Förklaring när avståndet inte kan visas eller upplåsningen hindras.
  function gpsHint() {
    if (state.test) return state.pos ? null : { key: 'test', text: 'Tryck på kartan för att ställa dig någonstans.' };
    if (state.gps === 'denied') return { key: 'denied', warn: true, text: 'Sidan får inte läsa din position. Tillåt plats för den här sidan i webbläsarens inställningar och ladda om.' };
    if (state.gps === 'insecure') return { key: 'insecure', warn: true, text: 'Sidan måste öppnas via https för att få läsa din position.' };
    if (state.gps === 'unavailable') return { key: 'unavailable', warn: true, text: 'Den här webbläsaren kan inte läsa din position.' };
    if (state.gps === 'search') return { key: 'search', text: 'Väntar på din position …' };
    if (state.gps === 'off') return { key: 'off', text: 'Tryck på siktet uppe till höger för att slå på GPS och se avståndet.' };
    if (state.pos && state.pos.acc > MAX_ACCURACY) return { key: 'weak', warn: true, text: 'GPS-signalen är för svag för att låsa upp något. Gå ut i det fria en stund.' };
    return null;
  }

  const ARROW = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 17-7-4-7 4z" fill="currentColor"/></svg>';
  let focusKey = '';

  function renderFocus() {
    const s = focusSpot();
    if (!s) { el.focus.innerHTML = ''; return; }
    state.selected = s.id;
    const open = isUnlocked(s);
    const hint = open ? null : gpsHint();
    const next = nearestLocked();
    const showNext = state.userPicked && next && next.id !== s.id;
    const allDone = unlockedCount() === SPOTS.length;
    const key = [s.id, open, hint ? hint.key : '', !!state.pos, showNext, allDone].join('|');

    if (key !== focusKey) {
      focusKey = key;
      const nextBtn = showNext ? '<button class="btn ghost small" type="button" data-action="next">Visa närmaste låsta spår</button>' : '';
      if (open) {
        el.focus.innerHTML = `
          ${allDone ? '<p class="done-banner" style="margin:0">Hela tolvan är upplåst. Malmö är ditt.</p>' : ''}
          <div class="focus-head">
            <span class="code open">${esc(s.code)}</span>
            <div><h2>${esc(s.title)}</h2><p class="sub">${esc(s.artist)}</p></div>
            <span class="tag open">Upplåst</span>
          </div>
          <p class="sub">${esc(s.place)} · ${esc(s.area)}</p>
          <p class="note">${esc(s.note)}</p>
          <a class="btn primary" href="${esc(s.spotify)}" target="_blank" rel="noopener">Öppna i Spotify <span aria-hidden="true">↗</span></a>
          ${nextBtn}`;
      } else {
        el.focus.innerHTML = `
          <div class="focus-head">
            <span class="code">${esc(s.code)}</span>
            <div><h2>${esc(s.place)}</h2><p class="sub">${esc(s.area)}</p></div>
            <span class="tag locked">Låst</span>
          </div>
          ${state.pos ? `<p class="dist">${ARROW}<b data-live="dist"></b><span class="dir" data-live="dir"></span></p>` : ''}
          <p class="clue">${esc(s.clue)}</p>
          ${hint ? `<p class="hint${hint.warn ? ' warn' : ''}">${esc(hint.text)}</p>` : ''}
          ${nextBtn}`;
      }
    }
    updateFocusLive();
  }

  // Avstånd och riktning byts på plats, så att knappar inte ritas om mitt i ett tryck.
  function updateFocusLive() {
    const s = byId(state.selected);
    const distEl = el.focus.querySelector('[data-live="dist"]');
    if (!s || !distEl || !state.pos) return;
    const d = distTo(s);
    const dirEl = el.focus.querySelector('[data-live="dir"]');
    const arrow = el.focus.querySelector('.arrow');
    distEl.textContent = fmtDist(d);
    if (d <= s.radius) {
      dirEl.textContent = 'du är framme';
      dirEl.classList.add('near');
    } else {
      const b = bearing(state.pos, s);
      dirEl.textContent = `${compass(b)} · lås upp inom ${s.radius} m`;
      dirEl.classList.remove('near');
      arrow.style.setProperty('--rot', `${b - (map ? map.getBearing() : 0)}deg`);
    }
  }

  const rows = new Map();

  function buildList() {
    el.list.innerHTML = '';
    SPOTS.forEach((s, i) => {
      if (i === 0 || s.code[0] !== SPOTS[i - 1].code[0]) {
        const head = document.createElement('li');
        head.className = 'side';
        head.textContent = s.code[0] === 'A' ? 'Sida A · Innerstan' : 'Sida B · Längre ut';
        el.list.appendChild(head);
      }
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'track';
      btn.innerHTML = `<span class="code">${esc(s.code)}</span><span class="t-main"></span><span class="t-dist"></span>`;
      btn.addEventListener('click', () => pick(s.id));
      li.appendChild(btn);
      el.list.appendChild(li);
      rows.set(s.id, { btn, main: btn.querySelector('.t-main'), dist: btn.querySelector('.t-dist'), open: null });
    });
  }

  function renderList() {
    SPOTS.forEach((s, i) => {
      const row = rows.get(s.id);
      const open = isUnlocked(s);
      if (row.open !== open) {
        row.open = open;
        row.btn.dataset.state = open ? 'unlocked' : 'locked';
        row.main.innerHTML = open
          ? `<span class="t-title">${esc(s.title)}</span><span class="t-sub">${esc(s.artist)} · ${esc(s.place)}</span>`
          : `<span class="redact" style="--w:${38 + ((i * 29) % 40)}%" role="img" aria-label="Hemlig låt"></span><span class="t-sub">${esc(s.place)} · ${esc(s.area)}</span>`;
      }
      const d = distTo(s);
      row.dist.textContent = open ? 'Upplåst' : (d === null ? 'Låst' : fmtDist(d));
      row.btn.setAttribute('aria-current', state.selected === s.id ? 'true' : 'false');
    });
  }

  // ---------- Val och knappar ----------

  function pick(id) {
    const s = byId(id);
    if (!s) return;
    state.selected = id;
    state.userPicked = true;
    setSheet(false);
    render();
    flyTo(s.lng, s.lat);
  }

  function setSheet(open) {
    el.sheet.dataset.open = String(open);
    el.sheetToggle.setAttribute('aria-expanded', String(open));
  }

  function setTest(on) {
    if (state.test === on) return;
    if (on) {
      stopGps();
      realUnlocked = state.unlocked;
      state.unlocked = { ...realUnlocked };
      state.test = true;
    } else {
      state.test = false;
      state.unlocked = realUnlocked || {};
      realUnlocked = null;
      unlockQueue.length = 0;
    }
    state.pos = null;
    state.gps = 'off';
    state.userPicked = false;
    el.testToggle.checked = on;
    el.testBanner.hidden = !on;
    renderMe();
    renderZones();
    render();
    if (!on && state.started) startGps();
  }

  function wire() {
    el.sheetToggle.addEventListener('click', () => {
      if (wide.matches) return;
      setSheet(el.sheet.dataset.open !== 'true');
    });

    el.focus.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="next"]')) {
        state.userPicked = false;
        render();
        const s = focusSpot();
        if (s) flyTo(s.lng, s.lat, 13.5);
      }
    });

    $('locateBtn').addEventListener('click', () => {
      if (state.pos) return flyTo(state.pos.lng, state.pos.lat, 15);
      if (state.test) return;
      state.started = true;
      save();
      if (state.gps === 'denied') { state.gps = 'off'; }
      startGps();
    });
    $('fitBtn').addEventListener('click', () => fitAll(true));

    $('menuBtn').addEventListener('click', () => el.menuDlg.showModal());
    $('menuClose').addEventListener('click', () => el.menuDlg.close());
    el.testToggle.addEventListener('change', () => {
      setTest(el.testToggle.checked);
      if (el.testToggle.checked) el.menuDlg.close();
    });

    let resetArmed = false;
    el.resetBtn.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        el.resetBtn.textContent = 'Tryck igen för att radera';
        el.resetBtn.classList.add('danger');
        return;
      }
      state.unlocked = {};
      if (state.test) realUnlocked = {};
      state.userPicked = false;
      const wasTest = state.test;
      state.test = false; save(); state.test = wasTest;
      renderZones();
      render();
      el.menuDlg.close();
    });
    el.menuDlg.addEventListener('close', () => {
      resetArmed = false;
      el.resetBtn.textContent = 'Nollställ';
      el.resetBtn.classList.remove('danger');
    });

    $('startBtn').addEventListener('click', () => {
      state.started = true;
      save();
      el.introDlg.close();
      startGps();
    });
    $('tryBtn').addEventListener('click', () => {
      el.introDlg.close();
      setTest(true);
    });

    $('unlockClose').addEventListener('click', () => el.unlockDlg.close());
    el.unlockDlg.addEventListener('close', () => {
      state.userPicked = false;
      render();
      showNextUnlock();
    });

    // Tryck utanför stänger meny och upplåsningsruta.
    [el.menuDlg, el.unlockDlg].forEach((dlg) => {
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    });

    wide.addEventListener('change', () => { setSheet(false); });
  }

  // ---------- Start ----------

  buildList();
  wire();
  initMap();
  render();
  if (state.started) startGps();
  else el.introDlg.showModal();
})();
