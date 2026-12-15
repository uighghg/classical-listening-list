// Charles Ives: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Charles_Ives
// The page follows James B. Sinclair's catalogue but gives no catalogue numbers, so the catalogue field is blank
// except for the two early opus numbers and the "114 Songs" numbers the page gives. Years are the page's own; dates
// the page marks with a question mark ("1895?") are written as c. dates. Many works the page calls incomplete
// (several overtures and marches, Orchestral Set No. 3, the Take-Offs) are kept, since they have been realized.
// Folded or left out: songs, partsongs, the minor sacred choruses, the 27 piano Studies, the piano marches and the
// minor organ pieces are set entries plus the best-known pieces the page names; the secular choruses with
// instrumental ensemble are listed one by one but without years, which the page does not give. Left out: the
// projected Sets Nos. 4–8; the lost or mostly lost Quarter-Tone Chorale for Strings, Tone Roads No. 2, Piece for
// Small Orchestra and Organ and Schoolboy March, Op. 1; Study No. 27 (the same piece as the orchestral
// Chromâtimelôdtune); William Schuman's orchestration of Variations on “America”; and the three ballets other
// choreographers made to Ives's music (Ives, Songs; Ivesiana; The Unanswered Question). The page lists no opera or mass.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sym4") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("ives", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in D minor", "", "1898–1902"],
    ["sym2", "Symphony No. 2", "", "1897–1902, rev. 1910", "", "folk"],
    ["sym3", "Symphony No. 3 (“The Camp Meeting”)", "", "1901–04, rev. 1911"],
    ["sym4", "Symphony No. 4", "", "1916"],
    ["holidays", "A Symphony: New England Holidays", "", "1919", "", "programme folk"],
    ["universe", "Universe Symphony (unfinished)", "", "1928", "", "programme nature"]
  ]],
  ["Orchestral sets", "orch", "", [
    ["threeplaces", "Three Places in New England (Orchestral Set No. 1)", "", "1912–16, rev. 1929"],
    ["orchset2", "Orchestral Set No. 2", "", "1909–19", "", "programme"],
    ["orchset3", "Orchestral Set No. 3", "", "1919–26"],
    ["set1", "Set No. 1 for chamber orchestra", "", "1912"],
    ["set2", "Set No. 2 for chamber orchestra", "", "1912"],
    ["set3", "Set No. 3 for chamber orchestra", "", "1917"],
    ["set9", "Set No. 9 of Three Pieces", "", "1934"],
    ["set10", "Set No. 10 of Three Pieces", "", "1934"],
    ["theatreset", "Set for Theatre Orchestra", "", "1915"]
  ]],
  ["Orchestral works", "orch", "", [
    ["unanswered", "The Unanswered Question", "", "1908, rev. 1935"],
    ["centralpark", "Central Park in the Dark", "", "1906, rev. 1936"],
    ["pond", "The Pond", "", "1906, rev. 1913", "", "nature"],
    ["largocantabile", "Hymn: Largo cantabile", "", "1904"],
    ["gong", "The Gong on the Hook and Ladder", "", "1911", "", "programme"],
    ["slocum", "The General Slocum", "", "c. 1910", "", "programme"],
    ["rainbow", "The Rainbow", "", "1914", "", "nature"],
    ["toneroads1", "Tone Roads No. 1", "", "1911"],
    ["toneroads3", "Tone Roads No. 3", "", "1915"],
    ["chromatimelodtune", "Chromâtimelôdtune", "", "1913–19"],
    ["danbury", "Skit for Danbury Fair", "", "1909", "", "programme"],
    ["takeoff7", "Take-Off No. 7: Mike Donlin–Johnny Evers", "", "1907", "", "programme"],
    ["takeoff8", "Take-Off No. 8: Willy Keeler at Bat", "", "1907", "", "programme"],
    ["yaleprinceton", "Yale–Princeton Football Game", "", "1899", "", "programme"]
  ]],
  ["Piano sonatas", "key", "", [
    ["threepage", "Three Page Sonata", "", "1905"],
    ["ps1", "Piano Sonata No. 1", "", "1909"],
    ["concord", "Piano Sonata No. 2 (“Concord, Mass., 1840–60”)", "", "1915"]
  ]],
  ["String quartets", "cham", "", [
    ["sq1", "String Quartet No. 1 (“From the Salvation Army”)", "", "1900"],
    ["sq2", "String Quartet No. 2", "", "1913"]
  ]],
  ["Violin sonatas", "cham", "", [
    ["prefirst", "Pre-First Sonata for Violin and Piano", "", "1913"],
    ["vs1", "Violin Sonata No. 1", "", "1903–08"],
    ["vs2", "Violin Sonata No. 2", "", "c. 1917"],
    ["vs3", "Violin Sonata No. 3", "", "1905–14"],
    ["vs4", "Violin Sonata No. 4 (“Children’s Day at the Camp Meeting”)", "", "1916"]
  ]],
  ["Chamber works", "cham", "", [
    ["trio", "Piano Trio", "", "1907, rev. 1915"],
    ["halloween", "Hallowe’en", "", "1914", "", "programme"],
    ["steeples", "From the Steeples and the Mountains", "", "1901"],
    ["inrecon", "In Re Con Moto et al.", "", "1916"],
    ["decoration", "Decoration Day", "", "1919", "", "programme"],
    ["threeshort", "A Set of Three Short Pieces", "", "c. 1935"],
    ["oldsong", "An Old Song Deranged", "", "1903"],
    ["eventide", "Prelude on “Eventide”", "", "1908", "", "sacred"],
    ["practice", "Practice for String Quartet in Holding Your Own!", "", "1903"],
    ["allthewayaround", "Scherzo: “All the Way Around and Back”", "", "1908"],
    ["overpavements", "Scherzo: “Over the Pavements”", "", "1910", "", "programme"],
    ["scherzosq", "Scherzo for String Quartet", "", "1904"],
    ["largovn", "Largo for Violin and Piano", "", "1901"],
    ["largorisoluto1", "Largo Risoluto No. 1", "", "1909"],
    ["largorisoluto2", "Largo Risoluto No. 2", "", "1910"],
    ["takeoff3", "Take-Off No. 3: “Rube Trying to Walk 2 to 3!!”", "", "1909", "", "programme"],
    ["fugues", "Fugues (in B♭, in D, in Four Greek Modes, in Four Keys on “The Shining Shore”)", "", "c. 1895–1903", "", "fugue"]
  ]],
  ["Songs", "song", "", [
    ["songs114", "114 Songs", "", ""],
    ["songs19", "19 Songs", "", ""],
    ["thingsfathers", "The Things Our Fathers Loved", "114 Songs No. 43", ""],
    ["songsmother", "Songs My Mother Taught Me", "114 Songs No. 108", ""],
    ["booth", "General William Booth Enters into Heaven", "", ""],
    ["tomsails", "Tom Sails Away", "", ""],
    ["slugging", "Slugging a Vampire", "", ""]
  ]],
  ["Sacred choral works", "chor", "sacred", [
    ["celestialcountry", "The Celestial Country", "", "1898–1902"],
    ["communion", "Communion Service", "", "c. 1894"],
    ["harvesthome", "Three Harvest Home Chorales", "", "c. 1902, c. 1912–15"],
    ["psalm14", "Psalm 14", "", "1902, 1912–13"],
    ["psalm24", "Psalm 24", "", "1901, 1912–13"],
    ["psalm25", "Psalm 25", "", "1901, 1912–13"],
    ["psalm42", "Psalm 42", "", "1891–92"],
    ["psalm54", "Psalm 54", "", "1902"],
    ["psalm67", "Psalm 67", "", "1898–99"],
    ["psalm90", "Psalm 90", "", "1923–24"],
    ["psalm100", "Psalm 100", "", "1902"],
    ["psalm135", "Psalm 135", "", "1902, 1912–13"],
    ["psalm150", "Psalm 150", "", "1898–99"],
    ["othersacred", "Sacred choruses (Gloria in excelsis, Kyrie, Benedictus in E and G, Easter Anthem, Nine Canticle Phrases)", "", ""]
  ]],
  ["Secular choral works", "chor", "", [
    ["lincoln", "Lincoln, the Great Commoner", "", ""],
    ["boothchor", "General William Booth Enters into Heaven (chorus and ensemble)", "", ""],
    ["theyarethere", "They Are There!", "", ""],
    ["heisthere", "He Is There!", "", ""],
    ["election", "An Election", "", ""],
    ["masses", "The Masses", "", ""],
    ["december", "December", "", ""],
    ["newriver", "The New River", "", ""],
    ["twoslants", "Two Slants", "", ""],
    ["whitman", "Walt Whitman", "", ""],
    ["partsongs", "Partsongs (The Bells of Yale, My Sweet Jeanette, A Song of Mory’s, The Year’s at the Spring)", "", ""]
  ]],
  ["Overtures", "orch", "", [
    ["overture1776", "Overture and March: “1776”", "", "1904, rev. 1910"],
    ["browning", "Robert Browning Overture", "", "1914, rev. 1942"],
    ["emersonconc", "Emerson Overture for Piano and Orchestra (“Emerson Concerto”)", "", "1911–12", "conc"],
    ["alcott", "Alcott Overture", "", "1904"],
    ["arnold", "Matthew Arnold Overture", "", "1912"],
    ["nationals", "Overture: “Nationals”", "", "1915"],
    ["overtureg", "Overture in G minor", "", "1899"]
  ]],
  ["Marches", "orch", "", [
    ["countryband", "Country Band March", "", "1903, rev. 1912"],
    ["circusband", "The Circus Band", "", "1898"],
    ["quickstep", "Holiday Quickstep", "", "1887"],
    ["march2", "March No. 2, with “Son of a Gambolier”", "", "c. 1895"],
    ["march3", "March No. 3 in F and C", "", "c. 1893"],
    ["march3k", "March No. 3, with “My Old Kentucky Home”", "", "c. 1895"],
    ["march4", "March No. 4 in F and C", "", "c. 1894"]
  ]],
  ["Band works", "orch", "", [
    ["jerusalem", "Fantasia on “Jerusalem the Golden”", "", "1888"],
    ["intercollegiate", "March “Intercollegiate”, with “Annie Lisle”", "", "1892"],
    ["omegalambda", "March in F and C, with “Omega Lambda Chi”", "", "1896"],
    ["runawayhorse", "Runaway Horse on Main Street", "", "1908", "", "programme"]
  ]],
  ["Piano works", "key", "", [
    ["celestialrailroad", "The Celestial Railroad", "", "c. 1922–25", "", "programme"],
    ["studies", "27 Studies", "", "c. 1907–25", "", "virtuoso"],
    ["antiabolition", "Study No. 9 (“The Anti-Abolitionist Riots in the 1830s and 1840s”)", "", "", "", "virtuoso programme"],
    ["variedair", "Varied Air and Variations", "", "1920–22", "", "variations"],
    ["emersontrans", "Four Transcriptions from “Emerson”", "", "c. 1923–27"],
    ["improvisations", "Three Improvisations", "", "1938"],
    ["waltzrondo", "Waltz–Rondo", "", "1911", "", "waltz"],
    ["takeoffs", "Set of Five Take-Offs", "", "c. 1909"],
    ["pianomarches", "Marches for piano (Nos. 1, 2, 3, 5 and 6; March in G and C; The Circus Band)", "", "c. 1894–99"],
    ["minuetto", "Minuetto", "Op. 4", "1886", "", "minuet"],
    ["quartertone", "Three Quarter-Tone Pieces for two pianos", "", ""],
    ["ragtimedances", "Ragtime Dances for two pianos", "", "", "", "ragtime"],
    ["burlesquestorm", "Burlesque Storm for two pianos", "", ""]
  ]],
  ["Organ works", "key", "", [
    ["america", "Variations on “America”", "", "1891"],
    ["interludes", "Interludes for Hymns", "", "1898–1901", "", "sacred"],
    ["canzonetta", "Canzonetta in F", "", "c. 1893–94"],
    ["organpieces", "Organ pieces (Adagio in F, Burlesque Postludes, Fugues in C minor and E, Voluntaries, Melody in E)", "", ""]
  ]]
]);
