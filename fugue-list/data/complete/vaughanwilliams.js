// Ralph Vaughan Williams: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Ralph_Vaughan_Williams
// Vaughan Williams gave his works no opus numbers, and the page gives no catalogue numbers, so every catalogue field is empty.
// Years are the page's composition years (first composition; later revisions are left out of the year field).
// The page is marked incomplete. The fetch read it verbatim up to the film scores; the entries from The England of Elizabeth
// onward (later film, radio and band music) come from a summary of the rest of the page and are less certain.
// Not on the page and added from general knowledge, because the page is incomplete: The Shepherds of the Delectable
// Mountains, Flourish for a Coronation, Valiant-for-truth, Prayer to the Father of Heaven, Silence and Music, A Vision of
// Aeroplanes, Let Us Now Praise Famous Men, Along the Field and The Lake in the Mountains.
// Folded to keep to the scope: the songs of Songs of Travel and The House of Life stay inside their sets (Whither Must I
// Wander and Silent Noon are named in the set titles); the many folk-song arrangements for voice and piano are one set entry;
// the hymn books (English Hymnal, Songs of Praise, Oxford Book of Carols) are set entries with Down Ampney and Sine Nomine
// listed singly; the Three Preludes on Welsh Hymn Tunes for organ are listed one by one. The 1920 band transcription of
// Rhosymedre is left out as an arrangement.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "tallis") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("vaughanwilliams", [
  ["Symphonies", "orch", "", [
    ["sea", "A Sea Symphony (Symphony No. 1)", "", "1903–09"],
    ["london", "A London Symphony (Symphony No. 2)", "", "1911–13"],
    ["sym3", "Symphony No. 3 (“A Pastoral Symphony”)", "", "1921", "", "nature"],
    ["sym4", "Symphony No. 4 in F minor", "", "1931–34"],
    ["sym5", "Symphony No. 5 in D major", "", "1938–43"],
    ["sym6", "Symphony No. 6 in E minor", "", "1944–47"],
    ["sym7", "Symphony No. 7 (“Sinfonia antartica”)", "", "1949–52", "", "nature programme"],
    ["sym8", "Symphony No. 8 in D minor", "", "1953–55"],
    ["sym9", "Symphony No. 9 in E minor", "", "1956–57"]
  ]],
  ["Orchestral works", "orch", "", [
    ["serenadeam", "Serenade in A minor", "", "1898"],
    ["heroicelegy", "Heroic Elegy and Triumphal Epilogue", "", "1900", "", "lament"],
    ["bucolic", "Bucolic Suite", "", "1901"],
    ["burleyheath", "Burley Heath, impression for orchestra", "", "1902–03", "", "nature"],
    ["solent", "The Solent, impression for orchestra", "", "1902–03", "", "nature"],
    ["fencountry", "In the Fen Country", "", "1904", "", "nature"],
    ["harnham", "Harnham Down, impression for orchestra", "", "1904–07", "", "nature"],
    ["norfolk1", "Norfolk Rhapsody No. 1", "", "1906", "", "folk"],
    ["norfolk2", "Norfolk Rhapsody No. 2", "", "1906", "", "folk"],
    ["tallis", "Fantasia on a Theme by Thomas Tallis", "", "1910"],
    ["greensleeves", "Fantasia on “Greensleeves”", "", "1934"],
    ["hymnpreludes", "Two Hymn-Tune Preludes (Eventide; Dominus regit me), for small orchestra", "", "1936", "", "sacred"],
    ["dives", "Five Variants of Dives and Lazarus", "", "1939"],
    ["partita", "Partita for Double String Orchestra", "", "1948"],
    ["grosso", "Concerto Grosso for three groups of strings", "", "1950"],
    ["oldcarol", "Prelude on an Old Carol Tune (from “The Mayor of Casterbridge”)", "", "1953"],
    ["flourishjohn", "Flourish for Glorious John", "", "1957"]
  ]],
  ["Concertos and concertante works", "conc", "", [
    ["pianofantasia", "Fantasia for Piano and Orchestra", "", "1896"],
    ["lark", "The Lark Ascending", "", "1914"],
    ["accademico", "Concerto Accademico for violin and string orchestra", "", "1924–25"],
    ["floscampi", "Flos Campi, for viola, wordless chorus and small orchestra", "", "1925"],
    ["pianoconc", "Piano Concerto in C major", "", "1926–31"],
    ["sussexfantasia", "Fantasia on Sussex Folk Tunes, for cello and orchestra (withdrawn)", "", "1929", "", "folk"],
    ["violasuite", "Suite for Viola and Small Orchestra", "", "1934"],
    ["cellosketches", "Cello Concerto (sketches, incomplete; slow movement completed by David Matthews as “Dark Pastoral”)", "", "1942–43"],
    ["oboeconc", "Oboe Concerto in A minor", "", "1944"],
    ["twopianos", "Concerto for Two Pianos and Orchestra (arrangement of the Piano Concerto, with Joseph Cooper)", "", "1946"],
    ["old104", "Fantasia (quasi variazione) on the Old 104th Psalm Tune, for piano, chorus and orchestra", "", "1949", "", "sacred variations"],
    ["harmonica", "Romance in D♭ major for harmonica and orchestra", "", "1951"],
    ["tubaconc", "Tuba Concerto in F minor", "", "1954"]
  ]],
  ["Operas", "opera", "opera", [
    ["hugh", "Hugh the Drover, or Love in the Stocks", "", "1910–14", "", "folk"],
    ["shepherds", "The Shepherds of the Delectable Mountains", "", "1921–22", "", "sacred"],
    ["sirjohn", "Sir John in Love", "", "1924–28", "", "folk"],
    ["riders", "Riders to the Sea", "", "1925–32"],
    ["poisonedkiss", "The Poisoned Kiss, or The Empress and the Necromancer", "", "1927–29"],
    ["pilgrim", "The Pilgrim's Progress", "", "1909–51", "", "sacred"],
    ["thomasrhymer", "Thomas the Rhymer (unfinished)", "", ""]
  ]],
  ["Choral works with orchestra", "chor", "", [
    ["proserpine", "The Garden of Proserpine", "", "1899"],
    ["cambridgemass", "A Cambridge Mass", "", "1899", "", "sacred"],
    ["willowwood", "Willow-Wood", "", "1903"],
    ["unknownregion", "Toward the Unknown Region", "", "1906"],
    ["mystical", "Five Mystical Songs", "", "1911", "", "sacred"],
    ["xmascarols", "Fantasia on Christmas Carols", "", "1912", "", "sacred folk"],
    ["oclap", "O clap your hands (Psalm 47)", "", "1920", "", "sacred"],
    ["refuge", "Lord, thou hast been our refuge (Psalm 90)", "", "1921", "", "sacred"],
    ["sanctacivitas", "Sancta Civitas (“The Holy City”), oratorio", "", "1923–25", "", "sacred"],
    ["tedeumg", "Te Deum in G major", "", "1928", "", "sacred"],
    ["benedicite", "Benedicite", "", "1929", "", "sacred"],
    ["choralhymns", "Three Choral Hymns", "", "1929", "", "sacred"],
    ["windsor", "In Windsor Forest (cantata from “Sir John in Love”)", "", "1931", "", "opera folk"],
    ["magnificat", "Magnificat", "", "1932", "", "sacred"],
    ["tudor", "Five Tudor Portraits", "", "1936"],
    ["dona", "Dona nobis pacem", "", "1936", "", "lament"],
    ["festivaltedeum", "Festival Te Deum", "", "1937", "", "sacred"],
    ["flourishcoronation", "Flourish for a Coronation", "", "1937"],
    ["serenade", "Serenade to Music", "", "1938"],
    ["thanksgiving", "A Song of Thanksgiving", "", "1944"],
    ["oxfordelegy", "An Oxford Elegy", "", "1949", "", "lament"],
    ["fourseasons", "Folk Songs of the Four Seasons", "", "1949", "", "folk nature"],
    ["cotswold", "A Cotswold Romance (cantata from “Hugh the Drover”)", "", "1950", "", "opera folk"],
    ["sonsoflight", "The Sons of Light", "", "1950"],
    ["hodie", "Hodie, Christmas cantata", "", "1954", "", "sacred"],
    ["sunmoon", "Sun, Moon and Stars (from “The Sons of Light”)", "", "1955"],
    ["epithalamion", "Epithalamion, cantata (revision of “The Bridal Day”)", "", "1957"],
    ["pilgrimsjourney", "Pilgrim's Journey (cantata from “The Pilgrim's Progress”)", "", "1962", "", "opera sacred"]
  ]],
  ["Ballets and masques", "orch", "ballet", [
    ["oldkingcole", "Old King Cole", "", "1923"],
    ["christmasnight", "On Christmas Night, masque after Dickens's “A Christmas Carol”", "", "1926"],
    ["job", "Job: A Masque for Dancing", "", "1930", "", "sacred"],
    ["runningset", "The Running Set", "", "1933", "", "folk dance"],
    ["bridalday", "The Bridal Day, masque after Spenser's “Epithalamion”", "", "1938–39"]
  ]],
  ["Incidental music", "orch", "", [
    ["wasps", "The Wasps (incidental music for Aristophanes)", "", "1909"],
    ["bacchae", "The Bacchae (incidental music for Euripides)", "", "1911"],
    ["aristophanic", "The Wasps: Aristophanic Suite", "", "1912"],
    ["tintagiles", "The Death of Tintagiles (incidental music for Maeterlinck)", "", "1913"],
    ["shakespeare", "Incidental music for Shakespeare plays (The Merry Wives of Windsor, Richard II, Henry IV Part 2, Richard III, Henry V)", "", "1913"],
    ["firstnowell", "The First Nowell, nativity play (completed by Roy Douglas)", "", "1958", "chor", "sacred folk"]
  ]],
  ["Choral works", "chor", "", [
    ["elizabethan", "Three Elizabethan Songs", "", "1896"],
    ["comeaway", "Come away, Death", "", "1899"],
    ["rest", "Rest", "", "1902"],
    ["truthsent", "The truth sent from above (carol arrangement)", "", "1909", "", "sacred folk"],
    ["fivefolk", "Five English Folk Songs", "", "1913", "", "folk"],
    ["cathe", "Ca' the yowes", "", "1922", "", "folk"],
    ["mass", "Mass in G minor", "", "1922"],
    ["ohowamiable", "O How Amiable", "", "1934", "", "sacred"],
    ["valiant", "Valiant-for-truth", "", "1940", "", "sacred"],
    ["wartime", "Six Choral Songs to be Sung in Time of War", "", "1940"],
    ["ninecarols", "Nine Carols for Male Voices", "", "", "", "sacred folk"],
    ["whirlwind", "The Voice out of the Whirlwind (motet from “Job”)", "", "", "", "sacred"],
    ["prayerfather", "Prayer to the Father of Heaven", "", "1948", "", "sacred"],
    ["shakespearesongs", "Three Shakespeare Songs", "", "1951"],
    ["chorflourish", "A Choral Flourish", "", "c. 1952"],
    ["otaste", "O taste and see", "", "1953", "", "sacred"],
    ["oldhundredth", "The Old Hundredth Psalm Tune (“All people that on earth do dwell”), arrangement", "", "1953", "", "sacred"],
    ["silencemusic", "Silence and Music", "", "1953"],
    ["visionaeroplanes", "A Vision of Aeroplanes", "", "1956", "", "sacred"]
  ]],
  ["Songs and song cycles", "song", "", [
    ["lindenlea", "Linden Lea", "", "1901"],
    ["songsoftravel", "Songs of Travel (including “The Vagabond” and “Whither Must I Wander”)", "", "1901–04"],
    ["houseoflife", "The House of Life (six Rossetti sonnets, including “Silent Noon”)", "", "1904"],
    ["orpheus", "Orpheus with his Lute", "", "1904"],
    ["duets", "Two Vocal Duets (Whitman), for soprano, baritone, violin and piano", "", "1904"],
    ["dreamland", "Dreamland", "", "1906"],
    ["skyabove", "The Sky above the Roof", "", "1908"],
    ["nocturnewhitman", "Nocturne (Whitman), for baritone and orchestra", "", "1908"],
    ["wenlock", "On Wenlock Edge", "", "1909"],
    ["fourhymns", "Four Hymns, for tenor with viola obbligato", "", "1914", "", "sacred"],
    ["merciless", "Merciless Beauty", "", "1921"],
    ["shove", "Four Poems by Fredegond Shove", "", "1922–25"],
    ["praisefamous", "Let Us Now Praise Famous Men", "", "1923", "", "sacred"],
    ["osullivan", "Two Poems by Seumas O'Sullivan", "", "1925"],
    ["shakespeare3", "Three Songs from Shakespeare", "", "1925"],
    ["whitman3", "Three Poems by Walt Whitman", "", "1925"],
    ["alongfield", "Along the Field, Housman songs for voice and violin", "", ""],
    ["lastsongs", "Four Last Songs", "", "1954–58"],
    ["blake", "Ten Blake Songs, for voice and oboe", "", "1957"],
    ["vocalises", "Three Vocalises, for soprano and clarinet", "", "1958"],
    ["folkarr", "Folk-song arrangements for voice and piano", "", "", "", "folk"]
  ]],
  ["String quartets", "cham", "", [
    ["sqcminor", "String Quartet in C minor", "", "1898"],
    ["sq1", "String Quartet No. 1 in G minor", "", "1908"],
    ["sq2", "String Quartet No. 2 in A minor (“For Jean, on her birthday”)", "", "1942–44"]
  ]],
  ["Chamber music", "cham", "", [
    ["quintetd", "Quintet in D major for clarinet, horn, violin, cello and piano", "", "1898"],
    ["pianoquintet", "Piano Quintet in C minor", "", "1903"],
    ["scherzoquintet", "Scherzo for string quintet", "", "1904"],
    ["nocturnescherzo", "Nocturne and Scherzo for string quintet", "", "1906"],
    ["phantasy", "Phantasy Quintet", "", "1912"],
    ["balletsuite", "Suite de ballet, for flute and piano", "", "1913–24"],
    ["romancepastorale", "Romance and Pastorale, for violin and piano", "", "1914"],
    ["romanceviola", "Romance for viola and piano", "", ""],
    ["folkstudies", "Six Studies in English Folk Song", "", "1926", "", "folk"],
    ["doubletrio", "Double Trio, for string sextet (withdrawn)", "", "1938"],
    ["pipes", "Suite for Pipes", "", "1939"],
    ["household", "Household Music: Three Preludes on Welsh Hymn Tunes", "", "1941", "", "sacred"],
    ["violinsonata", "Violin Sonata in A minor", "", "1952"]
  ]],
  ["Piano and organ works", "key", "", [
    ["pezzo", "Pezzo ostinato", "", "1905"],
    ["bryncalfaria", "Prelude on the Welsh Hymn Tune “Bryn Calfaria”, for organ", "", "1920", "", "sacred"],
    ["rhosymedre", "Prelude on the Welsh Hymn Tune “Rhosymedre”, for organ", "", "1920", "", "sacred"],
    ["hyfrydol", "Prelude on the Welsh Hymn Tune “Hyfrydol”, for organ", "", "1920", "", "sacred"],
    ["sixshort", "Suite of Six Short Pieces", "", "1921"],
    ["prelfugue", "Prelude and Fugue in C minor, for organ", "", "1921", "", "fugue"],
    ["song13", "Hymn-Tune Prelude on “Song 13” by Orlando Gibbons", "", "1930", "", "sacred"],
    ["teaching", "Six Teaching Pieces", "", "1934"],
    ["weddingtune", "A Wedding Tune for Ann, for organ", "", "1943"],
    ["winterpiece", "A Winter Piece", "", "1943"],
    ["introfugue", "Introduction and Fugue, for two pianos", "", "1947", "", "fugue"],
    ["lakemountains", "The Lake in the Mountains (from “49th Parallel”)", "", ""],
    ["organpreludes", "Two Organ Preludes on Welsh folk songs", "", "1956", "", "folk"]
  ]],
  ["Hymn tunes and carol books", "chor", "sacred", [
    ["englishhymnal", "The English Hymnal (as musical editor)", "", "1906"],
    ["downampney", "Down Ampney (hymn tune for “Come down, O Love divine”)", "", "1906"],
    ["sinenomine", "Sine Nomine (hymn tune for “For all the saints”)", "", "1906"],
    ["songsofpraise", "Songs of Praise (co-edited with Martin Shaw; tunes including Magda, Oakley, Cumnor, Guildford and King's Weston)", "", "1925"],
    ["oxfordcarols", "The Oxford Book of Carols (co-editor; tunes including The Golden Carol and Wither's Rocking Hymn)", "", "1928", "", "folk"]
  ]],
  ["Film scores", "orch", "", [
    ["parallel49", "49th Parallel", "", "1940"],
    ["coastal", "Coastal Command", "", "1942"],
    ["peoplesland", "The People's Land", "", "1943"],
    ["flemishfarm", "The Flemish Farm", "", "1943"],
    ["flemishsuite", "The Story of a Flemish Farm, suite from the film score", "", "1945"],
    ["stricken", "Stricken Peninsula", "", "1945"],
    ["joanna", "The Loves of Joanna Godden", "", "1946"],
    ["scott", "Scott of the Antarctic", "", "1948"],
    ["dimisland", "The Dim Little Island", "", "1949"],
    ["bittersprings", "Bitter Springs (with Ernest Irving)", "", "1950"],
    ["elizabeth", "The England of Elizabeth (documentary; concert suites “Three Portraits” and “Two Shakespeare Sketches”)", "", "1955"]
  ]],
  ["Radio music", "orch", "", [
    ["pilgrimradio", "The Pilgrim's Progress (BBC radio adaptation)", "", "1942", "", "sacred"],
    ["richard2", "Richard II (radio music)", "", "1944"],
    ["casterbridge", "The Mayor of Casterbridge (radio music)", "", "1951"]
  ]],
  ["Band works", "orch", "", [
    ["folksong", "English Folk Song Suite", "", "1923"],
    ["seasongs", "Sea Songs, quick march", "", "1923", "", "folk"],
    ["toccatamarziale", "Toccata marziale, for military band", "", "1924"],
    ["henryv", "Overture “Henry V”, for brass band", "", "1933–34"],
    ["flourishwind", "Flourish for Wind Band", "", "1939"],
    ["welshhymns", "Prelude on Three Welsh Hymn Tunes, for brass band", "", "1955", "", "sacred"],
    ["bandvariations", "Variations for Brass Band", "", "1957", "", "variations"]
  ]]
]);
