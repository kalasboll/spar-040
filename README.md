# Efterklang

En låtskattjakt genom Malmö. En ny lista platser och kassetter varje vecka. Gå till platsen för att låsa upp låten.

Veckor, platser, låtar, ledtrådar och avstånd ändras i `spots.js`. Varje vecka är ett eget block med ett startdatum, och sidan byter lista av sig själv den dagen. Förhandstitta på en kommande vecka med `?vecka=<id>` i adressen.

En vecka kan ha ett brev (`letter` i `spots.js`). Då är platserna händelser i brevskrivarens liv. Brevet visas första gången veckan öppnas och går att läsa igen från kuvertet uppe till höger.

Upplåsta kassetter och samlingen (antal låtar och avklarade veckor) sparas i webbläsaren på den egna enheten. Det finns ingen inloggning och ingen server.

Karta: OpenFreeMap, © OpenMapTiles, data från OpenStreetMap. Sidan har ingen koppling till Spotify.

## Publicera

Sidan publiceras med GitHub Pages direkt från `main`. Webbläsare sparar filerna en stund, så `index.html` hänvisar till `style.css`, `spots.js` och `app.js` med ett versionsnummer (`?v=…`). Höj numret på alla tre när någon av dem ändras, annars kan telefoner blanda gamla och nya filer i upp till tio minuter.
