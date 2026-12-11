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
  }
];
