// Benjamin Britten: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Benjamin_Britten
// Opus numbers are Britten's own, as the page gives them. Years are composition years from the page; for the operas the
// page's genre list gives only premiere dates, so their years come from the page's "By opus number" list.
// The fetch read the page verbatim only up to the violin, viola and piano section; the later chamber, solo, film and
// opus-list entries come from a summary of the rest of the page and are less certain.
// An American Overture is left without a number: the page gives it Op. 27, which is the number of Hymn to St Cecilia.
// The three cello suites are listed one by one (each has its own opus number) rather than as the curated set.
// Folded to keep to the scope: Britten's folk-song arrangements (eight volumes) and his Purcell realizations are set
// entries, with four of the best-known folk-song arrangements listed singly; Friday Afternoons, Cabaret Songs, Five Flower
// Songs and similar sets are single entries.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "grimes") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("britten", [
  ["Operas", "opera", "opera", [
    ["paulbunyan", "Paul Bunyan", "Op. 17", "1941"],
    ["grimes", "Peter Grimes", "Op. 33", "1945"],
    ["lucretia", "The Rape of Lucretia", "Op. 37", "1946"],
    ["herring", "Albert Herring", "Op. 39", "1947"],
    ["beggars", "The Beggar's Opera", "Op. 43", "1948"],
    ["sweep", "Let's Make an Opera (“The Little Sweep”)", "Op. 45", "1949"],
    ["budd", "Billy Budd", "Op. 50", "1951"],
    ["gloriana", "Gloriana", "Op. 53", "1953"],
    ["screw", "The Turn of the Screw", "Op. 54", "1954"],
    ["noye", "Noye's Fludde", "Op. 59", "1957", "", "sacred"],
    ["dream", "A Midsummer Night's Dream", "Op. 64", "1960"],
    ["wingrave", "Owen Wingrave", "Op. 85", "1970–71"],
    ["venice", "Death in Venice", "Op. 88", "1973"]
  ]],
  ["Church parables", "opera", "opera sacred", [
    ["curlew", "Curlew River", "Op. 71", "1964"],
    ["furnace", "The Burning Fiery Furnace", "Op. 77", "1966"],
    ["prodigal", "The Prodigal Son", "Op. 81", "1968"]
  ]],
  ["Orchestral works", "orch", "", [
    ["twoportraits", "Two Portraits for string orchestra", "", "1930"],
    ["sinfonietta", "Sinfonietta", "Op. 1", "1932"],
    ["simple", "Simple Symphony", "Op. 4", "1934"],
    ["soirees", "Soirées musicales (after Rossini)", "Op. 9", "1936"],
    ["russianfuneral", "Russian Funeral for brass and percussion", "", "1936", "", "lament"],
    ["kingarthur", "King Arthur: Suite from the radio music", "", "1937"],
    ["bridgevar", "Variations on a Theme of Frank Bridge", "Op. 10", "1937"],
    ["montjuic", "Mont Juic: Suite of Catalan Dances (with Lennox Berkeley)", "Op. 12", "1937", "", "folk dance"],
    ["canadian", "Canadian Carnival", "Op. 19", "1939", "", "folk"],
    ["johnson", "Johnson over Jordan (incidental music)", "", "1939"],
    ["sinfonia", "Sinfonia da Requiem", "Op. 20", "1940", "", "lament"],
    ["matinees", "Matinées musicales (after Rossini)", "Op. 24", "1941"],
    ["american", "An American Overture", "", "1941"],
    ["prelfugue", "Prelude and Fugue for 18 Strings", "Op. 29", "1943", "", "fugue"],
    ["interludes", "Four Sea Interludes", "Op. 33a", "1945"],
    ["passacaglia", "Passacaglia from “Peter Grimes”", "Op. 33b", "1945", "", "opera variations"],
    ["guide", "The Young Person's Guide to the Orchestra", "Op. 34", "1946"],
    ["occasional", "Occasional Overture", "Op. 38", "1946"],
    ["goodwill", "Men of Goodwill: Variations on a Christmas Carol", "", "1947", "", "variations"],
    ["elizabethan", "Variations on an Elizabethan Theme (with Berkeley, Oldham, Searle, Tippett and Walton)", "", "1953", "", "variations"],
    ["glorianasuite", "Symphonic Suite from “Gloriana”", "Op. 53a", "1954", "", "opera"],
    ["folktunes", "Suite on English Folk Tunes (“A Time There Was…”)", "Op. 90", "1966–74", "", "folk"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["plymouth", "Plymouth Town", "", "1931"],
    ["sylphides", "Les Sylphides (orchestration after Chopin)", "", "1940"],
    ["pagodas", "The Prince of the Pagodas", "Op. 57", "1956"]
  ]],
  ["Concertos", "conc", "", [
    ["rondo", "Rondo concertante for piano and strings", "", "1930"],
    ["doubleconc", "Double Concerto for Violin and Viola", "", "1932"],
    ["pianoconc", "Piano Concerto", "Op. 13", "1938"],
    ["vc", "Violin Concerto", "Op. 15", "1939"],
    ["apollo", "Young Apollo", "Op. 16", "1939"],
    ["diversions", "Diversions for Piano Left Hand and Orchestra", "Op. 21", "1940", "", "variations"],
    ["scottish", "Scottish Ballad for Two Pianos and Orchestra", "Op. 26", "1941", "", "folk"],
    ["clarinetconc", "Movements for a Clarinet Concerto (completed by Colin Matthews)", "", "1942–43"],
    ["dennisbrain", "In memoriam Dennis Brain, for four horns and orchestra (unfinished)", "", "c. 1958", "", "lament"],
    ["cellosym", "Cello Symphony", "Op. 68", "1963"],
    ["lachrymae48a", "Lachrymae, for viola and string orchestra", "Op. 48a", "1976", "", "variations"]
  ]],
  ["Choral works with orchestra", "chor", "", [
    ["twopsalms", "Two Psalms", "", "1931", "", "sacred"],
    ["heaven", "The Company of Heaven", "", "1937", "", "sacred"],
    ["spirit", "The World of the Spirit", "", "1938", "", "sacred"],
    ["heroes", "Ballad of Heroes", "Op. 14", "1939", "", "lament"],
    ["penelope", "The Rescue of Penelope", "", "1943", "song", "programme"],
    ["nicolas", "Saint Nicolas", "Op. 42", "1948", "", "sacred"],
    ["spring", "Spring Symphony", "Op. 44", "1949", "", "nature"],
    ["academica", "Cantata academica", "Op. 62", "1959"],
    ["warrequiem", "War Requiem", "Op. 66", "1962"],
    ["misericordium", "Cantata misericordium", "Op. 69", "1963", "", "sacred"],
    ["building", "The Building of the House", "Op. 79", "1967", "", "sacred"],
    ["praise", "Praise We Great Men (completed by Colin Matthews)", "", "1976"],
    ["welcome", "Welcome Ode", "Op. 95", "1976"]
  ]],
  ["Songs with orchestra", "song", "", [
    ["chansons", "Quatre chansons françaises", "", "1928"],
    ["hunting", "Our Hunting Fathers", "Op. 8", "1936"],
    ["illuminations", "Les Illuminations", "Op. 18", "1939"],
    ["serenade", "Serenade for Tenor, Horn and Strings", "Op. 31", "1943"],
    ["nocturne", "Nocturne", "Op. 60", "1958", "", "nature"],
    ["phaedra", "Phaedra", "Op. 93", "1975"]
  ]],
  ["Choral works", "chor", "", [
    ["hymnvirgin", "A Hymn to the Virgin", "", "1930", "", "sacred"],
    ["nativity", "Christ's Nativity", "", "1931", "", "sacred"],
    ["boywasborn", "A Boy Was Born", "Op. 3", "1933", "", "sacred variations"],
    ["jubilateeb", "Jubilate Deo in E♭", "", "1934", "", "sacred"],
    ["tedeumc", "Te Deum in C", "", "1934", "", "sacred"],
    ["friday", "Friday Afternoons", "Op. 7", "1935"],
    ["democracy", "Advance Democracy", "", "1938"],
    ["amdg", "A.M.D.G.", "", "1939", "", "sacred"],
    ["cecilia", "Hymn to St Cecilia", "Op. 27", "1942"],
    ["ceremony", "A Ceremony of Carols", "Op. 28", "1942"],
    ["lamb", "Rejoice in the Lamb", "Op. 30", "1943", "", "sacred"],
    ["musgrave", "The Ballad of Little Musgrave and Lady Barnard", "", "1943"],
    ["festivaltedeum", "Festival Te Deum", "Op. 32", "1944", "", "sacred"],
    ["amoergosum", "Wedding Anthem (“Amo ergo sum”)", "Op. 46", "1949", "", "sacred"],
    ["flowers", "Five Flower Songs", "Op. 47", "1950", "", "nature"],
    ["hymnpeter", "Hymn to St Peter", "Op. 56a", "1955", "", "sacred"],
    ["antiphon", "Antiphon", "Op. 56b", "1955", "", "sacred"],
    ["missabrevis", "Missa brevis", "Op. 63", "1959", "", "sacred"],
    ["jubilate61", "Jubilate Deo", "", "1961", "", "sacred"],
    ["fancie", "Fancie", "", "1961"],
    ["columba", "A Hymn of St Columba", "", "1962", "", "sacred"],
    ["psalm150", "Psalm 150", "Op. 67", "1962", "", "sacred"],
    ["voicestoday", "Voices for Today", "Op. 75", "1965"],
    ["goldenvanity", "The Golden Vanity", "Op. 78", "1966", "", "folk"],
    ["crusade", "Children's Crusade", "Op. 82", "1968"],
    ["sacredprofane", "Sacred and Profane", "Op. 91", "1974–75"]
  ]],
  ["Canticles", "song", "sacred", [
    ["canticle1", "Canticle I: My beloved is mine", "Op. 40", "1947"],
    ["canticle2", "Canticle II: Abraham and Isaac", "Op. 51", "1952"],
    ["canticle3", "Canticle III: Still falls the rain", "Op. 55", "1954", "", "variations"],
    ["canticle4", "Canticle IV: The Journey of the Magi", "Op. 86", "1971"],
    ["canticle5", "Canticle V: The Death of Saint Narcissus", "Op. 89", "1974"]
  ]],
  ["Songs", "song", "", [
    ["beware", "Beware! Three Early Songs", "", "1922–26"],
    ["titfortat", "Tit for Tat", "", "1928–31"],
    ["birds", "The Birds", "", "1929", "", "nature"],
    ["onthisisland", "On This Island", "Op. 11", "1937"],
    ["fishlakes", "Fish in the Unruffled Lakes", "", "1937–47"],
    ["cabaret", "Cabaret Songs", "", ""],
    ["michelangelo", "Seven Sonnets of Michelangelo", "Op. 22", "1940"],
    ["donne", "The Holy Sonnets of John Donne", "Op. 35", "1945", "", "sacred"],
    ["lullabies", "A Charm of Lullabies", "Op. 41", "1947"],
    ["winterwords", "Winter Words", "Op. 52", "1953"],
    ["heartmatter", "The Heart of the Matter", "", "1956"],
    ["chinese", "Songs from the Chinese", "Op. 58", "1957"],
    ["holderlin", "Sechs Hölderlin-Fragmente", "Op. 61", "1958"],
    ["blake", "Songs and Proverbs of William Blake", "Op. 74", "1965"],
    ["poetsecho", "The Poet's Echo", "Op. 76", "1965"],
    ["whochildren", "Who Are These Children?", "Op. 84", "1969"],
    ["hansel", "A Birthday Hansel", "Op. 92", "1975"],
    ["folksongs", "Folk-song Arrangements (eight volumes)", "", "", "", "folk"],
    ["salley", "The Salley Gardens (folk-song arrangement)", "", "", "", "folk"],
    ["ashgrove", "The Ash Grove (folk-song arrangement)", "", "", "", "folk"],
    ["owaly", "O Waly, Waly (folk-song arrangement)", "", "", "", "folk"],
    ["foggydew", "The Foggy, Foggy Dew (folk-song arrangement)", "", "", "", "folk"],
    ["purcell", "Purcell Realizations", "", ""]
  ]],
  ["String quartets", "cham", "", [
    ["sqf", "String Quartet in F major", "", "1928"],
    ["rhapsody", "Rhapsody for string quartet", "", "1929"],
    ["quartettino", "Quartettino", "", "1930"],
    ["sqd", "String Quartet in D major", "", "1931"],
    ["allamarcia", "Alla marcia", "", "1933"],
    ["divertimenti", "Three Divertimenti", "", "1933"],
    ["sq1", "String Quartet No. 1 in D major", "Op. 25", "1941"],
    ["sq2", "String Quartet No. 2 in C major", "Op. 36", "1945"],
    ["sq3", "String Quartet No. 3", "Op. 94", "1975"]
  ]],
  ["Chamber music", "cham", "", [
    ["twopieces", "Two Pieces for Violin, Viola and Piano", "", "1929"],
    ["reflection", "Reflection for Viola and Piano", "", "1930"],
    ["phantasy", "Phantasy Quartet for Oboe and Strings", "Op. 2", "1932"],
    ["willow", "There is a willow grows aslant a brook (after Frank Bridge), for viola and piano", "", "1932"],
    ["violinsuite", "Suite for Violin and Piano", "Op. 6", "1935"],
    ["insect", "Two Insect Pieces for Oboe and Piano", "", "1935", "", "nature"],
    ["temporal", "Temporal Variations for Oboe and Piano", "", "1936", "", "variations"],
    ["reveille", "Reveille, concert study for violin and piano", "", "1937", "", "virtuoso"],
    ["lachrymae", "Lachrymae, for viola and piano", "Op. 48", "1950", "", "variations"],
    ["fanfare", "Fanfare for St Edmundsbury, for three trumpets", "", "1959"],
    ["cellosonata", "Cello Sonata in C major", "Op. 65", "1961"],
    ["gemini", "Gemini Variations", "Op. 73", "1965", "", "variations"]
  ]],
  ["Solo instrumental works", "inst", "", [
    ["violaetude", "Étude for Solo Viola", "", "1929", "", "virtuoso"],
    ["violaelegy", "Elegy for Solo Viola", "", "1930", "", "lament"],
    ["metamorphoses", "Six Metamorphoses after Ovid", "Op. 49", "1951", "", "programme"],
    ["timpani", "Timpani Piece for Jimmy", "", "1955"],
    ["nocturnal", "Nocturnal after John Dowland", "Op. 70", "1963", "", "variations"],
    ["cellosuite1", "Cello Suite No. 1", "Op. 72", "1964"],
    ["cellosuite2", "Cello Suite No. 2", "Op. 80", "1967"],
    ["harpsuite", "Suite for Harp", "Op. 83", "1969"],
    ["cellosuite3", "Cello Suite No. 3", "Op. 87", "1971", "", "folk"],
    ["sacher", "Tema “Sacher”", "", "1976"]
  ]],
  ["Piano and organ works", "key", "", [
    ["waltzes", "Five Waltzes", "", "1923–25", "", "waltz"],
    ["characterpieces", "Three Character Pieces", "", "1930"],
    ["variations30", "Twelve Variations on a Theme", "", "1930", "", "variations"],
    ["holiday", "Holiday Diary", "Op. 5", "1934", "", "programme"],
    ["lullabies2", "Two Lullabies for two pianos", "", "1936"],
    ["burlesca", "Introduction and Rondo alla burlesca, for two pianos", "Op. 23 No. 1", "1940"],
    ["sonatina", "Sonatina romantica", "", "1940"],
    ["mazurka", "Mazurka elegiaca, for two pianos", "Op. 23 No. 2", "1941", "", "mazurka lament"],
    ["vittoria", "Prelude and Fugue on a Theme of Vittoria, for organ", "", "1946", "", "fugue"],
    ["nightpiece", "Night-Piece (“Notturno”)", "", "1963", "", "nature"],
    ["variations65", "Variations for piano (unfinished)", "", "1965", "", "variations"]
  ]],
  ["Film, radio and theatre music", "orch", "", [
    ["nightmail", "Night Mail (film music)", "", "1936", "", "screen"],
    ["agamemnon", "The Agamemnon of Aeschylus (incidental music)", "", "1936"],
    ["stranger", "Love from a Stranger (film music)", "", "1937"],
    ["outofpicture", "Out of the Picture (incidental music)", "", "1937"],
    ["swordstone", "The Sword in the Stone (radio music)", "", "1939"],
    ["darktower", "The Dark Tower (radio music)", "", "1946"]
  ]]
]);
