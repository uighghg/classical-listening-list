// Igor Stravinsky: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Igor_Stravinsky
// Catalogue numbers are Kirchmeyer K numbers as the page writes them (K001–K107); "KN" numbers were added after
// Kirchmeyer's first edition. Opus numbers are given where the page has them. Years are the single year in the page's
// Year column (usually the year of completion), except where the page gives a range.
// The page fetch was truncated: Suite No. 1, the Pulcinella Suite, Suite italienne, Monumentum, the Eight Instrumental
// Miniatures and the Canon on a Russian Popular Tune come from the unverified part of the page and carry no K number.
// One entry per work; the four piano Études Op. 7 are listed separately.
// Folded or left out to keep to original works: Stravinsky's own later versions and reductions (orchestral Verlaine
// songs 1951, band and piano versions of Circus Polka and Scherzo à la russe, the 1947 Petrushka revision and the 1956
// "cartoon suite" row, piano-duet reductions of Petrushka and The Rite of Spring, Concertino for 12 instruments,
// Four Songs 1953–54, violin-and-piano transcriptions), arrangements of other composers' music (Chopin, Grieg,
// Mussorgsky, Tchaikovsky, Bach, Gesualdo's Tres sacrae cantiones, Sibelius, Wolf, The Star-Spangled Banner),
// pianola transcriptions, and lost or fragmentary pieces (Le nuage, Chorale and Fragment 1920, Two Sketches for a Sonata).
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "rite") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("stravinsky", [
  ["Ballets", "orch", "ballet", [
    ["firebird", "The Firebird (“L'oiseau de feu”)", "Op. 8 (K010)", "1910"],
    ["petrushka", "Petrushka", "K012", "1911"],
    ["rite", "The Rite of Spring", "K015", "1913"],
    ["noces", "Les noces", "K040", "1914–1917"],
    ["pulcinella", "Pulcinella", "K034", "1920"],
    ["apollon", "Apollon musagète", "K048", "1928"],
    ["baiser", "Le baiser de la fée (“The Fairy's Kiss”)", "K049", "1928"],
    ["jeudecartes", "Jeu de cartes (“The Card Game”)", "K059", "1936"],
    ["danses", "Danses concertantes", "K063", "1942"],
    ["scenes", "Scènes de ballet", "K069", "1944"],
    ["orpheus", "Orpheus", "K076", "1947"],
    ["agon", "Agon", "K088", "1957"]
  ]],
  ["Symphonies", "orch", "", [
    ["symeb", "Symphony in E♭", "Op. 1 (K003)", "1905"],
    ["symwinds", "Symphonies of Wind Instruments", "K036", "1920", "", "lament"],
    ["symc", "Symphony in C", "K061", "1940"],
    ["three", "Symphony in Three Movements", "K073", "1945"]
  ]],
  ["Orchestral works", "orch", "", [
    ["scherzofant", "Scherzo fantastique", "Op. 3 (K005)", "1908"],
    ["fireworks", "Feu d'artifice (“Fireworks”)", "Op. 4 (K007)", "1908", "", "programme"],
    ["funeralsong", "Funeral Song (“Chant funèbre”)", "Op. 5 (K008)", "1908", "", "lament"],
    ["firebird1", "The Firebird: Suite No. 1", "K010", "1911", "", "ballet folk"],
    ["firebird2", "The Firebird: Suite No. 2", "K010", "1919", "", "ballet folk"],
    ["firebird3", "The Firebird: Suite No. 3", "K010", "1945", "", "ballet folk"],
    ["nightingalesong", "Song of the Nightingale (“Le chant du rossignol”)", "K026", "1917", "", "opera ballet nature"],
    ["suite2", "Suite No. 2 for small orchestra", "K038", "1921"],
    ["suite1", "Suite No. 1 for small orchestra", "", "1925"],
    ["pulcinellasuite", "Pulcinella Suite", "", "", "", "ballet"],
    ["etudesorch", "Four Études for orchestra", "K051", "1928"],
    ["divertimento", "Divertimento from “Le baiser de la fée”", "K049", "1934", "", "ballet"],
    ["dumbarton", "Concerto in E♭ (“Dumbarton Oaks”)", "K060", "1938"],
    ["preludium", "Preludium for jazz ensemble", "K082", "1937"],
    ["circuspolka", "Circus Polka", "K064", "1942", "", "polka"],
    ["norwegian", "Four Norwegian Moods", "K065", "1942", "", "folk"],
    ["ode", "Ode", "K066", "1943", "", "lament"],
    ["scherzorusse", "Scherzo à la russe", "K070", "1944", "", "folk"],
    ["concertod", "Concerto in D for string orchestra (“Basle”)", "K075", "1946"],
    ["greeting", "Greeting Prelude", "K085", "1955"],
    ["monumentum", "Monumentum pro Gesualdo di Venosa ad CD annum", "", "1960"],
    ["miniatures", "Eight Instrumental Miniatures", "", ""],
    ["variations", "Variations (“Aldous Huxley in memoriam”)", "K103", "1964", "", "variations lament"],
    ["canonrussian", "Canon on a Russian Popular Tune", "", "1965", "", "fugue folk"]
  ]],
  ["Operas and stage works", "opera", "opera", [
    ["rossignol", "The Nightingale (“Le rossignol”)", "K018", "1914", "", "nature"],
    ["renard", "Renard (“Reynard”)", "K023", "1916", "", "-opera ballet folk"],
    ["histoire", "L'histoire du soldat (“The Soldier's Tale”)", "K029", "1918"],
    ["mavra", "Mavra", "K039", "1922"],
    ["oedipus", "Oedipus rex", "K047", "1927"],
    ["persephone", "Perséphone", "K056", "1933", "", "-opera ballet"],
    ["rake", "The Rake's Progress", "K078", "1951"],
    ["flood", "The Flood", "K098", "1963", "", "sacred"]
  ]],
  ["Choral works", "chor", "", [
    ["psalms", "Symphony of Psalms", "K052", "1930"],
    ["mass", "Mass", "K077", "1948", "", "sacred"],
    ["canticum", "Canticum sacrum", "K086", "1955", "", "sacred"],
    ["threni", "Threni", "K089", "1958", "", "sacred lament"],
    ["sermon", "A Sermon, a Narrative and a Prayer", "K095", "1961", "", "sacred"],
    ["canticles", "Requiem Canticles", "K106", "1966"],
    ["rimskycantata", "Cantata for Rimsky-Korsakov's Sixtieth Birthday", "KN04", "1904"],
    ["zvezdoliki", "The Star-Faced One (“Le roi des étoiles”)", "K014", "1912"],
    ["peasant", "Four Russian Peasant Songs", "K028", "1917", "", "folk"],
    ["paternoster", "Pater noster", "K046", "1926", "", "sacred"],
    ["credo", "Credo", "K055", "1932", "", "sacred"],
    ["avemaria", "Ave Maria", "K057", "1934", "", "sacred"],
    ["babel", "Babel", "K068", "1944", "", "sacred"],
    ["cantata", "Cantata", "K079", "1952"],
    ["anthem", "Anthem (“The dove descending breaks the air”)", "K096", "1962", "", "sacred"],
    ["introitus", "Introitus (“T. S. Eliot in memoriam”)", "K104", "1965", "", "sacred lament"]
  ]],
  ["Concertos", "conc", "", [
    ["pianowinds", "Concerto for Piano and Wind Instruments", "K042", "1924"],
    ["capriccio", "Capriccio for piano and orchestra", "K050", "1929"],
    ["vc", "Violin Concerto in D", "K053", "1931"],
    ["ebony", "Ebony Concerto", "K074", "1945"],
    ["movements", "Movements for piano and orchestra", "K091", "1959"]
  ]],
  ["Chamber music", "cham", "", [
    ["sqpieces", "Three Pieces for string quartet", "K019", "1914"],
    ["canonkn17", "Canon", "KN17", "1917", "", "fugue"],
    ["ragtime", "Ragtime for 11 instruments", "K030", "1918", "", "ragtime"],
    ["liedohne", "Lied ohne Name, for two bassoons", "KN19", "1918"],
    ["soldatsuite", "Suite from L'histoire du soldat, for violin, clarinet and piano", "K029", "1919", "", "programme"],
    ["clarinet", "Three Pieces for solo clarinet", "K033", "1919", "inst"],
    ["concertino", "Concertino for string quartet", "K035", "1920"],
    ["octet", "Octet for wind instruments", "K041", "1923"],
    ["duo", "Duo concertant for violin and piano", "K054", "1932"],
    ["italienne", "Suite italienne", "", "", "", "ballet"],
    ["elegyviola", "Elegy for solo viola", "K072", "1944", "inst", "lament"],
    ["littlecanon", "Little Canon", "K071", "1947", "", "fugue"],
    ["septet", "Septet", "K080", "1953"],
    ["epitaphium", "Epitaphium", "K090", "1959", "", "lament"],
    ["doublecanon", "Double Canon (“Raoul Dufy in memoriam”)", "K092", "1959", "", "fugue lament"],
    ["fanfare", "Fanfare for a New Theatre", "K102", "1964"]
  ]],
  ["Piano music", "key", "", [
    ["tarantella", "Tarantella", "KN01", "1898", "", "tarantella"],
    ["scherzo", "Scherzo", "KN02", "c. 1902"],
    ["sonatafsm", "Piano Sonata in F♯ minor", "K001", "1904"],
    ["op7n1", "Étude in C minor", "Op. 7 No. 1", "1908", "", "virtuoso"],
    ["op7n2", "Étude in D major", "Op. 7 No. 2", "1908", "", "virtuoso"],
    ["op7n3", "Étude in E minor", "Op. 7 No. 3", "1908", "", "virtuoso"],
    ["op7n4", "Étude in F♯ major", "Op. 7 No. 4", "1908", "", "virtuoso"],
    ["valsefleurs", "Valse des fleurs", "KN12", "1914", "", "waltz"],
    ["easy3", "Three Easy Pieces for piano duet", "K021", "1915"],
    ["marcheboche", "Souvenir d'une marche boche", "KN14", "1915"],
    ["valseenfants", "A Waltz for Children (“Valse pour les enfants”)", "KN16", "1917", "", "waltz"],
    ["easy5", "Five Easy Pieces for piano duet", "K025", "1917"],
    ["pianola", "Étude for pianola", "K027", "1917"],
    ["rag", "Piano-Rag-Music", "K032", "1919", "", "ragtime"],
    ["petrushkapiano", "Three Movements from Petrushka", "K012", "1921"],
    ["cinqdoigts", "Les cinq doigts", "K037", "1921"],
    ["sonata", "Piano Sonata", "K043", "1924"],
    ["serenade", "Serenade in A", "K044", "1925"],
    ["concerto2pianos", "Concerto for two solo pianos", "K058", "1935"],
    ["tango", "Tango", "K062", "1940", "", "tango"],
    ["sonata2pianos", "Sonata for two pianos", "K067", "1944"]
  ]],
  ["Songs", "song", "", [
    ["tucha", "The Storm Cloud (“Tucha”)", "KN03", "1902"],
    ["mushrooms", "The Mushrooms Going to War", "KN05", "1904"],
    ["faun", "Faun and Shepherdess", "Op. 2 (K002)", "1906"],
    ["tarantula", "The Driver and the Tarantula", "KN06", "1906"],
    ["pastorale", "Pastorale", "K006", "1907"],
    ["twomelodies", "Two Melodies", "Op. 6 (K004)", "1908"],
    ["verlaine", "Two Poems of Paul Verlaine", "Op. 9 (K011)", "1910"],
    ["balmont", "Two Poems of Balmont", "K013", "1911"],
    ["japanese", "Three Japanese Lyrics", "K016", "1913", "", "nature"],
    ["childhood", "Three Little Songs (“Recollections of My Childhood”)", "K017", "1913", "", "folk"],
    ["pribaoutki", "Pribaoutki", "K020", "1914", "", "folk"],
    ["berceuses", "Berceuses du chat (“Cat's Cradle Songs”)", "K022", "1916", "", "folk"],
    ["tales", "Three Tales for Children", "K024", "1917", "", "folk"],
    ["berceuse", "Berceuse", "K097", "1917"],
    ["chantsrusses", "Quatre chants russes (“Four Russian Songs”)", "K031", "1919", "", "folk"],
    ["ramusianum", "Petit ramusianum harmonique", "KN24", "1937"],
    ["shakespeare", "Three Songs from William Shakespeare", "K081", "1953"],
    ["dylan", "In memoriam Dylan Thomas", "K084", "1954", "", "lament"],
    ["abraham", "Abraham and Isaac", "K101", "1963", "", "sacred"],
    ["jfk", "Elegy for J.F.K.", "K100", "1964", "", "lament"],
    ["owl", "The Owl and the Pussy Cat", "K107", "1966"]
  ]]
]);
