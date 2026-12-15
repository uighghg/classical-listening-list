// Leonard Bernstein: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Leonard_Bernstein
// The page gives no catalogue numbers, so every catalogue field is blank. Years are the main-body years of the page;
// where it gives none (the Fancy Free suite, Salome, Haiku Souvenirs, The Caucasian Chalk Circle) the year is blank.
// One entry per work. The song cycles (I Hate Music, La Bonne Cuisine, the Rilke songs, Haiku Souvenirs, Songfest,
// Arias and Barcarolles), Scenes from the City of Sin, Four Sabras, Moby Diptych and Thirteen Anniversaries stay single
// entries; the Seven, Four and Five Anniversaries are listed piece by piece (the page names only the sets; the
// dedications are added as certain). The two Dybbuk suites have one entry each.
// The page's orchestral row "Opening Prayer (1986, rev. 1988 and 1989), originally Jubilee Games" is entered as the
// Concerto for Orchestra (“Jubilee Games”); the 1986 Opening Prayer for baritone and orchestra is under Songs.
// The Lark music is choral (French and Latin choruses), so it has the chor form under Incidental music; The Firstborn
// (voice and percussion) and the Caucasian Chalk Circle songs have the song form.
// Folded or left out: Babel (an undated, aborted opera) and Tucker (an aborted musical concept) are left out; the
// References section's repeats of these works are not listed again.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "wss") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("bernstein", [
  ["Symphonies", "orch", "", [
    ["jeremiah", "Symphony No. 1 (“Jeremiah”)", "", "1942", "", "sacred"],
    ["anxiety", "Symphony No. 2 (“The Age of Anxiety”)", "", "1949, rev. 1965"],
    ["kaddish", "Symphony No. 3 (“Kaddish”)", "", "1963, rev. 1977", "", "sacred lament"]
  ]],
  ["Musicals", "opera", "", [
    ["onthetown", "On the Town", "", "1944"],
    ["peterpan", "Peter Pan", "", "1950"],
    ["wonderfultown", "Wonderful Town", "", "1953"],
    ["wss", "West Side Story", "", "1957"],
    ["comdengreen", "A Party with Betty Comden and Adolph Green (revue, collaboration)", "", "1958"],
    ["urga", "The Race to Urga (unfinished)", "", "1969"],
    ["bybernstein", "“By Bernstein” (revue)", "", "1975"],
    ["pennsylvania", "1600 Pennsylvania Avenue", "", "1976"],
    ["madwoman", "The Madwoman of Central Park West (contributed music)", "", "1979"]
  ]],
  ["Operas", "opera", "opera", [
    ["tahiti", "Trouble in Tahiti", "", "1951"],
    ["candideop", "Candide (operetta)", "", "1956, rev. 1973, 1989"],
    ["quietplace", "A Quiet Place", "", "1983"]
  ]],
  ["Masses", "chor", "sacred", [
    ["mass", "Mass: A Theatre Piece for Singers, Players, and Dancers", "", "1971", "opera"],
    ["missabrevis", "Missa Brevis", "", "1988"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["fancyfree", "Fancy Free", "", "1944"],
    ["facsimile", "Facsimile (choreographic essay for orchestra)", "", "1946"],
    ["dybbuk", "Dybbuk", "", "1974"]
  ]],
  ["Orchestral works", "orch", "", [
    ["fancyfreesuite", "Fancy Free: Suite", "", "", "", "ballet"],
    ["townepisodes", "On the Town: Three Dance Episodes", "", "1946", "", "ballet"],
    ["waterfrontsuite", "On the Waterfront: Symphonic Suite", "", "1955"],
    ["candide", "Candide: Overture", "", "1956"],
    ["dances", "Symphonic Dances from West Side Story", "", "1960"],
    ["jfkfanfare", "Fanfare for the Inauguration of John F. Kennedy", "", "1961"],
    ["fanfare2", "Fanfare II (for the 25th anniversary of the High School of Music and Art)", "", "1961"],
    ["meditationsorch", "Three Meditations from Mass (orchestral version)", "", "1972", "", "sacred"],
    ["dybbuk1", "Dybbuk: Suite No. 1", "", "1974", "", "ballet"],
    ["dybbuk2", "Dybbuk: Suite No. 2", "", "1974", "", "ballet"],
    ["slava", "Slava! A Political Overture", "", "1977"],
    ["cbsmusic", "CBS Music", "", "1977"],
    ["divertimento", "Divertimento for Orchestra", "", "1980"],
    ["musicaltoast", "A Musical Toast", "", "1980"],
    ["jubilee", "Concerto for Orchestra (“Jubilee Games”)", "", "1986, rev. 1988, 1989"]
  ]],
  ["Concertante works", "conc", "", [
    ["serenade", "Serenade after Plato's Symposium", "", "1954"],
    ["riffs", "Prelude, Fugue and Riffs", "", "1949"],
    ["meditationscello", "Three Meditations from Mass, for cello and orchestra", "", "1977", "", "sacred"],
    ["halil", "Halil, nocturne for flute and orchestra", "", "1981", "", "lament"]
  ]],
  ["Choral works", "chor", "", [
    ["chichester", "Chichester Psalms", "", "1965"],
    ["hashkivenu", "Hashkivenu", "", "1945", "", "sacred"],
    ["simchuna", "Simchu Na (arrangement of a traditional Hebrew song)", "", "1947", "", "folk"],
    ["reena", "Reena (arrangement of a traditional Hebrew song)", "", "1947", "", "folk"],
    ["yigdal", "Yigdal", "", "1950", "", "sacred"],
    ["harvardchoruses", "Harvard Choruses", "", "1957"],
    ["warmup", "Warm-Up (round)", "", "1970", "", "fugue"],
    ["nortonlecture", "A Little Norton Lecture", "", "1973"],
    ["whitehouse", "White House Cantata", "", "1976"],
    ["olympichymn", "Olympic Hymn", "", "1981"]
  ]],
  ["Film scores", "orch", "", [
    ["waterfront", "On the Waterfront (film score)", "", "1954", "", "screen"]
  ]],
  ["Songs", "song", "", [
    ["psalm148", "Psalm 148", "", "1935", "", "sacred"],
    ["ihatemusic", "I Hate Music: A Cycle of Five Kid Songs", "", "1943"],
    ["bigstuff", "Big Stuff", "", "1944"],
    ["afterthought", "Afterthought", "", "1945"],
    ["bonnecuisine", "La Bonne Cuisine: Four Recipes for Voice and Piano", "", "1947"],
    ["rilkesongs", "Two Love Songs on Poems by Rainer Maria Rilke", "", "1949"],
    ["silhouette", "Silhouette (Galilee)", "", "1951"],
    ["waterfrontsong", "On the Waterfront (song)", "", "1954"],
    ["gethep", "Get Hep!", "", "1955"],
    ["sopretty", "So Pretty", "", "1968"],
    ["haiku", "Haiku Souvenirs", "", ""],
    ["vayomer", "Vayomer Elohim", "", "1974", "", "sacred"],
    ["songfest", "Songfest: A Cycle of American Poems for Six Singers and Orchestra", "", "1977"],
    ["newfriends", "My New Friends", "", "1979"],
    ["piccola", "Piccola Serenata", "", "1979"],
    ["openingprayer", "Opening Prayer, for baritone and orchestra", "", "1986"],
    ["ariasbarcarolles", "Arias and Barcarolles", "", "1988"],
    ["twelvetone", "My Twelve Tone Melody", "", "1988"]
  ]],
  ["Chamber music", "cham", "", [
    ["stringquartet", "Music for String Quartet", "", "1936"],
    ["pianotrio", "Piano Trio", "", "1937"],
    ["violinsonata", "Violin Sonata", "", "1940"],
    ["fourstudies", "Four Studies for Two Clarinets, Two Bassoons and Piano", "", "c. 1940"],
    ["clarinetsonata", "Clarinet Sonata", "", "1942"],
    ["bima", "Fanfare for Bima, for brass quartet", "", "1948"],
    ["mippy1", "Elegy for Mippy I, for horn and piano", "", "1948"],
    ["mippy2", "Elegy for Mippy II, for trombone", "", "1948", "inst"],
    ["mippy3", "Waltz for Mippy III, for tuba and piano", "", "1948", "", "waltz"],
    ["lifey", "Rondo for Lifey, for trumpet and piano", "", "1948"],
    ["shivaree", "Shivaree: A Fanfare", "", "1969"],
    ["canonaaron", "Canon for Aaron, for violin and piano", "", "1970", "", "fugue"],
    ["dancesuite", "Dance Suite, for brass quintet", "", "1989", "", "dance"],
    ["octatonic", "Variations on an Octatonic Scale, for recorder and cello", "", "1989", "", "variations"]
  ]],
  ["Piano music", "key", "", [
    ["pianosonata", "Piano Sonata", "", "1938"],
    ["twopianos", "Music for Two Pianos", "", "1937"],
    ["dance1", "Music for the Dance No. I (Non troppo presto)", "", "1938"],
    ["dance2", "Music for the Dance No. II", "", "1938"],
    ["citysin", "Scenes from the City of Sin, for piano four hands", "", "1939"],
    ["salonmexico", "El Salón México (arrangement of Copland)", "", "1941"],
    ["ann7n1", "For Aaron Copland (Seven Anniversaries No. 1)", "", "1943"],
    ["ann7n2", "For My Sister, Shirley (Seven Anniversaries No. 2)", "", "1943"],
    ["ann7n3", "In Memoriam: Alfred Eisner (Seven Anniversaries No. 3)", "", "1943", "", "lament"],
    ["ann7n4", "For Paul Bowles (Seven Anniversaries No. 4)", "", "1943"],
    ["ann7n5", "In Memoriam: Nathalie Koussevitzky (Seven Anniversaries No. 5)", "", "1943", "", "lament"],
    ["ann7n6", "For Sergei Koussevitzky (Seven Anniversaries No. 6)", "", "1943"],
    ["ann7n7", "For William Schuman (Seven Anniversaries No. 7)", "", "1943"],
    ["ann4n1", "For Felicia Montealegre (Four Anniversaries No. 1)", "", "1948"],
    ["ann4n2", "For Johnny Mehegan (Four Anniversaries No. 2)", "", "1948"],
    ["ann4n3", "For David Diamond (Four Anniversaries No. 3)", "", "1948"],
    ["ann4n4", "For Helen Coates (Four Anniversaries No. 4)", "", "1948"],
    ["sabras", "Four Sabras", "", "1950"],
    ["ann5n1", "For Elizabeth Rudolf (Five Anniversaries No. 1)", "", "1951"],
    ["ann5n2", "For Lukas Foss (Five Anniversaries No. 2)", "", "1951"],
    ["ann5n3", "For Elizabeth B. Ehrman (Five Anniversaries No. 3)", "", "1951"],
    ["ann5n4", "For Sandy Gellhorn (Five Anniversaries No. 4)", "", "1951"],
    ["ann5n5", "For Susanna Kyle (Five Anniversaries No. 5)", "", "1951"],
    ["bridalsuite", "Bridal Suite", "", "1960"],
    ["moby", "Moby Diptych", "", "1981"],
    ["touches", "Touches (Chorale, Eight Variations and Coda)", "", "1981", "", "variations"],
    ["thirteenann", "Thirteen Anniversaries", "", "1988"]
  ]],
  ["Incidental music", "orch", "", [
    ["birds", "The Birds (Aristophanes)", "", "1938"],
    ["peace", "The Peace (Aristophanes)", "", "1940"],
    ["lark", "The Lark (Anouilh, adapted by Lillian Hellman)", "", "1955", "chor"],
    ["salome", "Salome, for chamber orchestra and solo voices", "", ""],
    ["firstborn", "The Firstborn (Christopher Fry), for voice and percussion", "", "1958", "song"],
    ["chalkcircle", "The Caucasian Chalk Circle (songs after Brecht)", "", "", "song"]
  ]],
  ["Unfinished works", "opera", "", [
    ["skinofourteeth", "The Skin of Our Teeth (unfinished; material used in Chichester Psalms)", "", "1964"],
    ["alarums", "Alarums and Flourishes (unfinished; material used in A Quiet Place)", "", "1980"]
  ]]
]);
