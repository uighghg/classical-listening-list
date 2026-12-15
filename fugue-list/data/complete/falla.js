// Manuel de Falla: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Manuel_de_Falla
// The page gives no catalogue numbers, so that field is blank throughout; years are the page's composition years.
// One entry per piece for the Siete canciones populares españolas, the Trois mélodies and the Cuatro piezas españolas,
// with an entry for each set as well; the titles of the pieces inside these sets are not on the page and follow the published order.
// Lost works are listed and marked "(lost)". Concert excerpts often heard alone (the suites and the Miller's Dance from
// El sombrero de tres picos, the Ritual Fire Dance, the Spanish Dance from La vida breve) have their own entries; the
// 1917 pantomime El corregidor y la molinera and the three versions of El amor brujo are folded into the main entries.
// The sections of Homenajes that began as separate pieces (the Arbós fanfare, the Debussy and Dukas tombeaux) are listed
// in their original form; Pedrelliana exists only inside Homenajes. Falla's own piano versions of his works are folded in.
// Left out from the page's arrangements: Cançó de Nadal (1922), Preludio (1924) and Ave María (1932), whose scoring
// the page does not give.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sombrero") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("falla", [
  ["Ballets", "orch", "ballet", [
    ["sombrero", "El sombrero de tres picos", "", "1919"],
    ["hatsuite1", "El sombrero de tres picos, Suite No. 1", "", "", "", "folk"],
    ["hatsuite2", "El sombrero de tres picos, Suite No. 2", "", "", "", "spanish"],
    ["farruca", "Danza del molinero (Farruca) (from “El sombrero de tres picos”)", "", "1919", "", "spanish"],
    ["amor", "El amor brujo", "", "1915"],
    ["firedance", "Danza ritual del fuego (“Ritual Fire Dance”) (from “El amor brujo”)", "", "1915", "", "folk dance"]
  ]],
  ["Operas and zarzuelas", "opera", "opera", [
    ["vidabreve", "La vida breve", "", "1904–05", "", "folk"],
    ["vbdanza", "Spanish Dance No. 1 (from “La vida breve”)", "", "1904–05", "orch", "spanish"],
    ["retablo", "El retablo de maese Pedro", "", "1919–23"],
    ["fuegofatuo", "Fuego fatuo (unfinished, on themes by Chopin)", "", "1918–19"],
    ["amoresines", "Los amores de la Inés", "", "1902"],
    ["limosna", "Limosna de amor", "", "1901–02"],
    ["prisionero", "Prisionero de guerra (with Amadeo Vives)", "", "c. 1903–04"],
    ["cornetin", "El cornetín de órdenes (with Amadeo Vives; lost)", "", "c. 1903"],
    ["cruzmalta", "La cruz de Malta (with Amadeo Vives; lost)", "", "c. 1903"],
    ["juanapetra", "La Juana y la Petra, o La casa de tócame Roque (lost)", "", "1900"],
    ["villamediana", "El conde de Villamediana (lost)", "", "1887"]
  ]],
  ["Concertos", "conc", "", [
    ["noches", "Noches en los jardines de España", "", "1915"],
    ["harpsichord", "Harpsichord Concerto", "", "c. 1923–26"]
  ]],
  ["Orchestral works", "orch", "", [
    ["homenajes", "Homenajes, suite for orchestra", "", "1938–39", "", "lament"],
    ["granteatro", "El gran teatro del mundo, incidental music", "", "1927"]
  ]],
  ["Choral works", "chor", "", [
    ["atlantida", "Atlántida, cantata escénica (completed by Ernesto Halffter)", "", "1927–46"],
    ["balada", "Balada de Mallorca", "", "1933"]
  ]],
  ["Songs", "song", "", [
    ["canciones", "Siete canciones populares españolas", "", "1914"],
    ["cpe1", "El paño moruno (from “Siete canciones populares españolas”)", "", "1914", "", "folk"],
    ["cpe2", "Seguidilla murciana (from “Siete canciones populares españolas”)", "", "1914", "", "folk spanish"],
    ["cpe3", "Asturiana (from “Siete canciones populares españolas”)", "", "1914", "", "folk"],
    ["cpe4", "Jota (from “Siete canciones populares españolas”)", "", "1914", "", "folk spanish"],
    ["cpe5", "Nana (from “Siete canciones populares españolas”)", "", "1914", "", "folk"],
    ["cpe6", "Canción (from “Siete canciones populares españolas”)", "", "1914", "", "folk"],
    ["cpe7", "Polo (from “Siete canciones populares españolas”)", "", "1914", "", "folk"],
    ["troismelodies", "Trois mélodies (Gautier)", "", "1909–10"],
    ["tm1", "Les colombes (from “Trois mélodies”)", "", "1909–10"],
    ["tm2", "Chinoiserie (from “Trois mélodies”)", "", "1909–10"],
    ["tm3", "Séguidille (from “Trois mélodies”)", "", "1909–10", "", "folk spanish"],
    ["psyche", "Psyché, for voice, flute, harp and string trio", "", "1924"],
    ["soneto", "Soneto a Córdoba, for voice and harp or piano", "", "1927"],
    ["oracion", "Oración de las madres que tienen sus hijos en sus brazos", "", "1914"],
    ["panronda", "El pan de Ronda que sabe a verdad", "", "1915"],
    ["nochebuena", "Cantares de Nochebuena, nine popular songs for voice and guitar", "", "1903–04", "", "folk"],
    ["ojillos", "Tus ojillos negros", "", "1902–03"],
    ["preludios", "Preludios", "", "c. 1900"],
    ["rima", "Rima", "", "c. 1900"],
    ["diosmio", "Dios mío, qué solos se quedan los muertos", "", "c. 1900", "", "lament"]
  ]],
  ["Piano works", "key", "", [
    ["piezas", "Cuatro piezas españolas", "", "c. 1906–09", "", "folk"],
    ["pe1", "Aragonesa (from “Cuatro piezas españolas”)", "", "c. 1906–09", "", "folk"],
    ["pe2", "Cubana (from “Cuatro piezas españolas”)", "", "c. 1906–09", "", "folk"],
    ["pe3", "Montañesa (from “Cuatro piezas españolas”)", "", "c. 1906–09", "", "folk nature"],
    ["pe4", "Andaluza (from “Cuatro piezas españolas”)", "", "c. 1906–09", "", "folk"],
    ["fantasiabetica", "Fantasía Bética", "", "1919", "", "folk"],
    ["tombeaudukas", "Pour le tombeau de Paul Dukas", "", "1935", "", "lament"],
    ["volga", "Canto de los remeros del Volga (Song of the Volga Boatmen)", "", "1922", "", "folk"],
    ["allegro", "Allegro de concierto", "", "1903–04"],
    ["cortejo", "Cortejo de gnomos", "", "1901", "", "programme"],
    ["valscapricho", "Vals capricho", "", "1900", "", "waltz"],
    ["serenata", "Serenata andaluza", "", "1900", "", "folk"],
    ["cancion", "Canción", "", "1900"],
    ["mazurka", "Mazurka in C minor", "", "1899", "", "mazurka"],
    ["nocturne", "Nocturne", "", "1896"]
  ]],
  ["Guitar works", "inst", "", [
    ["tombeaudebussy", "Homenaje: Pour le tombeau de Claude Debussy", "", "1920", "", "lament"]
  ]],
  ["Chamber music", "cham", "", [
    ["fanfarefete", "Fanfare pour une fête, for two trumpets, timpani and side drum", "", "1921"],
    ["fanfarearbos", "Fanfare sobre el nombre de Arbós, for trumpets, horns and drums", "", "1934"],
    ["melodia", "Melodía, for cello and piano", "", "1897"],
    ["romanza", "Romanza, for cello and piano", "", "1898"],
    ["piezac", "Piece in C major, for cello and piano", "", "1898"]
  ]],
  ["Arrangements", "chor", "", [
    ["faune", "Prélude à l'après-midi d'un faune (Debussy), arrangement", "", "1924", "orch", "programme"],
    ["barbiere", "Overture to “The Barber of Seville” (Rossini), arrangement", "", "1924–25", "orch", "opera"],
    ["amfiparnaso", "L'Amfiparnaso (Vecchi), arrangement", "", "1934"],
    ["invocatio", "Invocatio ad individuam Trinitatem", "", "1935", "", "sacred"],
    ["himno", "Himno marcial", "", "1937"],
    ["emendemus", "Emendemus in melius", "", "1939", "", "sacred"],
    ["pradoverde", "Madrigal: Prado verde y florido", "", "1939"],
    ["romancegranada", "Romance de Granada: Qué es de ti, desconsolado", "", "1939"],
    ["ganadico", "Tan buen ganadico", "", "1939"],
    ["orasus", "¡Ora, sus!", "", "1939"],
    ["omagnum", "O magnum mysterium (In circuncisione Domini)", "", "1940–42", "", "sacred"],
    ["tenebrae", "Tenebrae factae sunt (responsory)", "", "1940–42", "", "sacred"],
    ["miserere", "Miserere mei, Deus (Psalm 50)", "", "1940–42", "", "sacred"],
    ["sanctijacobi", "In festo Sancti Jacobi (O lux et decus Hispaniae)", "", "1940–42", "", "sacred"],
    ["benedictus", "Benedictus (from the Mass “Vidi speciosam”)", "", "1940–42", "", "sacred"],
    ["gloria", "Gloria (from the Mass “Vidi speciosam”)", "", "1940–42", "", "sacred"],
    ["estrella", "Cançó de l'estrella", "", "1941–42", "", "folk"],
    ["donjoan", "Romance de Don Joan y Don Ramón", "", "1941–42", "", "folk"]
  ]]
]);
