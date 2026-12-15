// Aaron Copland: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Aaron_Copland
// The page is ordered by period and gives no catalogue numbers, so every catalogue field is blank. Years are the
// page's own; where it writes "1944/82" (sketched, then finished) the slash form is kept.
// One entry per work. The song sets (Twelve Poems of Emily Dickinson, Old American Songs, Eight Poems) and the
// instrumental pairs and sets (Four Piano Blues, the Two Pieces) stay single entries, because the page does not name
// their numbers; the Four Motets and Two Choruses, whose titles the page gives, are listed piece by piece.
// Copland's own arrangements that the page lists as separate works (band versions, orchestral versions, the Tender Land
// suite, the organ Preamble) have their own entries.
// Folded or left out: the 1944 orchestral arrangement of Appalachian Spring is filed under the curated "appalachian";
// the page's second "Midday Thoughts" row is a repeat; the orchestral Proclamation is Phillip Ramey's orchestration;
// Honkytonk Blues (1921), Shall We Gather by the River (1929) and Love Your Neighbor as Yourself (no year) are left
// out because the page gives no scoring for them.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "rodeo") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("copland", [
  ["Ballets", "orch", "ballet", [
    ["grohg", "Grohg", "", "1925, rev. 1932"],
    ["hearye", "Hear Ye! Hear Ye!", "", ""],
    ["billy", "Billy the Kid", "", "1938"],
    ["rodeo", "Rodeo", "", "1942"],
    ["appalachian", "Appalachian Spring", "", "1944"],
    ["dancepanels", "Dance Panels", "", "1959, rev. 1962"]
  ]],
  ["Symphonies", "orch", "", [
    ["symorgan", "Symphony for Organ and Orchestra", "", "1924", "conc"],
    ["sym1", "Symphony No. 1", "", "1928"],
    ["dancesym", "Dance Symphony", "", "1929", "", "ballet"],
    ["shortsym", "Short Symphony (Symphony No. 2)", "", "1933"],
    ["sym3", "Symphony No. 3", "", "1946"]
  ]],
  ["Concertos", "conc", "", [
    ["pianoconc", "Piano Concerto", "", "1926"],
    ["clarinet", "Clarinet Concerto", "", "1948"]
  ]],
  ["Orchestral works", "orch", "", [
    ["cortege", "Cortège macabre", "", "1923", "", "ballet"],
    ["theatre", "Music for the Theatre", "", "1925"],
    ["stringpieces", "Two Pieces for String Orchestra", "", "1928"],
    ["symphonicode", "Symphonic Ode", "", "1929, rev. 1955"],
    ["statements", "Statements", "", "1934"],
    ["salon", "El Salón México", "", "1936"],
    ["prairie", "Prairie Journal (“Music for Radio”)", "", "1937"],
    ["outdoor", "An Outdoor Overture", "", "1938"],
    ["johnhenry", "John Henry", "", "1940, rev. 1952", "", "folk"],
    ["quietcity", "Quiet City", "", "1940"],
    ["lincoln", "Lincoln Portrait", "", "1942", "conc", "programme folk"],
    ["fanfare", "Fanfare for the Common Man", "", "1942"],
    ["musicmovies", "Music for Movies", "", "1942"],
    ["guerillas", "Song of the Guerillas", "", "1943"],
    ["letterhome", "Letter from Home", "", "1944, rev. 1962"],
    ["jubilee", "Jubilee Variation", "", "1945", "", "variations"],
    ["danzonorch", "Danzón cubano (orchestral version)", "", "1946", "", "latin"],
    ["preamble", "Preamble for a Solemn Occasion", "", "1949"],
    ["orchvariations", "Orchestral Variations", "", "1957", "", "variations"],
    ["tendersuite", "The Tender Land: Suite", "", "1957", "", "opera"],
    ["connotations", "Connotations", "", "1961–62"],
    ["countrylaneorch", "Down a Country Lane (orchestral version)", "", "1964"],
    ["greatcity", "Music for a Great City", "", "1964", "", "programme"],
    ["cbs", "Signature: CBS Playhouse", "", "1966"],
    ["inscape", "Inscape", "", "1967"],
    ["shakerorch", "Variations on a Shaker Melody (orchestral version)", "", "1967", "", "variations folk"],
    ["anniversary", "Happy Anniversary", "", "1969"],
    ["latinsketches", "Three Latin American Sketches", "", "1972", "", "folk"]
  ]],
  ["Operas", "opera", "opera", [
    ["hurricane", "The Second Hurricane", "", "1937"],
    ["tenderland", "The Tender Land", "", "1954"]
  ]],
  ["Film and television scores", "orch", "", [
    ["thecity", "The City", "", "1939"],
    ["ofmice", "Of Mice and Men", "", "1939"],
    ["ourtown", "Our Town", "", "1940"],
    ["northstar", "The North Star", "", "1943"],
    ["cummington", "The Cummington Story", "", "1945"],
    ["redpony", "The Red Pony", "", "1948"],
    ["heiress", "The Heiress", "", "1949"],
    ["nickadams", "The World of Nick Adams", "", "1957"],
    ["somethingwild", "Something Wild", "", "1960"]
  ]],
  ["Piano music", "key", "", [
    ["sonnet1", "Sonnet I", "", "1918"],
    ["sonnet2", "Sonnet II", "", "1919"],
    ["sonnet3", "Sonnet III", "", "1920"],
    ["catmouse", "The Cat and the Mouse", "", "1920", "", "programme"],
    ["threemoods", "Three Moods", "", "1921"],
    ["sonatag", "Piano Sonata in G major", "", "1921"],
    ["petitportrait", "Petit Portrait", "", "1921"],
    ["passacaglia", "Passacaglia", "", "1922", "", "variations"],
    ["sentimental", "Sentimental Melody", "", "1926"],
    ["pianoblues", "Four Piano Blues", "", "1926–48"],
    ["variations", "Piano Variations", "", "1930"],
    ["sundaymusic", "Sunday Afternoon Music", "", "1935"],
    ["youngpioneers", "The Young Pioneers", "", "1935"],
    ["sonata", "Piano Sonata", "", "1941"],
    ["danzon", "Danzón cubano (two pianos)", "", "1942", "", "latin"],
    ["midday", "Midday Thoughts", "", "1944/82"],
    ["midsummer", "Midsummer Nocturne", "", "1947/77"],
    ["fantasy", "Piano Fantasy", "", "1955–57"],
    ["countrylane", "Down a Country Lane", "", "1962"],
    ["jalisco", "Danza de Jalisco (two pianos)", "", "1963", "", "latin"],
    ["eveningair", "In Evening Air", "", "1966"],
    ["nightthoughts", "Night Thoughts: Homage to Ives", "", "1972"],
    ["proclamation", "Proclamation", "", "1973/82"]
  ]],
  ["Organ music", "key", "", [
    ["episode", "Episode", "", "1941"],
    ["preambleorgan", "Preamble for a Solemn Occasion (organ version)", "", "1953"]
  ]],
  ["Chamber music", "cham", "", [
    ["movementsq", "Movement for String Quartet", "", "1924"],
    ["violinpieces", "Two Pieces for Violin and Piano", "", "1926"],
    ["sqpieces", "Two Pieces for String Quartet", "", "1928"],
    ["vitebsk", "Vitebsk: Study on a Jewish Theme", "", "1929", "", "folk"],
    ["elegies", "Elegies for Violin and Viola", "", "1932", "", "lament"],
    ["sextet", "Sextet", "", "1937"],
    ["violinsonata", "Sonata for Violin (or Clarinet) and Piano", "", "1943"],
    ["pianoquartet", "Piano Quartet", "", "1950"],
    ["nonet", "Nonet for Strings", "", "1960"],
    ["fluteduo", "Duo for Flute and Piano", "", "1967/71"],
    ["threnody1", "Threnody No. 1: In Memoriam Igor Stravinsky", "", "1971", "", "lament"],
    ["threnody2", "Threnody No. 2: In Memoriam Beatrice Cunningham", "", "1973", "", "lament"]
  ]],
  ["Songs", "song", "", [
    ["oldpoem", "Old Poem", "", "1920"],
    ["pastorale", "Pastorale", "", "1921"],
    ["alone", "Alone", "", "1922"],
    ["asitfell", "As It Fell Upon a Day", "", "1923"],
    ["poetsong", "Poet's Song", "", "1927"],
    ["vocalise", "Vocalise No. 1", "", "1928"],
    ["dickinson12", "Twelve Poems of Emily Dickinson", "", "1950"],
    ["oldamerican1", "Old American Songs, Set 1", "", "1950", "", "folk"],
    ["oldamerican2", "Old American Songs, Set 2", "", "1952", "", "folk"],
    ["dirge", "Dirge in the Woods", "", "1954", "", "lament"],
    ["dickinson8", "Eight Poems of Emily Dickinson", "", "1958–70"]
  ]],
  ["Choral works", "chor", "", [
    ["motethelp", "Help Us, O Lord (from Four Motets)", "", "1921", "", "sacred"],
    ["motetpraises", "Sing Ye Praises to Our King (from Four Motets)", "", "1921", "", "sacred"],
    ["motetmercy", "Have Mercy on Us, O My Lord (from Four Motets)", "", "1921", "", "sacred"],
    ["motetjehovah", "Thou, O Jehovah, Abideth Forever (from Four Motets)", "", "1921", "", "sacred"],
    ["househill", "The House on the Hill (from Two Choruses)", "", "1925"],
    ["immortality", "An Immortality (from Two Choruses)", "", "1925"],
    ["intostreets", "Into the Streets May First", "", "1934"],
    ["whatplant", "What Do We Plant?", "", "1935"],
    ["lark", "Lark", "", "1938"],
    ["agachadas", "Las agachadas", "", "1942", "", "folk"],
    ["beginning", "In the Beginning", "", "1947", "", "sacred"],
    ["canticle", "Canticle of Freedom", "", "1955"]
  ]],
  ["Band works", "orch", "", [
    ["waltzcelebration", "Waltz and Celebration", "", "1938"],
    ["outdoorband", "An Outdoor Overture (version for band)", "", "1941"],
    ["lincolnband", "Lincoln Portrait (version for band)", "", "1942", "conc", "programme folk"],
    ["shakerband", "Variations on a Shaker Melody", "", "1956", "", "variations folk"],
    ["emblems", "Emblems", "", "1964"],
    ["inaugural", "Inaugural Fanfare", "", "1969, rev. 1975"]
  ]],
  ["Incidental music", "orch", "", [
    ["verdun", "Miracle at Verdun", "", "1931"],
    ["sorcery", "From Sorcery to Science", "", "1939"]
  ]]
]);
