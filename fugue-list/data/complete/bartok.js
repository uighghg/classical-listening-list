// Béla Bartók: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_B%C3%A9la_Bart%C3%B3k
// Catalogue numbers are Szőllősy (Sz.) numbers, with Bartók's opus number where the page gives one from his mature
// opus list (Op. 1–21). Where a work has no Sz. number, or two versions share one, the Somfai (BB) number is given.
// The page's early opus-list numbers (e.g. the Piano Quartet's "Op. 20") are not used, as they clash with the mature list.
// One entry per work or published set; the string quartets are listed singly as well as the curated set.
// Mikrokosmos, For Children, the 44 Duos and the piano and song sets are one entry each, plus a few best-known single pieces.
// Not on the page but added as certain: Three Hungarian Folksongs from Csík (Sz. 35a), Four Piano Pieces (1903),
// The First Term at the Piano (1913), and the single pieces taken from Mikrokosmos and Ten Easy Pieces.
// Folded or left out: the Seven Choruses with Orchestra (orchestrations of seven of the 27 Choruses, Sz. 103) sit under
// the 27 Choruses; arrangements by others (Kenessey's orchestral Allegro barbaro, Arma's Suite paysanne hongroise,
// Charlton's Romanian Folk Dances, synthesizer versions) and lost or unpublished early opus-list pieces are left out.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "cfo") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("bartok", [
  ["Orchestral works", "orch", "", [
    ["cfo", "Concerto for Orchestra", "Sz. 116", "1943"],
    ["mspc", "Music for Strings, Percussion and Celesta", "Sz. 106", "1936"],
    ["divertimento", "Divertimento for strings", "Sz. 113", "1939"],
    ["dancesuite", "Dance Suite", "Sz. 77", "1923", "", "folk dance"],
    ["kossuth", "Kossuth, symphonic poem", "BB 31", "1903", "", "programme"],
    ["symscherzo", "Scherzo from the Symphony in E♭ major", "BB 25", "1902–03"],
    ["suite1", "Suite No. 1", "Op. 3, Sz. 31", "1905, rev. c. 1920", "", "folk"],
    ["suite2", "Suite No. 2 for small orchestra", "Op. 4, Sz. 34", "1905–07, rev. 1943"],
    ["twopictures", "Two Pictures", "Op. 10, Sz. 46", "1910", "", "programme nature"],
    ["romaniandance", "Romanian Dance", "Sz. 47a", "1911", "", "folk hungarian"],
    ["fourpieces", "Four Orchestral Pieces", "Op. 12, Sz. 51", "1912, orch. 1921"],
    ["romanianorch", "Romanian Folk Dances for small orchestra", "Sz. 68", "1917", "", "folk hungarian"],
    ["transylvanian", "Transylvanian Dances", "Sz. 96", "1931", "", "folk hungarian"],
    ["hungpictures", "Hungarian Pictures (“Hungarian Sketches”)", "Sz. 97", "1931", "", "folk"],
    ["hungpeasant", "Hungarian Peasant Songs", "Sz. 100", "1933", "", "folk"]
  ]],
  ["Concertos", "conc", "", [
    ["pc1", "Piano Concerto No. 1", "Sz. 83", "1926"],
    ["pc2", "Piano Concerto No. 2", "Sz. 95", "1931"],
    ["pc3", "Piano Concerto No. 3", "Sz. 119", "1945"],
    ["vc1", "Violin Concerto No. 1", "Sz. 36", "1907–08"],
    ["vc2", "Violin Concerto No. 2", "Sz. 112", "1938"],
    ["violaconc", "Viola Concerto (completed by Tibor Serly)", "Sz. 120", "1945"],
    ["conc2pianos", "Concerto for Two Pianos, Percussion and Orchestra", "Sz. 115", "1940"],
    ["rhapsodyorch", "Rhapsody for piano and orchestra", "Op. 1, Sz. 27", "1905", "", "folk"],
    ["burlesque", "Scherzo (“Burlesque”) for piano and orchestra", "Op. 2, Sz. 28", "1904"],
    ["portraits", "Two Portraits", "Op. 5, Sz. 37", "1907–11"],
    ["rh1orch", "Rhapsody No. 1 for violin and orchestra", "Sz. 87", "1928–29", "", "folk"],
    ["rh2orch", "Rhapsody No. 2 for violin and orchestra", "Sz. 90", "1928, rev. 1935", "", "folk"]
  ]],
  ["String quartets", "cham", "folk", [
    ["quartets", "String Quartets Nos. 1–6", "", "1909–39"],
    ["sq1", "String Quartet No. 1", "Op. 7, Sz. 40", "1908–09"],
    ["sq2", "String Quartet No. 2", "Op. 17, Sz. 67", "1915–17"],
    ["sq3", "String Quartet No. 3", "Sz. 85", "1927"],
    ["sq4", "String Quartet No. 4", "Sz. 91", "1928"],
    ["sq5", "String Quartet No. 5", "Sz. 102", "1934"],
    ["sq6", "String Quartet No. 6", "Sz. 114", "1939"]
  ]],
  ["Stage works", "orch", "", [
    ["bluebeard", "Bluebeard's Castle", "Sz. 48", "1911"],
    ["wooden", "The Wooden Prince", "Op. 13, Sz. 60", "1914–17", "", "ballet"],
    ["mandarin", "The Miraculous Mandarin", "Sz. 73", "1926"]
  ]],
  ["Chamber works", "cham", "", [
    ["twopianos", "Sonata for Two Pianos and Percussion", "Sz. 110", "1937"],
    ["contrasts", "Contrasts", "Sz. 111", "1938", "", "folk"],
    ["soloviolin", "Sonata for Solo Violin", "Sz. 117", "1944"],
    ["vs1", "Violin Sonata No. 1", "Op. 21, Sz. 75", "1921"],
    ["vs2", "Violin Sonata No. 2", "Sz. 76", "1922"],
    ["vsem", "Violin Sonata in E minor", "Sz. 20", "1903"],
    ["rh1vn", "Rhapsody No. 1 for violin and piano", "Sz. 86", "1928", "", "folk"],
    ["rh2vn", "Rhapsody No. 2 for violin and piano", "Sz. 89", "1928", "", "folk"],
    ["rh1vc", "Rhapsody No. 1 for cello and piano", "Sz. 88", "1929", "", "folk"],
    ["duos", "Forty-Four Duos for Two Violins", "Sz. 98", "1931", "", "folk"],
    ["pquintet", "Piano Quintet in C major", "Sz. 23", "1903–04"],
    ["pquartet", "Piano Quartet in C minor", "Sz. 9", "1898"],
    ["andante", "Andante in A major for violin and piano", "BB 26", "1902"]
  ]],
  ["Piano works", "key", "", [
    ["mikrokosmos", "Mikrokosmos", "Sz. 107", "1926–39"],
    ["bulgarian", "Six Dances in Bulgarian Rhythm (from Mikrokosmos)", "Sz. 107 Nos. 148–153", "", "", "folk hungarian"],
    ["diaryfly", "From the Diary of a Fly (from Mikrokosmos)", "Sz. 107 No. 142", "", "", "programme nature"],
    ["sonata", "Piano Sonata", "Sz. 80", "1926"],
    ["outofdoors", "Out of Doors", "Sz. 81", "1926"],
    ["barbaro", "Allegro barbaro", "Sz. 49", "1911"],
    ["romanian", "Romanian Folk Dances", "Sz. 56", "1915"],
    ["suite14", "Suite", "Op. 14, Sz. 62", "1916"],
    ["sonatina", "Sonatina", "Sz. 55", "1915", "", "folk"],
    ["dancesuitepf", "Dance Suite (piano version)", "Sz. 77 (BB 86b)", "1925", "", "folk dance"],
    ["improvisations", "Eight Improvisations on Hungarian Peasant Songs", "Op. 20, Sz. 74", "1920", "", "folk"],
    ["studies", "Three Studies", "Op. 18, Sz. 72", "1918", "", "virtuoso"],
    ["bagatelles", "Fourteen Bagatelles", "Op. 6, Sz. 38", "1908"],
    ["forchildren", "For Children", "Sz. 42", "1908–09", "", "folk"],
    ["teneasy", "Ten Easy Pieces", "Sz. 39", "1908", "", "folk"],
    ["evening", "Evening in Transylvania (“Evening with the Széklers”), from Ten Easy Pieces", "Sz. 39 No. 5", "1908", "", "folk"],
    ["beardance", "Bear Dance, from Ten Easy Pieces", "Sz. 39 No. 10", "1908", "", "folk dance"],
    ["burlesques", "Three Burlesques", "Op. 8c, Sz. 47", "1908–11"],
    ["elegies", "Two Elegies", "Op. 8b, Sz. 41", "1908–09", "", "lament"],
    ["tworomanian", "Two Romanian Dances", "Op. 8a, Sz. 43", "1910", "", "folk hungarian"],
    ["dirges", "Four Dirges", "Op. 9a, Sz. 45", "1910", "", "lament"],
    ["sketches", "Seven Sketches", "Op. 9b, Sz. 44", "1908–10"],
    ["fifteen", "Fifteen Hungarian Peasant Songs", "Sz. 71", "1914–18", "", "folk"],
    ["threehung", "Three Hungarian Folk Tunes", "Sz. 66", "1914–18, rev. 1941", "", "folk"],
    ["csik", "Three Hungarian Folksongs from Csík", "Sz. 35a", "1907", "", "folk"],
    ["carols", "Romanian Christmas Carols (“Colinde”)", "Sz. 57", "1915", "", "folk"],
    ["rondos", "Three Rondos on Slovak Folk Tunes", "Sz. 84", "1916–27", "", "folk"],
    ["ninelittle", "Nine Little Piano Pieces", "Sz. 82", "1926"],
    ["petitesuite", "Petite Suite", "Sz. 105", "1936", "", "folk"],
    ["firstterm", "The First Term at the Piano", "", "1913"],
    ["rhapsodypf", "Rhapsody", "Op. 1, Sz. 26", "1904", "", "folk"],
    ["fourpieces1903", "Four Piano Pieces", "", "1903"],
    ["scherzofant", "Scherzo or Fantasie", "Sz. 8", "1897"],
    ["sevenmikro", "Seven Pieces from Mikrokosmos for two pianos", "Sz. 108", "1939–40"],
    ["suite4b", "Suite for two pianos", "Op. 4b, Sz. 115a", "1941"]
  ]],
  ["Choral works", "chor", "folk", [
    ["cantata", "Cantata profana (“The Nine Enchanted Stags”)", "Sz. 94", "1930"],
    ["villagechor", "Three Village Scenes", "Sz. 79", "1926"],
    ["choruses27", "Twenty-Seven Two- and Three-Part Choruses", "Sz. 103", "1935–36"],
    ["oldhung", "Four Old Hungarian Folksongs", "Sz. 50", "1910, rev. 1926"],
    ["slovakmale", "Five Slovak Folksongs", "Sz. 69", "1917"],
    ["slovakmixed", "Four Slovak Folksongs for mixed chorus", "Sz. 70", "1916–17"],
    ["hungchor", "Four Hungarian Folksongs", "Sz. 93", "1932"],
    ["szekely", "Székely Songs", "Sz. 99", "1932"],
    ["oldentimes", "From Olden Times", "Sz. 104", "1935"]
  ]],
  ["Songs", "song", "folk", [
    ["op15", "Five Songs", "Op. 15, Sz. 61", "1916", "", "-folk"],
    ["ady", "Five Songs on Poems by Endre Ady", "Op. 16, Sz. 63", "1916", "", "-folk"],
    ["village", "Village Scenes (“Falun”)", "Sz. 78", "1924"],
    ["hung20", "Twenty Hungarian Folksongs", "Sz. 92", "1929"],
    ["hung8", "Eight Hungarian Folksongs", "Sz. 64", "1907–17"],
    ["hung5", "Five Hungarian Folksongs", "Sz. 33 (BB 97)", "1928"],
    ["hung1to10", "Hungarian Folksongs, Nos. 1–10", "Sz. 33 (BB 42)", "1906"],
    ["hung11to20", "Hungarian Folksongs, Nos. 11–20", "Sz. 33a", "1906–07"],
    ["hung2", "Two Hungarian Folksongs", "Sz. 33b", "1906"],
    ["slovak4", "Four Slovak Folksongs", "Sz. 35b", "c. 1907"],
    ["piros", "Székely Folksong (“Piros alma”)", "Sz. 30", "1904–05"],
    ["gyergyo", "From Gyergyó", "Sz. 35", "1907"],
    ["romsongs", "Nine Romanian Folksongs", "Sz. 59", "1915"],
    ["ukrainian", "Three Ukrainian Folksongs", "Sz. 118", "1945"]
  ]]
]);
