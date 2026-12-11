// Alla platser och låtar i jakten.
//
// Byt låt:    ändra title, artist, spotify och note.
// Flytta:     ändra lat och lng (högerklicka i valfri karttjänst för koordinater).
// Svårighet:  radius är hur nära man måste komma, i meter.
// Ändra inte id på en plats som redan finns: det är så sparade upplåsningar hittar rätt.
//
// code är spårets plats på "tolvan": A1–A6 är innerstan, B1–B6 ligger längre ut.

window.SPOTS = [
  {
    id: 'stortorget',
    code: 'A1',
    place: 'Stortorget',
    area: 'Gamla staden',
    lat: 55.60612,
    lng: 13.00062,
    radius: 60,
    clue: 'Börja mitt i stan, under kungen på hästen. Första spåret bär stadens namn.',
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
    clue: 'En av Nordens största scener. Här spelade en glamrockare från stan Jesus.',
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
    clue: 'Gamla chokladfabriken på Bergsgatan. Kultur på dagen, bas om natten.',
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
    clue: 'Torget där arbetarna lyfter hela staden på sina händer.',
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
    clue: 'Sveriges äldsta folkpark. Leta upp palatset med lökkupolerna.',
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
    clue: 'En studio på Sofielundsvägen. Härifrån åkte en kärlekslåt ut i hela världen 1996.',
    title: 'Lovefool',
    artist: 'The Cardigans',
    spotify: 'https://open.spotify.com/track/7aQjPecQdIuNd1sz3KCDhD',
    note: 'The Cardigans spelade in albumet First Band on the Moon på Tambourine Studios i Malmö.'
  },
  {
    id: 'ngbg',
    code: 'B1',
    place: 'Plan B',
    area: 'Norra Grängesbergsgatan',
    lat: 55.58394,
    lng: 13.02725,
    radius: 60,
    clue: 'Industrigatan som blev stadens nattliv. Verkstäder på dagen, klubbar på natten.',
    title: 'Animals',
    artist: 'Minilogue',
    spotify: 'https://open.spotify.com/track/6vLNx6iQjY7ima1zM1nL2M',
    note: 'Minilogue var Malmöduon Sebastian Mullaert och Marcus Henriksson. Animals kom 2008 och hör hemma i mörka lokaler som de här.'
  },
  {
    id: 'pildammarna',
    code: 'B2',
    place: 'Pildammsteatern',
    area: 'Pildammsparken',
    lat: 55.58812,
    lng: 12.99281,
    radius: 70,
    clue: 'Friluftsscenen i parken med dammarna. Hit går man en ljus sommarkväll.',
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
    clue: 'Längst ut på bryggan, där Malmö badar året om.',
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
    clue: '190 meter som vrider sig ett kvarts varv. Titta upp tills du blir yr.',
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
    clue: 'Arenan i Hyllie där Europa röstade fram sina vinnare 2013 och 2024.',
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
    clue: 'Gå så långt ut mot bron du kommer. Sista spåret är ledmotivet till en tv-serie.',
    title: 'Hollow Talk',
    artist: 'Choir of Young Believers',
    spotify: 'https://open.spotify.com/track/0tJ1h8PlEKcboDrd9nQs9C',
    note: 'Ledmotivet till tv-serien Bron, som börjar med ett fynd mitt på Öresundsbron.'
  }
];
