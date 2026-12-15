// Isaac Albéniz: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Isaac_Alb%C3%A9niz
// Catalogue numbers and years are the page's; most works without an opus number have no year there and are left blank.
// Iberia is dated 1905–08 as in the curated entry (the page gives 1907–1908 for the whole collection).
// One entry per piece for the sets whose pieces the page names or that are published with named pieces (Iberia,
// Suite española No. 1, España, Cantos de España, Recuerdos de viaje, Les saisons, Rêves); sets of generically
// numbered pieces (waltzes, études, mazurkas, Spanish dances, song sets) are one entry each.
// Asturias (Leyenda) is the curated work "asturias"; it first appeared as the Preludio of Cantos de España, Op. 232 No. 1,
// so that number has no entry of its own. Torre Bermeja has its own entry beside the 12 Piezas características.
// Lost and incomplete works are listed and marked; the unrealized opera Guinevere and the unrealized parts 2 and 3 of
// Catalonia are left out. Spellings fixed from the page: Bolaños, Caterpillar, La real hembra, Pepita Jiménez.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "iberia") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("albeniz", [
  ["Spanish suites", "key", "folk", [
    ["iberia", "Iberia", "", "1905–08"],
    ["evocacion", "Evocación (from “Iberia”, Book 1)", "", "1905–08"],
    ["elpuerto", "El puerto (from “Iberia”, Book 1)", "", "1905–08"],
    ["fetedieu", "Fête-Dieu à Séville (from “Iberia”, Book 1)", "", "1905–08", "", "programme"],
    ["rondena", "Rondeña (from “Iberia”, Book 2)", "", "1905–08", "", "spanish"],
    ["almeria", "Almería (from “Iberia”, Book 2)", "", "1905–08"],
    ["triana", "Triana (from “Iberia”, Book 2)", "", "1905–08"],
    ["albaicin", "El Albaicín (from “Iberia”, Book 3)", "", "1905–08"],
    ["elpolo", "El polo (from “Iberia”, Book 3)", "", "1905–08"],
    ["lavapies", "Lavapiés (from “Iberia”, Book 3)", "", "1905–08"],
    ["malaga", "Málaga (from “Iberia”, Book 4)", "", "1905–08", "", "spanish"],
    ["jerez", "Jerez (from “Iberia”, Book 4)", "", "1905–08"],
    ["eritana", "Eritaña (from “Iberia”, Book 4)", "", "1905–08"],
    ["se1granada", "Granada (Serenata) (from “Suite española No. 1”)", "Op. 47 No. 1", "1882–89"],
    ["se1cataluna", "Cataluña (Curranda) (from “Suite española No. 1”)", "Op. 47 No. 2", "1882–89", "", "dance"],
    ["se1sevilla", "Sevilla (Sevillanas) (from “Suite española No. 1”)", "Op. 47 No. 3", "1882–89", "", "spanish"],
    ["se1cadiz", "Cádiz (from “Suite española No. 1”)", "Op. 47 No. 4", "1882–89"],
    ["asturias", "Asturias (Leyenda)", "Op. 47 No. 5", "1892"],
    ["se1aragon", "Aragón (Fantasía) (from “Suite española No. 1”)", "Op. 47 No. 6", "1882–89", "", "spanish"],
    ["se1castilla", "Castilla (Seguidillas) (from “Suite española No. 1”)", "Op. 47 No. 7", "1882–89", "", "spanish"],
    ["se1cuba", "Cuba (from “Suite española No. 1”)", "Op. 47 No. 8", "1882–89"],
    ["op97", "Suite española No. 2", "Op. 97", "1888"],
    ["op165n1", "Preludio (from “España”)", "Op. 165 No. 1", "1890"],
    ["op165n2", "Tango in D major (from “España”)", "Op. 165 No. 2", "1890", "", "tango"],
    ["op165n3", "Malagueña (from “España”)", "Op. 165 No. 3", "1890", "", "spanish"],
    ["op165n4", "Serenata (from “España”)", "Op. 165 No. 4", "1890"],
    ["op165n5", "Capricho catalán (from “España”)", "Op. 165 No. 5", "1890"],
    ["op165n6", "Zortzico (from “España”)", "Op. 165 No. 6", "1890", "", "dance"],
    ["op232n2", "Oriental (from “Cantos de España”)", "Op. 232 No. 2", "1892–98"],
    ["op232n3", "Bajo la palmera (from “Cantos de España”)", "Op. 232 No. 3", "1892–98"],
    ["op232n4", "Córdoba (from “Cantos de España”)", "Op. 232 No. 4", "1892–98"],
    ["op232n5", "Seguidillas (from “Cantos de España”)", "Op. 232 No. 5", "1892–98", "", "spanish"],
    ["op71n1", "En el mar (from “Recuerdos de viaje”)", "Op. 71 No. 1", "1886–87", "", "nature"],
    ["op71n2", "Leyenda (Barcarola) (from “Recuerdos de viaje”)", "Op. 71 No. 2", "1886–87"],
    ["op71n3", "Alborada (from “Recuerdos de viaje”)", "Op. 71 No. 3", "1886–87"],
    ["op71n4", "En la Alhambra (from “Recuerdos de viaje”)", "Op. 71 No. 4", "1886–87"],
    ["op71n5", "Puerta de Tierra (Bolero) (from “Recuerdos de viaje”)", "Op. 71 No. 5", "1886–87", "", "spanish"],
    ["op71n6", "Rumores de la caleta (Malagueña) (from “Recuerdos de viaje”)", "Op. 71 No. 6", "1886–87", "", "spanish"],
    ["op71n7", "En la playa (from “Recuerdos de viaje”)", "Op. 71 No. 7", "1886–87", "", "nature"]
  ]],
  ["Spanish character pieces", "key", "folk", [
    ["navarra", "Navarra (completed by Déodat de Séverac)", "", "", "", "spanish"],
    ["azulejos", "Azulejos (completed by Enrique Granados)", "", "1909"],
    ["lavega", "La Vega", "", "1897", "", "nature"],
    ["zambragran", "Zambra granadina", "", "", "", "dance"],
    ["serenataarabe", "Serenata árabe", "", ""],
    ["op181", "Célèbre sérénade espagnole", "Op. 181", "c. 1889"],
    ["mallorca", "Mallorca (Barcarola)", "Op. 202", ""],
    ["cadizgad", "Cádiz-gaditana", "", ""],
    ["arbolapian", "Arbola-pian (Zortzico)", "", "", "", "dance"],
    ["zortzico", "Zortzico in B minor", "", "", "", "dance"],
    ["op66", "Rapsodia cubana", "Op. 66", ""],
    ["op37", "Danzas españolas (set of 6)", "Op. 37", "1887", "", "spanish"],
    ["op164", "2 Danzas españolas", "Op. 164", "c. 1889", "", "spanish"],
    ["danzas6", "6 Danzas españolas (without opus number)", "", "", "", "spanish"]
  ]],
  ["Operas", "opera", "opera", [
    ["merlin", "Merlin", "", "1897–1902"],
    ["pepita", "Pepita Jiménez", "", "1895"],
    ["clifford", "Henry Clifford", "", "1895"],
    ["magicopal", "The Magic Opal", "", "1892–93"],
    ["lancelot", "Lancelot (incomplete)", "", "1902–03"]
  ]],
  ["Zarzuelas", "opera", "opera", [
    ["santonio", "San Antonio de la Florida", "", "1894"],
    ["realhembra", "La real hembra (incomplete)", "", "1902"],
    ["cuantomas", "Cuanto más viejo (lost)", "", "1881–82"],
    ["catalanes", "Catalanes de Gracia (lost)", "", "1882"]
  ]],
  ["Concertos", "conc", "", [
    ["op78", "Piano Concerto No. 1 in A minor (“Concierto fantástico”)", "Op. 78", "1887"],
    ["op70", "Rapsodia española for piano and orchestra", "Op. 70", "1886", "", "folk"],
    ["pc2", "Piano Concerto No. 2 in E (incomplete)", "", "1892"]
  ]],
  ["Orchestral works", "orch", "", [
    ["catalonia", "Catalonia (suite, first part)", "", "", "", "folk"],
    ["suitecar", "Suite característica", "", "1889"],
    ["escenas", "Escenas sinfónicas", "", "1888"]
  ]],
  ["Piano sonatas", "key", "", [
    ["sonata1", "Piano Sonata No. 1 in A♭ major", "Op. 28", "1884"],
    ["sonata2", "Piano Sonata No. 2 (lost)", "Op. 60", ""],
    ["sonata3", "Piano Sonata No. 3 in A♭ major", "Op. 68", "1886"],
    ["sonata4", "Piano Sonata No. 4 in A major", "Op. 72", "1887"],
    ["sonata5", "Piano Sonata No. 5 in G♭ major", "Op. 82", "c. 1887"],
    ["sonata6", "Piano Sonata No. 6 (lost)", "", ""],
    ["sonata7", "Piano Sonata No. 7 in E♭ major", "Op. 111", ""]
  ]],
  ["Piano suites", "key", "", [
    ["op201n1", "Le printemps (from “Les saisons”)", "Op. 201 No. 1", "1892", "", "nature"],
    ["op201n2", "L'été (from “Les saisons”)", "Op. 201 No. 2", "1892", "", "nature"],
    ["op201n3", "L'automne (from “Les saisons”)", "Op. 201 No. 3", "1892", "", "nature"],
    ["op201n4", "L'hiver (from “Les saisons”)", "Op. 201 No. 4", "1892", "", "nature"],
    ["op101n1", "Berceuse (from “Rêves”)", "Op. 101 No. 1", "1891"],
    ["op101n2", "Scherzino (from “Rêves”)", "Op. 101 No. 2", "1891"],
    ["op101n3", "Chant d'amour (from “Rêves”)", "Op. 101 No. 3", "1891"],
    ["op54", "Suite ancienne No. 1", "Op. 54", "1886", "", "baroquedance"],
    ["op64", "Suite ancienne No. 2", "Op. 64", "1886", "", "baroquedance"],
    ["suiteanc3", "Suite ancienne No. 3", "", "", "", "baroquedance"]
  ]],
  ["Études", "key", "virtuoso", [
    ["op40", "Estudio de concierto in B minor (“Deseo”)", "Op. 40", "1885"],
    ["op56", "Estudio impromptu in B minor", "Op. 56", "1886"],
    ["op65", "7 Estudios en los tonos naturales mayores", "Op. 65", "1886"]
  ]],
  ["Mazurkas", "key", "mazurka", [
    ["mazurkas66", "6 Mazurkas de salón", "Op. 66", ""],
    ["op80", "Mazurka in G♭ major (“Recuerdos”)", "Op. 80", ""],
    ["op81", "Mazurka de salón in E♭ major", "Op. 81", ""],
    ["op95", "Mazurka de salón in E♭ major (“Amalia”)", "Op. 95", "1888"],
    ["op96", "Mazurka de salón in D minor (“Ricordatti”)", "Op. 96", "1889"]
  ]],
  ["Waltzes", "key", "waltz", [
    ["op25", "6 Pequeños valses", "Op. 25", "1884"],
    ["op170", "L'automne, valse", "Op. 170", "1890s", "", "nature"]
  ]],
  ["Piano pieces", "key", "", [
    ["op12", "Pavana-capricho", "Op. 12", "1884", "", "renaissancedance"],
    ["op23", "Barcarola in D♭ major", "Op. 23", "1884"],
    ["op83", "Pavana fácil para manos pequeñas", "Op. 83", "1888", "", "renaissancedance"],
    ["op92", "12 Piezas características", "Op. 92", "1888"],
    ["op92n12", "Torre Bermeja (Serenata) (from “12 Piezas características”)", "Op. 92 No. 12", "1888", "", "folk"],
    ["angustia", "Angustia (Romanza sin palabras)", "", "1886"],
    ["divasinpar", "Diva sin par", "", "1886"],
    ["balbina", "Balbina Valverde", "", ""],
    ["champagne", "Champagne", "", ""],
    ["minuetto1", "Minuetto No. 1 (lost)", "", "", "", "minuet"],
    ["minuetto2", "Minuetto No. 2 (lost)", "", "", "", "minuet"],
    ["minuetto3", "Minuetto No. 3 in A♭ major", "", "", "", "minuet"],
    ["souvenirs", "2 Souvenirs (Prélude; Asturias)", "", "1899"],
    ["improv", "3 Improvisations (wax-cylinder recordings)", "", "1903"],
    ["marcha", "Marcha militar", "", "1868"]
  ]],
  ["Songs", "song", "", [
    ["rimas", "Rimas de Bécquer", "", ""],
    ["tonellie", "To Nellie", "", ""],
    ["baladas", "6 Baladas (Marquesa de Bolaños)", "", ""],
    ["songs4", "4 Songs", "", ""],
    ["songs6", "6 Songs (only Nos. 2 and 3 survive)", "", ""],
    ["prose", "2 Morceaux en prose", "", ""],
    ["barberine", "Chanson de Barberine", "", ""],
    ["ilenest", "Il en est de l'amour", "", ""],
    ["conseilrats", "Conseil tenu par les rats (incomplete)", "", ""],
    ["caterpillar", "The Caterpillar", "", ""],
    ["giftsofgod", "The Gifts of God", "", ""],
    ["laughing", "Laughing at Love (incomplete)", "", ""]
  ]],
  ["Chamber music", "cham", "", [
    ["op102", "Berceuse for cello or violin and piano", "Op. 102", ""],
    ["morceau", "Morceau de lecture for trombone and piano", "", "1906"]
  ]],
  ["Choral works", "chor", "", [
    ["domine", "Domine, ne in furore tuo (funeral music on Psalm 6)", "", "", "", "sacred lament"]
  ]]
]);
