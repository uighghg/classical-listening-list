// Carl Nielsen: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Carl_Nielsen
// Catalogue: the opus number where there is one, followed by the FS number (Fog and Schousboe, 1965); FS 3 sub-items keep their letters.
// The page shows bare numbers "4" and "6" beside the J. P. Jacobsen song sets FS 12 and FS 14; they are given here as Op. 4 and Op. 6.
// Folded: the string-quintet version of At the Bier of a Young Artist is filed with FS 58; the Humoresque Bagatelles Op. 11, the
// song sets, songbooks and collections are one entry each, as the page lists them.
// Left out: lost works (the brass trios and quartets FS 3a), rows that are not single pieces or have no title on the page (the various
// movements for string quartet FS 3c, the various songs FS 3n–s, the unpublished songs FS 13, the German song edition FS 15, the
// untitled FS 147 and FS 161), the Lullaby FS 3g (medium not given), the cantata FS 303 (not by Nielsen), and his arrangements of
// other composers' works (the Marseillaise FS 403, Carissimi's Jephta FS 404, Schubert's Prometheus FS 405).
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sym5") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("nielsen", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in G minor", "Op. 7, FS 16", "1892–94"],
    ["sym2", "Symphony No. 2 (“The Four Temperaments”)", "Op. 16, FS 29", "1901–02"],
    ["sym3", "Symphony No. 3 (“Sinfonia espansiva”)", "Op. 27", "1910–11"],
    ["sym4", "Symphony No. 4 (“The Inextinguishable”)", "Op. 29", "1914–16"],
    ["sym5", "Symphony No. 5", "Op. 50", "1921–22"],
    ["sym6", "Symphony No. 6 (“Sinfonia semplice”)", "FS 116", "1924–25"]
  ]],
  ["Concertos", "conc", "", [
    ["vc", "Violin Concerto", "Op. 33, FS 61", "1911"],
    ["flute", "Flute Concerto", "FS 119", "1926"],
    ["clarinet", "Clarinet Concerto", "Op. 57", "1928"]
  ]],
  ["Operas", "opera", "opera", [
    ["saul", "Saul and David (Saul og David)", "FS 25", "1898–1901"],
    ["maskarade", "Maskarade, comic opera", "FS 39", "1904–06"]
  ]],
  ["Orchestral works", "orch", "", [
    ["andantescherzo", "Andante tranquillo e Scherzo", "", "1887"],
    ["littlesuite", "Little Suite for String Orchestra", "Op. 1, FS 6", "1888"],
    ["rhapsody", "Symphonic Rhapsody (Symfonisk Rhapsodi)", "FS 7", "1888"],
    ["helios", "Helios Overture", "Op. 17, FS 32", "1903", "", "programme nature"],
    ["sagadream", "Saga Dream (Saga-Drøm)", "Op. 39, FS 46", "1907–08", "", "programme"],
    ["bier", "At the Bier of a Young Artist (Ved en ung Kunstners Baare), for strings", "FS 58", "1910", "", "lament"],
    ["nearer", "Nearer My God to Thee (Nærmere Gud til dig), paraphrase for wind", "FS 63", "1912", "", "sacred"],
    ["pan", "Pan and Syrinx (Pan og Syrinx)", "Op. 49, FS 87", "1918", "", "programme nature"],
    ["faroe", "An Imaginary Journey to the Faroe Islands (En Fantasirejse til Færøerne), rhapsodic overture", "FS 123", "1927", "", "programme folk"],
    ["bohemian", "Bohemian-Danish Folk Tunes (Bøhmisk-dansk Folketone), paraphrase for strings", "FS 130", "1928", "", "folk"]
  ]],
  ["Incidental music", "orch", "", [
    ["giske", "An Evening at Giske (En Aften paa Giske), overture", "FS 9", "1889"],
    ["snefrid", "Snefrid", "FS 17", ""],
    ["atalanta", "Atalanta, song", "FS 30", "1901", "song"],
    ["oluf", "Sir Oluf Rides (Hr. Oluf han rider)", "FS 37", "1906"],
    ["tove", "Tove", "FS 43", "1906–08"],
    ["willemoes", "Willemoes", "FS 44", "1907–08"],
    ["parents", "Parents (Forældre), piano piece", "FS 45", "1908", "key"],
    ["wolfsson", "The Wolf's Son (Ulvens Søn), two songs", "FS 50", "1909", "song"],
    ["hagbarth", "Hagbarth and Signe (Hagbarth og Signe)", "FS 57", "1910"],
    ["sankthans", "Midsummer Eve Play (Sankt Hansaftenspil)", "FS 65", "1913"],
    ["faedreland", "Native Land (Fædreland), song and chorus", "FS 71", "1915", "chor"],
    ["shakespeare", "Prologue to the Shakespeare Celebrations", "FS 80", "1916"],
    ["liar", "The Liar (Løgneren), song", "FS 88", "1918", "song"],
    ["aladdin", "Aladdin", "Op. 34, FS 89", "1918–19"],
    ["mother", "The Mother (Moderen)", "Op. 41, FS 94", "1920"],
    ["cosmus", "Cosmus, two songs", "FS 98", "1921–22", "song"],
    ["holberg", "Homage to Holberg (Hyldest til Holberg)", "FS 102", "1922"],
    ["ebbe", "Ebbe Skammelsen", "FS 117", "1925"],
    ["amor", "Cupid and the Poet (Amor og Digteren)", "Op. 54, FS 150", "1930"],
    ["easterplay", "Easter Evening Play (Paaskeaftensspil)", "FS 156", "1931"]
  ]],
  ["String quartets and quintet", "cham", "", [
    ["sq3d", "String Quartet in D minor", "FS 3d", "1882–83"],
    ["sq3k", "String Quartet in F major", "FS 3k", "1887"],
    ["sq1", "String Quartet No. 1 in G minor", "Op. 13, FS 4", "1887–88, rev. 1900"],
    ["sq2", "String Quartet No. 2 in F minor", "Op. 5, FS 11", "1890"],
    ["sq3", "String Quartet No. 3 in E♭ major", "Op. 14, FS 23", "1897–98"],
    ["sq4", "String Quartet No. 4 in F major (“Piacevolezza”)", "Op. 44, FS 36", "1906, rev. 1919"],
    ["quintetg", "String Quintet in G major", "FS 5", "1888"]
  ]],
  ["Chamber works", "cham", "", [
    ["quintet", "Wind Quintet", "Op. 43, FS 100", "1922"],
    ["duet", "Duet for two violins", "FS 3e", "1880–83"],
    ["fs3h", "Fantasy Piece for clarinet and piano (Fantasistykke)", "FS 3h", "1880"],
    ["vsg", "Violin Sonata in G major", "FS 3b", "1881"],
    ["romanceg", "Romance in G major for violin and piano", "FS 304", "1882–83"],
    ["romanced", "Romance in D major for violin and piano", "", ""],
    ["trio", "Piano Trio in G major", "FS 3i", "1883"],
    ["oboe", "Fantasy Pieces for oboe and piano (Fantasistykker)", "Op. 2, FS 8", "1889"],
    ["vs1", "Violin Sonata No. 1 in A major", "Op. 9, FS 20", "1895"],
    ["vs2", "Violin Sonata No. 2", "Op. 35, FS 64", "1912"],
    ["canto", "Canto serioso, for horn and piano", "FS 132", "1913"],
    ["serenata", "Serenata in vano, for clarinet, bassoon, horn, cello and double bass", "FS 68", "1914"],
    ["recorders", "Allegretto for two recorders", "FS 157", "1931"]
  ]],
  ["Solo instrumental works", "inst", "", [
    ["polka", "Polka in A major for violin", "FS 1", "1874", "", "polka"],
    ["gruss", "Grüss, for violin", "", "1890"],
    ["langeleg", "Three Pieces for Langeleg", "FS 77", "1918", "", "folk"],
    ["op48", "Prelude and Theme with Variations (Præludium og Tema med Variationer), for solo violin", "Op. 48, FS 104", "1923", "", "variations"],
    ["preludiopresto", "Preludio e Presto, for solo violin", "Op. 52, FS 128", "1927–28"]
  ]],
  ["Piano works", "key", "", [
    ["cobbler", "Cobbler's Wedding Waltz (Skomagerens Brudevals), doubtful", "FS 2", "1878", "", "waltz"],
    ["norsk", "Norwegian Folk Dance (Norsk Folkedans)", "", "1880–90", "", "folk dance"],
    ["fs3f", "Two Character Pieces (To Karakterstykker)", "FS 3f", "1882–83"],
    ["andante", "Andante", "", "1884–86"],
    ["klavierstuck", "Klavierstück (Piano Piece)", "", "1888–91"],
    ["op3n1", "Folk Tune (Folketone)", "Op. 3 No. 1, FS 10", "1890", "", "folk"],
    ["op3n2", "Humoresque (Humoreske)", "Op. 3 No. 2, FS 10", "1890"],
    ["op3n3", "Arabesque (Arabeske)", "Op. 3 No. 3, FS 10", "1890"],
    ["op3n4", "Mignon", "Op. 3 No. 4, FS 10", "1890"],
    ["op3n5", "Elf Dance (Alfedans)", "Op. 3 No. 5, FS 10", "1890", "", "dance"],
    ["op8", "Symphonic Suite (Symphonisk Suite)", "Op. 8, FS 19", "1894"],
    ["op11", "Humoresque Bagatelles, six pieces (Goddag! Goddag!; Sprællemanden; Snurretoppen; En lille langsom Vals; Dukkemarche; Spilleværket)", "Op. 11, FS 22", "1894–97"],
    ["bondedans", "Peasant Dance (Bondedans), polka", "", "1896–97", "", "folk polka"],
    ["festprelude", "Festive Prelude for the New Century (Fest-Præludium ved Aarhundredskiftet)", "FS 24", "1899"],
    ["gladejul", "Dream of “Silent Night” (Drømmen om “Glade Jul”)", "FS 34", "1905", "", "sacred"],
    ["chaconne", "Chaconne", "Op. 32, FS 79", "1916", "", "variations"],
    ["op40", "Theme with Variations (Tema med Variationer)", "Op. 40, FS 81", "1917", "", "variations"],
    ["luciferan", "Suite (“Den Luciferiske”, The Luciferan)", "Op. 45, FS 91", "1919–20"],
    ["op59", "Three Piano Pieces (Tre Klaverstykker)", "Op. 59, FS 131", "1928"],
    ["op53", "Piano Music for Young and Old (Klavermusik for Smaa og Store), two volumes", "Op. 53, FS 148", "1930"],
    ["fs159", "Piano Piece in C", "FS 159", "1931"],
    ["allegretto", "Allegretto", "", ""],
    ["pianopiece", "Piano Piece", "", ""],
    ["menuet", "Minuet (Menuet)", "", "", "", "minuet"],
    ["andantino", "Andantino", "", ""]
  ]],
  ["Organ works", "key", "", [
    ["op51", "29 Little Preludes (29 smaa Præludier)", "Op. 51, FS 136", "1929"],
    ["fs137", "Two Preludes (To Præludier)", "FS 137", "1930"],
    ["commotio", "Commotio", "Op. 58, FS 155", "1930–31", "", "fugue"]
  ]],
  ["Choral works with orchestra", "chor", "", [
    ["hymnus", "Hymnus amoris (Hymn of Love), for soloists, choir and orchestra", "Op. 12, FS 21", "1897"],
    ["sleep", "Sleep (Søvnen), for choir and orchestra", "Op. 18, FS 33", "1904"],
    ["funen", "Springtime on Funen (Fynsk Foraar), for soloists, choir and orchestra", "Op. 42, FS 96", "1921", "", "nature"]
  ]],
  ["Cantatas", "chor", "", [
    ["frolich", "Cantata for the Lorenz Frølich Celebration (Kantate til Lorenz Frølich-Festen)", "FS 26", "1900"],
    ["studenter", "Cantata for the Inauguration of the Students' Association Building (Kantate ved Studentersamfundets Bygnings Indvielse)", "FS 31", "1901"],
    ["aarsfest", "Cantata for the Annual University Commemoration (Kantate ved Universitetets Aarsfest)", "Op. 24, FS 47", "1908"],
    ["stormen", "Cantata for the 250th Anniversary of the Storming of Copenhagen", "FS 49", "1909"],
    ["aarhus", "Cantata for the Opening of the Aarhus National Exhibition (Aarhus Landsudstillings Aabnings-Højtidelighed), with Emilius Bangert", "FS 54", "1909"],
    ["kroyer", "Cantata for the Commemoration of P. S. Krøyer", "FS 56", "1909", "", "lament"],
    ["grosserer", "Cantata for the Centenary of the Chamber of Commerce (Kantate ved Grosserer-Societetets Hundredsaarsfest)", "Op. 31, FS 86", "1917"],
    ["polyteknisk", "Cantata for the Centenary of the Polytechnic Institute (Kantate ved Polyteknisk Læreanstalts 100 Aars Jubilæum)", "FS 140", "1929"],
    ["handelsmaend", "Cantata for the 50th Anniversary of the Young Merchants' Education Association", "FS 153", "1930"],
    ["swimming", "Cantata for the Opening of the Swimming Baths (Digtning i Sang og Toner ved Svømmehallens Indvielse)", "FS 302", "1930"]
  ]],
  ["Choral works", "chor", "", [
    ["fs3l", "Det bødes der for i lange Aar, for male choir", "FS 3l", "1887"],
    ["fs3m", "Længsel (Longing), for male choir", "FS 3m", "1887"],
    ["fs3t", "Byd mig at leve, for male choir", "FS 3t", "1887"],
    ["fs3u", "For drømte jeg fast hver eneste Nat, for male choir", "FS 3u", "1887"],
    ["spider", "The Spider's Song (Edderkoppens Sang)", "FS 27", "1899"],
    ["blankestesol", "Come, Glistening Sun (Kom blankeste Sol)", "FS 28", "1901", "", "nature"],
    ["majvise", "Morten Børup's May Song (Morten Børups Majvise), for female choir", "FS 305", "1906", "", "nature"],
    ["siskin", "The Song of the Siskin (Sidskensang)", "FS 40", "1907", "", "nature"],
    ["gudsengel", "Kom Gudsengel, stille Død!", "FS 41", "1907"],
    ["aftenstemning", "Evening Mood (Aftenstemning)", "FS 48", "1908", "", "nature"],
    ["paaskeliljen", "The Daffodil (Paaske-Liljen)", "FS 59", "1910"],
    ["bornehjaelp", "Song for the Children's Relief Day (Børnehjælpdagens Sang)", "FS 62", "1911"],
    ["ungdomssang", "Youth Song (Ungdomssang)", "FS 66", "1913"],
    ["julesne", "Oh, Christmas Snow from Bethlehem (Ak, Julesne fra Bethlehem), for soprano and male choir", "FS 67", "1914", "", "sacred"],
    ["fredlys", "Fredlys din Jord, du danske Mand!, for male choir", "FS 69", "1914"],
    ["fane", "Hail to Thee, Our Banner! (Hil dig, vor Fane!), for male choir", "FS 73", "1915"],
    ["gade", "Hymn for Niels W. Gade's Centenary (Hymne til Mindefester paa Niels W. Gades 100-Aarsdag)", "FS 85", "1917"],
    ["yndigt", "Der er et yndigt land", "FS 110", "1924"],
    ["hymnlife", "Hymn to Life (Hymne til Livet)", "FS 113", "1923–24"],
    ["foraarssang", "Spring Song (Foraarssang)", "FS 118", "1926", "", "nature"],
    ["skolesange", "Two School Songs (To Skolesange)", "FS 138", "1929"],
    ["motets", "Three Motets (Tre Motetter)", "Op. 55, FS 139", "1929", "", "sacred"],
    ["hjemstavn", "Homecoming (Hjemstavn)", "FS 141", "1929"],
    ["fremtidens", "Country to Come (Fremtidens Land)", "FS 144", "1929"],
    ["canons", "Six Canons for use in schools and training colleges", "FS 152", "1930", "", "fugue"],
    ["nordensharpe", "Lay of the Nordic Harp (Kvadet om Nordens Harpe)", "FS 154", "1930"],
    ["ligbraending", "Song for the Jubilee of the Danish Cremation Union, for five-part mixed choir", "FS 149", "1931"],
    ["graeshoppen", "Græshoppen sidder paa Engen, for male choir", "FS 158", "1931", "", "nature"]
  ]],
  ["Melodramas", "orch", "", [
    ["neruda", "In Memoriam Franz Neruda, for reciter and orchestra", "FS 74", "1915", "", "lament"],
    ["iceland", "Iceland (Island), for reciter and orchestra", "FS 134", "1929"]
  ]],
  ["Songs", "song", "", [
    ["op4", "Five Poems by J. P. Jacobsen (Musik til fem Digte af J. P. Jacobsen)", "Op. 4, FS 12", "1891"],
    ["op6", "Songs and Verses by J. P. Jacobsen (Viser og Vers af J. P. Jacobsen)", "Op. 6, FS 14", "1891"],
    ["op10", "Six Songs to texts by Ludvig Holstein", "Op. 10, FS 18", "1895–96"],
    ["op21", "Strophic Songs (Strofiske Sange)", "Op. 21, FS 42", "1905–07"],
    ["danskemand", "Thou Danish Man (Du danske Mand)", "FS 35", "1906"],
    ["lettegang", "Jeg synes om din lette Gang", "FS 38", "1906"],
    ["enstemmige", "Unison Songs for Folk High Schools, Gymnastics and Rifle Clubs (Enstemmige Sange), including Vi frie Folk", "FS 51", "1908"],
    ["deunges", "Song of the Young (De Unges Sang)", "FS 52", "1909"],
    ["snapsen", "Til Snapsen i ‘Bel Canto’", "FS 53", "1909"],
    ["afholdssang", "Temperance Song (Afholdssang)", "FS 55", "1909"],
    ["snes1", "A Score of Danish Songs (En Snes danske Viser), Vol. I, with Thomas Laub", "FS 70", "1913–15", "", "folk"],
    ["snes2", "A Score of Danish Songs (En Snes danske Viser), Vol. II, with Thomas Laub", "FS 78", "1914–17", "", "folk"],
    ["barnetssang", "Children's Song (Barnets Sang)", "FS 72", "1915"],
    ["borup1", "Melodies for Borup's Danish Songbook I (Melodier til Borups Dansk Sangbog I)", "FS 75", "1915"],
    ["studie", "Study on Nature (Studie efter Naturen)", "FS 82", "1916", "", "nature"],
    ["salmer", "Hymns and Sacred Songs (Salmer og Aandelige Sange)", "FS 83", "1912–16", "", "sacred"],
    ["blomstervise", "Flower Song (Blomstervise)", "FS 84", "1917", "", "nature"],
    ["spiritual", "Two Spiritual Songs (Den store Mester kommer; Udrundne er de gamle Dage)", "FS 92", "1917–18", "", "sacred"],
    ["christianshavn", "Christianshavn", "FS 90", "1918"],
    ["gry", "Dawn (Gry)", "FS 93", "1919–20"],
    ["tyve", "Twenty Folk Melodies (Tyve folkelige Melodier)", "FS 95", "1917–21", "", "folk"],
    ["fire", "Four Folk Melodies (Fire folkelige Melodier)", "FS 101", "1922", "", "folk"],
    ["sonja", "Sof sott, du lilla Sonja", "FS 99", "1922"],
    ["melodibog", "Songbook for the Folk High School (Folkehøjskolens Melodibog)", "FS 103", "1922", "", "folk"],
    ["danskarbejde", "Sang for ‘Dansk Arbejde’", "FS 105", "1923"],
    ["himlen", "Himlen mørkner stor og stum, Christmas song", "FS 106", "1923"],
    ["komjul", "Kom Jul til Jord, Christmas song", "FS 107", "1923"],
    ["hjemligejul", "Hjemlige Jul, Christmas song", "FS 108", "1923"],
    ["bear", "Ballad of the Bear (Balladen om Bjørnen)", "Op. 47, FS 109", "1923"],
    ["slangens", "Det vi ved, at siden Slangens Gift", "FS 112", "1923–24"],
    ["smaasange", "Ten Little Danish Songs (Ti danske Smaasange)", "FS 114", "1923–24"],
    ["jydske", "Four Jutlandish Songs (Fire jydske Sange)", "FS 115", "1923–24", "", "folk"],
    ["sangbogen", "A Danish Songbook for School and Home (Sangbogen Danmark)", "FS 111", "1924"],
    ["borup2", "New Melodies for Borup's Songbook II (Nye Melodier til Borups Sangbog II)", "FS 120", "1926"],
    ["danskvejr", "Danish Weather (Dansk Vejr)", "FS 122", "1926–27", "", "nature"],
    ["vocalise", "Vocalise-Etude, for soprano and piano", "FS 124", "1927", "", "virtuoso"],
    ["tillaeg", "Supplement to the Folk High School Songbook (Tillæg til Folkehøjskolens Melodibog)", "FS 125", "1927", "", "folk"],
    ["dentraenger", "Den trænger, ud til hvert et Sted", "FS 126", "1927"],
    ["guldfloden", "The Golden River (Guldfloden)", "FS 127", "1927"],
    ["laerkelil", "Welcome Little Lark (Velkommen Lærkelil)", "FS 133", "1928", "", "nature"],
    ["host", "It Is Autumn (Det är Höst)", "FS 121", "1929", "", "nature"],
    ["stilletog", "Der gaar et stille Tog", "FS 142", "1929"],
    ["fodeo", "To My Native Island (Til min Fødeø)", "FS 143", "1929"],
    ["blunder", "Danmark nu blunder den lyse Nat", "FS 145", "1929", "", "nature"],
    ["vijyder", "We of Jutland (Vi Jyder)", "FS 146", "1929"],
    ["gensyn", "Retrospect (Gensyn)", "FS 151", "1930"]
  ]]
]);
