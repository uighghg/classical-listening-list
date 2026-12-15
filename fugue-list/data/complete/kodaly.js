// Zoltán Kodály: works list. Source: https://en.wikipedia.org/wiki/Zolt%C3%A1n_Kod%C3%A1ly
// The only usable source was the article's "Selected works" section, which is a selection, not a catalogue: no list-of-
// compositions page exists and the IMSLP category page could not be fetched. Every work in that section is listed here,
// with its year as the section gives it. Catalogue numbers are Kodály's opus numbers (Op. 1–15); his later works have none.
// Not in the section but added as certain: Czinka Panna, the Ballet Music, Minuetto serio, the Romance lyrique and the
// Sonatina for cello and piano, the Méditation on a theme of Debussy, the Op. 3 piano pieces, Valsette, Children's Dances,
// the songs of Opp. 1, 5, 6, 9 and 14 and the Hungarian Folk Music arrangements, Pange lingua and Kállai kettős, the
// a cappella and children's choruses below the section's own (from Öregek on), and the teaching collections. Their years
// are left blank unless certain.
// Folded or left out: the Op. 3 and Op. 11 piano pieces, Children's Dances, the song opus sets and the teaching volumes are
// one entry each; the movements of the Organoedia are one entry. The many other folk-song choruses, children's choruses,
// two-part exercise books and juvenilia that the source does not list are left out.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "hary") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("kodaly", [
  ["Orchestral works", "orch", "", [
    ["hary", "Háry János Suite", "", "1926"],
    ["galanta", "Dances of Galánta", "", "1933"],
    ["marosszekorch", "Dances of Marosszék (Marosszéki táncok), orchestral version", "", "1929", "", "folk hungarian"],
    ["peacock", "Variations on a Hungarian Folk Song (“The Peacock”, Fölszállott a páva)", "", "1939", "", "folk variations"],
    ["cfo", "Concerto for Orchestra", "", "1940"],
    ["symphony", "Symphony in C major (dedicated to Toscanini's memory)", "", "1961"],
    ["summerevening", "Summer Evening (Nyári este), idyll for orchestra", "", "1906, rev. 1929", "", "nature"],
    ["theatreov", "Theatre Overture (Színházi nyitány)", "", "1931", "", "opera"],
    ["balletmusic", "Ballet Music (Balettzene)", "", "", "", "ballet opera"],
    ["minuettoserio", "Minuetto serio", "", "", "", "minuet"]
  ]],
  ["Stage works", "opera", "opera", [
    ["haryjanos", "Háry János, singspiel", "Op. 15", "1926", "", "folk"],
    ["szekelyfono", "The Spinning Room (Székelyfonó), lyric scenes", "", "1924–32", "", "folk"],
    ["czinkapanna", "Czinka Panna, singspiel", "", ""]
  ]],
  ["Choral works with orchestra or organ", "chor", "", [
    ["psalmus", "Psalmus Hungaricus", "Op. 13", "1923"],
    ["budavari", "Te Deum of Buda Castle (Budavári Te Deum)", "", "1936", "", "sacred"],
    ["missabrevis", "Missa brevis, for choir and organ", "", "1942, orch. 1948", "", "sacred"],
    ["kallai", "Kálló Double Dance (Kállai kettős), for choir and orchestra", "", "1950", "", "folk hungarian"],
    ["pangelinguachor", "Pange lingua, for choir and organ", "", "1929", "", "sacred"],
    ["laudesorgani", "Laudes organi, for choir and organ", "", "1966", "", "sacred"],
    ["psalm114", "Psalm 114 from the Genevan Psalter (114. genfi zsoltár), for choir and organ", "", "", "", "sacred"]
  ]],
  ["Chamber music", "cham", "", [
    ["sq1", "String Quartet No. 1 in C minor", "Op. 2", "1909"],
    ["sq2", "String Quartet No. 2", "Op. 10", "1916–18"],
    ["cellosonata", "Sonata for Cello and Piano", "Op. 4", "1910"],
    ["duo", "Duo for Violin and Cello", "Op. 7", "1914"],
    ["serenade", "Serenade (Szerenád) for Two Violins and Viola", "Op. 12", "1920"],
    ["sonatina", "Sonatina for Cello and Piano", "", "1922"],
    ["romance", "Romance lyrique for Cello and Piano", "", "1898"],
    ["adagio", "Adagio for Violin (or Viola or Cello) and Piano", "", "1905"],
    ["intermezzo", "Intermezzo for String Trio", "", "1905"],
    ["epigrams", "Epigrams (Epigrammák), for voice or instrument and piano", "", "1954"]
  ]],
  ["Solo cello works", "inst", "", [
    ["cello", "Sonata for Solo Cello", "Op. 8", "1915"],
    ["capriccio", "Capriccio for Solo Cello", "", "1915", "", "virtuoso"]
  ]],
  ["Piano works", "key", "", [
    ["meditation", "Méditation sur un motif de Claude Debussy", "", "1907"],
    ["op3", "Nine Piano Pieces (Kilenc zongoradarab)", "Op. 3", ""],
    ["valsette", "Valsette", "", "", "", "waltz"],
    ["op11", "Seven Piano Pieces (Hét zongoradarab)", "Op. 11", "1918"],
    ["marosszekpiano", "Dances of Marosszék (Marosszéki táncok)", "", "1927", "", "folk hungarian"],
    ["childrensdances", "Children's Dances (Gyermektáncok), 24 pieces", "", "1945", "", "dance"]
  ]],
  ["Organ works", "key", "sacred", [
    ["pangelinguaorgan", "Prelude on “Pange lingua”", "", "1931"],
    ["organoedia", "Organoedia ad missam lectam (Csendes mise, “Low Mass”)", "", "1944, rev. c. 1965"]
  ]],
  ["Songs", "song", "", [
    ["op1", "Énekszó, 16 songs on folk texts", "Op. 1", "", "", "folk"],
    ["op5", "Two Songs (Két ének), for low voice and orchestra", "Op. 5", ""],
    ["op6", "Belated Melodies (Megkésett melódiák), seven songs", "Op. 6", ""],
    ["op9", "Five Songs (Öt dal)", "Op. 9", ""],
    ["op14", "Three Songs (Három ének)", "Op. 14", ""],
    ["magyarnepzene", "Hungarian Folk Music (Magyar népzene), folk-song arrangements for voice and piano", "", "", "", "folk"]
  ]],
  ["Unaccompanied choruses", "chor", "", [
    ["este", "Evening (Este)", "", "1904"],
    ["matra", "Mátra Pictures (Mátrai képek)", "", "1931", "", "folk"],
    ["jesustraders", "Jesus and the Traders (Jézus és a kufárok)", "", "1934", "", "sacred"],
    ["ststephen", "Hymn to St Stephen (Ének Szent István királyhoz)", "", "1938", "", "sacred"],
    ["tedeumsik", "Te Deum of Sándor Sík", "", "1961", "", "sacred"],
    ["adventi", "Advent Song (Adventi ének, “Veni, veni, Emmanuel”)", "", "", "", "sacred"],
    ["oregek", "The Aged (Öregek)", "", ""],
    ["karad", "Songs from Karád (Karádi nóták), for male choir", "", "", "", "folk"],
    ["akikmindig", "Those Who Are Always Late (Akik mindig elkésnek)", "", ""],
    ["huszt", "Huszt, for male choir", "", ""],
    ["lisztferenchez", "To Franz Liszt (Liszt Ferenchez)", "", ""],
    ["magyarokhoz", "To the Hungarians (A magyarokhoz), canon", "", "", "", "fugue"],
    ["peacockchor", "The Peacock (Fölszállott a páva), for male choir", "", ""],
    ["esti", "Evening Song (Esti dal)", "", "", "", "folk"],
    ["zrinyi", "Zrínyi's Appeal (Zrínyi szózata), for baritone and choir", "", "1954"],
    ["mediavita", "Media vita in morte sumus", "", "", "", "sacred"],
    ["mohacs", "Mohács", "", "1965"]
  ]],
  ["Children's and female choruses", "chor", "", [
    ["villo", "Villő", "", "1925", "", "folk"],
    ["turot", "Túrót eszik a cigány", "", "1925", "", "folk"],
    ["punkosdolo", "Whitsuntide (Pünkösdölő)", "", "", "", "folk"],
    ["angels", "Angels and Shepherds (Angyalok és pásztorok)", "", "", "", "sacred"],
    ["shepherdsdance", "Christmas Dance of the Shepherds (Karácsonyi pásztortánc)", "", "", "", "folk"],
    ["madrigals", "Four Italian Madrigals (Négy olasz madrigál), for female choir", "", ""],
    ["norwegian", "Norwegian Girls (Norvég leányok), for female choir", "", ""],
    ["mountainnights", "Mountain Nights (Hegyi éjszakák) I–V, for female choir", "", "", "", "nature"],
    ["vejnemojnen", "Wainamoinen Makes Music (Vejnemöjnen muzsikál)", "", ""]
  ]],
  ["Teaching collections", "chor", "", [
    ["bicinia", "Bicinia Hungarica, I–IV", "", "1937–42", "", "folk"],
    ["reading333", "333 Reading Exercises (333 olvasógyakorlat)", "", "1943"],
    ["singcorrectly", "Let Us Sing Correctly (Énekeljünk tisztán!)", "", ""],
    ["pentatonic", "Pentatonic Music (Ötfokú zene), I–IV", "", ""],
    ["tricinia", "Tricinia", "", ""]
  ]]
]);
