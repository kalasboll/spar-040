// Alla veckor, platser och låtar i jakten.
//
// Varje block i WEEKS är en veckas lista. Sidan visar den vecka som senast har startat,
// så en ny lista går live av sig själv klockan 00.00 den dag som står i start.
//
// Ny vecka:   kopiera ett helt block, lägg det sist och ge det ett nytt id och start.
//             start är datumet listan släpps, skrivet ÅÅÅÅ-MM-DD (lämpligen en måndag).
// Förhandstitta: öppna sidan med ?vecka=<id> i adressen. Då visas den veckan i testläge
//             och ingenting sparas. Bra för att kolla att nålarna hamnat rätt.
// Gamla veckor: låt dem stå kvar. Samlingen i menyn hämtar låtarna härifrån.
//             Tas en vecka bort finns titlarna kvar hos den som låst upp dem, men inget mer.
// Ändra inte id på en vecka eller plats som redan varit ute: det är så sparade
//             upplåsningar hittar rätt. Plats-id behöver bara vara unika inom veckan.
//
// Byt låt:    ändra title, artist, spotify, clue och note.
// Ledtråd:    clue ska vinka om låten (stämning, titelns form, koppling till platsen)
//             utan att nämna titel eller artist. Platsen står redan på kartan.
// Flytta:     ändra lat och lng (högerklicka i valfri karttjänst för koordinater).
// Svårighet:  radius är hur nära man måste komma, i meter.
//
// code är kassettens plats på listan: A1–A6 är innerstan, B1–B6 ligger längre ut.
// En vecka får ha färre eller fler kassetter än tolv.
//
// Brev:      från vecka 51 är varje vecka ett brev skrivet i Malmö. letter är själva brevet
//             (dateline, greeting, body, sign och ibland ps). Platserna är händelser i
//             brevskrivarens liv, clue är brevets rad om platsen och note är skribentens
//             egen kommentar till låten. Brevet visas första gången veckan öppnas och går
//             att läsa igen från kuvertet uppe till höger. En vecka utan letter fungerar som förr.
//
// Publicera: höj versionsnumret (?v=) i index.html, annars kan telefoner visa den gamla listan en stund.

window.WEEKS = [
  {
    id: '2026-v50',
    start: '2026-12-07',
    spots: [
      {
        id: 'stortorget',
        code: 'A1',
        place: 'Stortorget',
        area: 'Gamla staden',
        lat: 55.60612,
        lng: 13.00062,
        radius: 60,
        clue: 'Börja mitt i stan. Första låten handlar om allt du har omkring dig, sjunget som det låter här.',
        title: 'Malmö stad',
        artist: 'Familjen',
        spotify: 'https://open.spotify.com/track/6EH9tZqViFciwjnzcgqgTg',
        note: 'Johan T Karlsson sjunger elektronisk pop på bred skånska. Här om staden du står i.'
      },
      {
        id: 'operan',
        code: 'A2',
        place: 'Malmö Opera',
        area: 'Rönneholm',
        lat: 55.59613,
        lng: 12.99637,
        radius: 60,
        clue: 'En som spelat huvudrollen här inne slog igenom i helt andra kläder. Refrängen tar parti för den som vågar göra bort sig.',
        title: 'It Takes a Fool to Remain Sane',
        artist: 'The Ark',
        spotify: 'https://open.spotify.com/track/5S8EZuiSNFR2N5eG58oISQ',
        note: 'The Ark hade Malmö som hemmabas. Sångaren Ola Salo översatte Jesus Christ Superstar till svenska och spelade själv Jesus här 2008.'
      },
      {
        id: 'inkonst',
        code: 'A3',
        place: 'Inkonst',
        area: 'Bergsgatan 29',
        lat: 55.59405,
        lng: 13.00785,
        radius: 45,
        clue: 'Dammigt och varmt, gjort för dansgolvet längst in. Hela titeln får plats i en enda bokstav.',
        title: 'U',
        artist: 'DJ Seinfeld',
        spotify: 'https://open.spotify.com/track/1lvpyd1lQjutZa6YnAE8aH',
        note: 'DJ Seinfeld heter Armand Jakobsson och är född i Malmö. U kom 2017 och blev en av lo-fi-housens mest spelade låtar.'
      },
      {
        id: 'mollan',
        code: 'A4',
        place: 'Möllevångstorget',
        area: 'Möllevången',
        lat: 55.59178,
        lng: 13.00806,
        radius: 50,
        clue: 'Rim med glimten i ögat, lagom stökigt för det här torget. Titeln blandar två språk.',
        title: 'The botten is nådd',
        artist: 'Timbuktu',
        spotify: 'https://open.spotify.com/track/0JDp7p99FSja52T0YBLupR',
        note: 'Timbuktu är född i Lund men har gjort Malmö till sin stad. Den här kom 2003 och funkar fortfarande när torget är som stökigast.'
      },
      {
        id: 'moriskan',
        code: 'A5',
        place: 'Moriska Paviljongen',
        area: 'Folkets Park',
        lat: 55.59374,
        lng: 13.01362,
        radius: 50,
        clue: 'Stora syntar för ett stort rum och en sen natt. Någon blir tilltalad vid namn.',
        title: 'Jonny Boy',
        artist: 'Kite',
        spotify: 'https://open.spotify.com/track/0ImKfUKD8QnQt8H54JQzKV',
        note: 'Kite bildades i Malmö 2008. Syntpop för stora rum och sena nätter.'
      },
      {
        id: 'tambourine',
        code: 'A6',
        place: 'Tambourine Studios',
        area: 'Sofielundsvägen',
        lat: 55.58845,
        lng: 13.0179,
        radius: 70,
        clue: 'Inspelad bakom de här väggarna. Sockersöt utanpå, desperat inuti, och du kan redan refrängen.',
        title: 'Lovefool',
        artist: 'The Cardigans',
        spotify: 'https://open.spotify.com/track/7aQjPecQdIuNd1sz3KCDhD',
        note: 'The Cardigans spelade in albumet First Band on the Moon på Tambourine Studios i Malmö.'
      },
      {
        id: 'ngbg',
        code: 'B1',
        place: 'Lundavägen 17',
        area: 'Östervärn',
        lat: 55.60693,
        lng: 13.0274,
        radius: 50,
        clue: 'Hypnotisk klubbmusik som egentligen kräver mörker. Titeln låter mer zoo än gatuadress.',
        title: 'Animals',
        artist: 'Minilogue',
        spotify: 'https://open.spotify.com/track/6vLNx6iQjY7ima1zM1nL2M',
        note: 'Minilogue var Malmöduon Sebastian Mullaert och Marcus Henriksson. Animals kom 2008.'
      },
      {
        id: 'pildammarna',
        code: 'B2',
        place: 'Entré',
        area: 'Östervärn',
        lat: 55.6072,
        lng: 13.02435,
        radius: 70,
        clue: 'Gung från varmare breddgrader och en röst som aldrig lämnade dialekten. Titeln är en suck på två ord.',
        title: 'Oh boy',
        artist: 'Peps Persson',
        spotify: 'https://open.spotify.com/track/5OwH2YXbDrU5HOIyZDRFtg',
        note: 'Peps Persson (1946–2021) sjöng blues och reggae på skånska. Ingen har fått dialekten att gunga så.'
      },
      {
        id: 'kallis',
        code: 'B3',
        place: 'Ribersborgs kallbadhus',
        area: 'Ribersborg',
        lat: 55.60522,
        lng: 12.96572,
        radius: 90,
        clue: 'Nästan en viskning över stilla vatten. För den som står kvar och hoppas på något.',
        title: 'Waiting',
        artist: 'Alice Boman',
        spotify: 'https://open.spotify.com/track/2KcQh6QnfN40xDTatsybsG',
        note: 'Alice Boman kommer från Malmö. Det här är låten för morgonen efter, när havet är stilla.'
      },
      {
        id: 'torso',
        code: 'B4',
        place: 'Turning Torso',
        area: 'Västra Hamnen',
        lat: 55.61333,
        lng: 12.97634,
        radius: 90,
        clue: 'Följ fasaden uppåt tills det känns i huvudet. Låten beskriver precis det, fast på ett dansgolv.',
        title: 'Det snurrar i min skalle',
        artist: 'Familjen',
        spotify: 'https://open.spotify.com/track/23UV5TbYN0sq5QBBmKtNyU',
        note: 'Familjen igen. Skånsk elektropop från 2007 som fortfarande fyller dansgolv.'
      },
      {
        id: 'arenan',
        code: 'B5',
        place: 'Malmö Arena',
        area: 'Hyllie',
        lat: 55.56439,
        lng: 12.97633,
        radius: 120,
        clue: 'En seger långt härifrån är skälet till att hela Europa kom hit. Det här är ljudet av den.',
        title: 'Euphoria',
        artist: 'Loreen',
        spotify: 'https://open.spotify.com/track/2knr7ikPt4l7bk92qS4ZXW',
        note: 'Loreens seger i Baku 2012 tog Eurovision till Malmö Arena året efter.'
      },
      {
        id: 'bron',
        code: 'B6',
        place: 'Luftkastellet',
        area: 'Sibbarp, vid Öresundsbron',
        lat: 55.56935,
        lng: 12.89675,
        radius: 120,
        clue: 'Sista låten hör ihop med det du ser härifrån. Många kan de första tonerna utan att veta vad låten heter.',
        title: 'Hollow Talk',
        artist: 'Choir of Young Believers',
        spotify: 'https://open.spotify.com/track/0tJ1h8PlEKcboDrd9nQs9C',
        note: 'Ledmotivet till tv-serien Bron, som börjar med ett fynd mitt på Öresundsbron.'
      }
    ]
  },

  // Brev 1: Tova, 19, från Göteborg. Första terminen på Malmö universitet.
  {
    id: '2026-v51',
    start: '2026-12-14',
    letter: {
      dateline: 'Malmö i december',
      greeting: 'Hej mamma!',
      body: 'Första terminen är nästan slut och jag har ringt mycket mindre än jag lovade. Så du får ett brev i stället, med allt jag inte hunnit berätta. Malmö är plattare än hemma och blåser minst lika mycket. Jag tror att jag börjar gilla det.',
      sign: 'Kram, Tova',
      ps: 'Säg åt pappa att inte röra min plats i soffan.'
    },
    spots: [
      {
        id: 'centralen',
        code: 'A1',
        place: 'Malmö Centralstation',
        area: 'Centralplan',
        lat: 55.60917,
        lng: 12.99984,
        radius: 70,
        clue: 'Här klev jag av i augusti med två väskor och din matsäck. Låten gick i lurarna hela vägen ner, och den ber en hel stad att inte oroa sig.',
        title: 'Känn ingen sorg för mig Göteborg',
        artist: 'Håkan Hellström',
        spotify: 'https://open.spotify.com/track/2yz5IaQLnO8WBCIWMXoRBS',
        note: 'Håkan sjunger till Göteborg. Jag sjöng till dig, tyst, någonstans efter Halmstad.'
      },
      {
        id: 'niagara',
        code: 'A2',
        place: 'Niagara',
        area: 'Malmö universitet',
        lat: 55.60901,
        lng: 12.99427,
        radius: 60,
        clue: 'Första föreläsningen. Jag kände ingen och bytte tröja tre gånger innan jag gick hit. Låten önskar sig en enda sak: att slippa spela någon annan.',
        title: 'Bara få va mig själv',
        artist: 'Laleh',
        spotify: 'https://open.spotify.com/track/2FnUyLhe7sjXgnZlK9sc0z',
        note: 'Tredje veckan slutade jag byta tröja. Laleh hade rätt hela tiden.'
      },
      {
        id: 'saluhallen',
        code: 'A3',
        place: 'Malmö Saluhall',
        area: 'Gibraltargatan',
        lat: 55.60786,
        lng: 12.99097,
        radius: 50,
        clue: 'En lunch här kostade lika mycket som en veckas nudlar. Låten påstår att det inte handlar om pengarna. Lätt för den att säga.',
        title: 'Price Tag',
        artist: 'Jessie J',
        spotify: 'https://open.spotify.com/track/2fTsFCKRFQ5M0igJgabnLA',
        note: 'Jessie J och B.o.B, 2011. Jag vet, mamma. Matlåda från och med nu.'
      },
      {
        id: 'lillatorg',
        code: 'A4',
        place: 'Lilla Torg',
        area: 'Gamla staden',
        lat: 55.60509,
        lng: 12.99877,
        radius: 45,
        clue: 'Första kvällen ute med klassen. Ölen var för dyr och jag skrek med i refrängen ändå. Tre ord, och jag menade allihop.',
        title: 'I Love It',
        artist: 'Icona Pop',
        spotify: 'https://open.spotify.com/track/3GBnGi8VktRx2Dr3Abn6m6',
        note: 'Icona Pop och Charli XCX. Fråga inte när jag kom hem.'
      },
      {
        id: 'gamlavaster',
        code: 'A5',
        place: 'Gamla Väster',
        area: 'Långgårdsgatan',
        lat: 55.60552,
        lng: 12.995,
        radius: 60,
        clue: 'Husen här liknar Haga, och en söndag i november blev det för mycket. Låten räknar upp halva Sverige i mörker och gör vemodet nästan skönt.',
        title: 'Vintersaga',
        artist: 'Amanda Bergman',
        spotify: 'https://open.spotify.com/track/37SVPyQETIKEMYvWB3oxeZ',
        note: 'Amanda Bergman sjunger Ted Ströms gamla visa. Det var den söndagen jag ringde och inte sa så mycket.'
      },
      {
        id: 'bagersplats',
        code: 'A6',
        place: 'Bagers plats',
        area: 'Inre hamnen',
        lat: 55.60835,
        lng: 12.99697,
        radius: 50,
        clue: 'Nere vid hamnen, där vattnet luktar nästan som hemma. Härifrån går inga båtar dit, men tåget går den 23:e. Två ord, och jag menar dem precis som de står.',
        title: 'Jag kommer',
        artist: 'Veronica Maggio',
        spotify: 'https://open.spotify.com/track/5M2y8QdDepGYMsWyxhoxQU',
        note: 'Veronica Maggio, 2011. Sätt på kaffe den 23:e.'
      }
    ]
  },

  // Brev 2: Adam, 34, uppvuxen på Möllan. Hemma hos mamma över jul.
  {
    id: '2026-v52',
    start: '2026-12-21',
    letter: {
      dateline: 'Malmö i julveckan',
      greeting: 'Hej Elin!',
      body: 'Mamma hälsar och undrar när du följer med ner. Jag har gått runt på Möllan i tre dagar och varit femton igen. Allt är sig likt och ingenting är det, så jag skriver ner det innan jag åker hem. Eller hem och hem.',
      sign: 'Puss, Adam'
    },
    spots: [
      {
        id: 'triangeln',
        code: 'A1',
        place: 'Triangeln station',
        area: 'S:t Johannesplan',
        lat: 55.5942,
        lng: 13.00174,
        radius: 60,
        clue: 'Rulltrappan upp från tåget med väskan full av klappar. Låten gör samma resa som jag, fast i bil och i kö.',
        title: 'Driving Home for Christmas',
        artist: 'Chris Rea',
        spotify: 'https://open.spotify.com/track/3Z3QhZAZpqwZa1phsbQ3JZ',
        note: 'Chris Rea satt fast i trafiken. Jag satt fast utanför Hässleholm i fyrtio minuter.'
      },
      {
        id: 'kristianstadsgatan',
        code: 'A2',
        place: 'Kristianstadsgatan',
        area: 'Möllevången',
        lat: 55.59228,
        lng: 13.0094,
        radius: 45,
        clue: 'Mammas port. Hon skickade ut mig efter clementiner innan jag ens fått av mig jackan. Två ord som pekar på allt häromkring och kallar det sitt.',
        title: 'Mitt kvarter',
        artist: 'The Latin Kings',
        spotify: 'https://open.spotify.com/track/1ic8LDQZj80DvaSHLSVr20',
        note: 'The Latin Kings rappade om Norra Botkyrka. Vi lånade titeln till Möllan utan att fråga.'
      },
      {
        id: 'mollevangsskolan',
        code: 'A3',
        place: 'Möllevångsskolan',
        area: 'Möllevången',
        lat: 55.59448,
        lng: 13.01161,
        radius: 50,
        clue: 'Skolgården är mindre än jag minns. Titeln räknar åren sedan något tog slut. Jag räknade själv och kom ännu längre.',
        title: 'Mannen i den vita hatten (16 år senare)',
        artist: 'Kent',
        spotify: 'https://open.spotify.com/track/1BhVnF9HSmbJChRuAxPEIp',
        note: 'Kent, 2005. Den gick i lurarna hela högstadiet och jag förstod den inte förrän nu.'
      },
      {
        id: 'folketspark',
        code: 'A4',
        place: 'Folkets Park',
        area: 'Entrén vid Amiralsgatan',
        lat: 55.5956,
        lng: 13.0128,
        radius: 50,
        clue: 'Hit gick vi på sommarkvällarna när vi egentligen skulle vara hemma. Kalla syntar, varm röst och en enda natt som låten aldrig kommer över.',
        title: 'Heartbeats',
        artist: 'The Knife',
        spotify: 'https://open.spotify.com/track/5P2hEcHjoNMh33EsFPPOJE',
        note: 'The Knife. Hon hette Mira och flyttade till Lund. Mer än så behöver du inte veta.'
      },
      {
        id: 'stknut',
        code: 'A5',
        place: 'S:t Knuts torg',
        area: 'S:t Knut',
        lat: 55.59675,
        lng: 13.01306,
        radius: 45,
        clue: 'Samma gäng, nästan samma bord. Någon satte på den här och alla över trettio reste sig. Titeln är en herre som försöker se det från den ljusa sidan.',
        title: 'Mr. Brightside',
        artist: 'The Killers',
        spotify: 'https://open.spotify.com/track/003vvx7Niy0yvhvHt4a68B',
        note: 'The Killers, 2004. Vi kan fortfarande hela texten, och det är både det bästa och det värsta med oss.'
      },
      {
        id: 'jallajalla',
        code: 'A6',
        place: 'Jalla Jalla',
        area: 'Bergsgatan 16',
        lat: 55.59484,
        lng: 13.00885,
        radius: 40,
        clue: 'Sista stoppet på kvällen: falafel, och sedan raka vägen till mammas på autopilot. Titeln är nästan längre än promenaden och handlar om att hitta hem. Tror jag.',
        title: 'Det skulle vara lätt för mig att säga att jag inte hittar hem men det gör jag; tror jag',
        artist: 'bob hund',
        spotify: 'https://open.spotify.com/track/1Z2gPl9VryxZJflcnryPDe',
        note: 'bob hund, nio minuter lång. Jag hittar hem. Frågan är bara vilket hem jag menar.'
      }
    ]
  },

  // Brev 3: Ines, 29. Ett nyårsbrev till exet i Köpenhamn som aldrig ska skickas.
  {
    id: '2026-v53',
    start: '2026-12-28',
    letter: {
      dateline: 'Malmö, sista veckan på året',
      greeting: 'Jonatan.',
      body: 'Jag kommer inte att skicka det här. Men året är snart slut och jag går fortfarande våra rundor i Västra Hamnen, och härifrån ser man ända över till dig. Så jag skriver av mig en gång, och sedan får det vara nog.',
      sign: 'Ines'
    },
    spots: [
      {
        id: 'stapelbadden',
        code: 'A1',
        place: 'Stapelbäddsparken',
        area: 'Västra Hamnen',
        lat: 55.61346,
        lng: 12.98397,
        radius: 70,
        clue: 'Du ramlade av brädan framför mig och låtsades att det var meningen. Låten erkänner bara en liten del av vad den känner.',
        title: 'Little Bit',
        artist: 'Lykke Li',
        spotify: 'https://open.spotify.com/track/6PZDPg3dZgJkNL6nVMUB4b',
        note: 'Lykke Li. Det var mer än lite, redan då.'
      },
      {
        id: 'dockan',
        code: 'A2',
        place: 'Dockan',
        area: 'Dockplatsen',
        lat: 55.61459,
        lng: 12.98973,
        radius: 60,
        clue: 'Vår första lägenhet, med balkong mot båtarna. Två röster som turas om och en vissling emellan. Titeln är ett enda ord, och låten menar att det inte är en adress.',
        title: 'Home',
        artist: 'Edward Sharpe & The Magnetic Zeros',
        spotify: 'https://open.spotify.com/track/2x1jP9BexWtOKudvuUHbaD',
        note: 'Edward Sharpe & The Magnetic Zeros. Vi sjöng den i trapphuset när vi bar upp soffan.'
      },
      {
        id: 'ankarparken',
        code: 'A3',
        place: 'Ankarparken',
        area: 'Västra Hamnen',
        lat: 55.61152,
        lng: 12.97618,
        radius: 60,
        clue: 'Här sa du det, på bänken vid vattnet. Änderna brydde sig inte. En ensam röst och en gitarr, om en kärlek som blivit för tunn för att bära.',
        title: 'Skinny Love',
        artist: 'Bon Iver',
        spotify: 'https://open.spotify.com/track/3B3eOgLJSqPEA0RfboIQVM',
        note: 'Bon Iver spelade in den ensam i en stuga i Wisconsin. Jag förstår varför.'
      },
      {
        id: 'sundspromenaden',
        code: 'A4',
        place: 'Sundspromenaden',
        area: 'Västra Hamnen',
        lat: 55.6104,
        lng: 12.97319,
        radius: 60,
        clue: 'I somras spelade någon den här på trädäcket. Alla dansade, och jag stod kvar i kanten och dansade ändå. Låten gör likadant.',
        title: 'Dancing On My Own',
        artist: 'Robyn',
        spotify: 'https://open.spotify.com/track/2UT3iEU7uQAXNUxCKfiZAj',
        note: 'Robyn, 2010. Världens bästa låt att vara ledsen till, och det säger jag av erfarenhet.'
      },
      {
        id: 'scaniabadet',
        code: 'A5',
        place: 'Scaniabadet',
        area: 'Västra Hamnen',
        lat: 55.61744,
        lng: 12.97456,
        radius: 70,
        clue: 'Från bryggan ser man din stad när det är klart. Låten har den i titeln, och resten av världen också.',
        title: 'Köpenhamn och överallt',
        artist: 'Lars Winnerbäck',
        spotify: 'https://open.spotify.com/track/6BkulXUQjG2UQ7oLnNPvsH',
        note: 'Lars Winnerbäck. Jag badade här i november för att känna något annat. Det höll i fyra minuter.'
      },
      {
        id: 'daniaparken',
        code: 'A6',
        place: 'Daniaparken',
        area: 'Västra Hamnen',
        lat: 55.61395,
        lng: 12.97192,
        radius: 70,
        clue: 'Här står jag på tolvslaget och ser raketerna på båda sidor om sundet. Fyra svenskar önskar gott nytt år och låter som om festen redan är över.',
        title: 'Happy New Year',
        artist: 'ABBA',
        spotify: 'https://open.spotify.com/track/4AsvGVDWs16fqIiIdDzyvX',
        note: 'ABBA, 1980. Nästa år skriver jag inga brev som inte ska skickas. Gott nytt år, Jonatan.'
      }
    ]
  },

  // Brev 4: Bertil, 81, skriver till sin Maj som inte finns kvar. Hunden heter Sixten.
  {
    id: '2027-v01',
    start: '2027-01-04',
    letter: {
      dateline: 'Malmö i januari',
      greeting: 'Kära Maj!',
      body: 'Sixten och jag går vår runda varje dag, åt samma håll som du ville ha det. Jag har börjat prata högt med dig i parken och folk tittar, så nu skriver jag i stället. Allt står kvar där vi lämnade det.',
      sign: 'Din Bertil'
    },
    spots: [
      {
        id: 'pildammstornet',
        code: 'A1',
        place: 'Pildammstornet',
        area: 'Pildammsparken',
        lat: 55.59016,
        lng: 12.99718,
        radius: 50,
        clue: 'Bakom vattentornet, sommaren 1966. Du sa att jag fick försöka en gång till, och det gjorde jag. Låten handlar om att inte kunna låta bli.',
        title: "Can't Help Falling in Love",
        artist: 'Elvis Presley',
        spotify: 'https://open.spotify.com/track/44AyOl4qVkzS48vBsbNXaC',
        note: 'Elvis, så klart. Du tyckte att han var fånig. Du gifte dig med mig ändå.'
      },
      {
        id: 'margaretapaviljongen',
        code: 'A2',
        place: 'Margaretapaviljongen',
        area: 'Pildammsparken',
        lat: 55.58865,
        lng: 12.99378,
        radius: 50,
        clue: 'Här friade jag, bland rabatterna. Du svarade inte ja. Du svarade med titeln på den här och lät mig vänta i två veckor.',
        title: 'Säg inte nej, säg kanske',
        artist: 'Sven-Ingvars',
        spotify: 'https://open.spotify.com/track/738TDzsDVlBNSNWNCdiwOC',
        note: 'Sven-Ingvars. Du sa kanske, och sedan sa du ja i nästan sextio år.'
      },
      {
        id: 'kronprinsen',
        code: 'A3',
        place: 'Kronprinsen',
        area: 'Regementsgatan',
        lat: 55.59841,
        lng: 12.98516,
        radius: 70,
        clue: 'Vi åt middag högst upp i det blå huset när det var nytt, och du sa att hela Malmö låg för våra fötter. Låten vill ännu högre upp än så.',
        title: 'Fly Me to the Moon',
        artist: 'Frank Sinatra',
        spotify: 'https://open.spotify.com/track/7FXj7Qg3YorUxdrzvrcY25',
        note: 'Sinatra med Count Basies orkester. Notan minns jag också, men den talar vi inte om.'
      },
      {
        id: 'stadsbiblioteket',
        code: 'A4',
        place: 'Stadsbiblioteket',
        area: 'Kung Oscars väg',
        lat: 55.60047,
        lng: 12.9944,
        radius: 60,
        clue: 'Här hämtade jag dig varje torsdag i trettio år, och så gick vi hem genom parken. Låten har samma tempo som vi, fast den sjunger om fel stad.',
        title: 'Sakta vi gå genom stan',
        artist: 'Monica Zetterlund',
        spotify: 'https://open.spotify.com/track/5gBWGTO2prExy9yVwhUbOU',
        note: 'Monica Zetterlund promenerar i Stockholm. Vi klarade oss bra med Malmö.'
      },
      {
        id: 'carlgustafsvag',
        code: 'A5',
        place: 'Carl Gustafs väg',
        area: 'Kronborg',
        lat: 55.59527,
        lng: 12.99243,
        radius: 50,
        clue: 'Vårt kök låg här. Låten undrar om man fortfarande behövs när man blivit gammal, och siffran i titeln lät som en evighet när den kom. Du satte på den varje födelsedag och svarade ja.',
        title: "When I'm Sixty-Four",
        artist: 'The Beatles',
        spotify: 'https://open.spotify.com/track/1NrbnHlR2BFREcyWXHIHip',
        note: 'The Beatles, 1967. Jag har passerat siffran med sjutton år nu, och svaret gäller väl än.'
      },
      {
        id: 'tallriken',
        code: 'A6',
        place: 'Tallriken',
        area: 'Pildammsparken',
        lat: 55.59005,
        lng: 12.98871,
        radius: 90,
        clue: 'Sixten springer sina varv här medan jag sitter på vår bänk. Jag har lovat honom att fråga dig samma sak som låten frågar: om hunden får följa med.',
        title: 'Änglahund',
        artist: 'Hasse Andersson',
        spotify: 'https://open.spotify.com/track/4GgAm1IIj5mIUsA8ucKA0k',
        note: 'Hasse Andersson, på skånska som sig bör. Vi kommer när vi kommer, Maj. Det är ingen brådska.'
      }
    ]
  },

  // Brev 5: Petra, 16, syntare. Ett blandband till brevvännen i Luleå, daterat fyrtio år före veckan.
  {
    id: '2027-v02',
    start: '2027-01-11',
    letter: {
      dateline: 'Malmö den 11 januari 1987',
      greeting: 'Hej Annika!',
      body: 'Tack för bandet, jag har nästan spelat sönder det! Här kommer mitt. Jag har skrivit upp var i stan varje låt hör hemma, så får du Malmö på köpet. Skriv snart och berätta om det är sant att ni har snö ända till maj.',
      sign: 'Din brevvän Petra',
      ps: 'Spola tillbaka innan du lyssnar.'
    },
    spots: [
      {
        id: 'gustav',
        code: 'A1',
        place: 'Gustav Adolfs torg',
        area: 'Gamla staden',
        lat: 55.6027,
        lng: 13.00124,
        radius: 50,
        clue: 'Här väntar jag på bussen varje dag med freestylen på. Världens bästa band, och titeln handlar om att aldrig få nog. Det får jag inte heller.',
        title: "Just Can't Get Enough",
        artist: 'Depeche Mode',
        spotify: 'https://open.spotify.com/track/0qi4b1l0eT3jpzeNHeFXDT',
        note: 'Depeche Mode. Batterierna tar slut på torsdagar, så då får jag nynna resten själv.'
      },
      {
        id: 'sodergatan',
        code: 'A2',
        place: 'Södergatan',
        area: 'Gågatan',
        lat: 55.60395,
        lng: 13.00128,
        radius: 40,
        clue: 'På lördagarna står syntarna på ena sidan gågatan och hårdrockarna på den andra. Min brorsa står på fel sida. Jag la med hans favorit så du hör vad jag står ut med hemma.',
        title: 'The Final Countdown',
        artist: 'Europe',
        spotify: 'https://open.spotify.com/track/3MrRksHupTVEQ7YbA0FsZK',
        note: 'Europe. Han spelar introt på luftsynt genom väggen. Säg inte till någon att jag kan hela texten.'
      },
      {
        id: 'royal',
        code: 'A3',
        place: 'Biograf Royal',
        area: 'Södra Tullgatan',
        lat: 55.60171,
        lng: 13.00085,
        radius: 40,
        clue: 'Här såg jag flygfilmen som alla pratar om, två gånger. Piloterna var väl okej, men det var den här låten jag gick hem med.',
        title: 'Take My Breath Away',
        artist: 'Berlin',
        spotify: 'https://open.spotify.com/track/15MJ5NThPjj6xhPcts8MiY',
        note: 'Berlin, från Top Gun. Jag grät lite andra gången. Det stannar mellan oss.'
      },
      {
        id: 'gamlakyrkogarden',
        code: 'A4',
        place: 'Gamla kyrkogården',
        area: 'Gamla staden',
        lat: 55.60188,
        lng: 12.99715,
        radius: 60,
        clue: 'Vi brukar sitta här efter skolan och försöka se bleka ut. Sångaren har rufsigt hår och utsmetat läppstift, och titeln påstår något om killar som ingen av oss tror på.',
        title: "Boys Don't Cry",
        artist: 'The Cure',
        spotify: 'https://open.spotify.com/track/1QFh8OH1e78dGd3VyJZCAC',
        note: 'The Cure. Mamma undrar varför jag aldrig lyssnar på något glatt. Det här ÄR glatt.'
      },
      {
        id: 'kungsparken',
        code: 'A5',
        place: 'Kungsparken',
        area: 'Gamla staden',
        lat: 55.60368,
        lng: 12.99286,
        radius: 80,
        clue: 'Mamma säger att jag inte får gena genom parken när det är mörkt. Låten letar efter samma djur som hon är rädd för.',
        title: 'Var e vargen',
        artist: 'Imperiet',
        spotify: 'https://open.spotify.com/track/46mRVJNDTQ51h3lzMFFlIP',
        note: 'Imperiet. Det närmaste gitarrer jag går med på.'
      },
      {
        id: 'posthuset',
        code: 'A6',
        place: 'Posthuset',
        area: 'Posthusplatsen',
        lat: 55.60997,
        lng: 12.99802,
        radius: 50,
        clue: 'Här lämnar jag kuvertet, så det är här bandet tar slut. Sista låten är tyskar med syntar som inte tänker bli gamla. Jag skriver under på det.',
        title: 'Forever Young',
        artist: 'Alphaville',
        spotify: 'https://open.spotify.com/track/4S1VYqwfkLit9mKVY3MXoo',
        note: 'Alphaville. Om fyrtio år sitter vi väl och lyssnar på den här och skrattar. Skriv snart!'
      }
    ]
  }
];
