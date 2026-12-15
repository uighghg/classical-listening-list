// William Walton: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_William_Walton
// The page gives no catalogue numbers, so every catalogue field is blank. Years are the page's own composition years;
// for the film scores they are the year Walton wrote the music (the film's release year can be a year later).
// One entry per work. The Four Songs after Swinburne, the Three Songs to poems by Edith Sitwell, the Two Pieces for violin
// and piano and the Two Pieces for strings from Henry V are listed piece by piece.
// Left out because they are arrangements of works already listed (by Walton or by others): the suites and pieces that
// Muir Mathieson, Vilém Tauský and Edward Watson drew from the film and ballet scores (Henry V suite, Hamlet and Ophelia,
// Hamlet Funeral March, Richard III Shakespeare Suite, A Winter Journey, The Quest suite); Sargent's Fanfare for a Great
// Occasion from Hamlet; the brass-band version of The First Shoot; the separate Prelude “Granada” (part of the Granada
// television music); the three organ pieces from Richard III; and the piano versions of Portsmouth Point, Siesta, Crown
// Imperial and the Façade Valse. Under the Greenwood Tree (listed by the page under both songs and choral works) and
// Varii Capricci (listed under both ballets and orchestral works; staged by Ashton in 1983) are entered once.
// Façade, the 1931 ballet on the Façade suites, has no row of its own on the page and is not entered.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "belshazzar") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("walton", [
  ["Operas", "opera", "opera", [
    ["troilus", "Troilus and Cressida", "", "1947–54"],
    ["bear", "The Bear: An Extravaganza in One Act", "", "1967"]
  ]],
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in B♭ minor", "", "1932–35"],
    ["sym2", "Symphony No. 2", "", "1959–60"]
  ]],
  ["Concertos", "conc", "", [
    ["sinfconc", "Sinfonia Concertante for piano and orchestra", "", "1926–27"],
    ["viola", "Viola Concerto", "", "1928–29"],
    ["violin", "Violin Concerto", "", "1938–39"],
    ["cello", "Cello Concerto", "", "1956"]
  ]],
  ["Choral works", "chor", "sacred", [
    ["merman", "The Forsaken Merman (cantata)", "", "1916", "", "-sacred"],
    ["litany", "A Litany (motet)", "", "1916"],
    ["belshazzar", "Belshazzar's Feast", "", "1931"],
    ["makewejoy", "Make We Joy Now in This Fest (Old English carol)", "", "1931"],
    ["cityoflondon", "In Honour of the City of London", "", "1937", "", "-sacred"],
    ["seal", "Set Me as a Seal upon Thine Heart (anthem)", "", "1938"],
    ["utteredmusic", "Where Does the Uttered Music Go? (for the Henry Wood memorial)", "", "1946", "", "-sacred lament"],
    ["serpentgirdle", "Put Off the Serpent Girdle (part-song)", "", "1949–50", "", "-sacred"],
    ["tedeum", "Coronation Te Deum", "", "1952"],
    ["gloria", "Gloria", "", "1961"],
    ["whatcheer", "What Cheer? (Christmas carol)", "", "1961"],
    ["twelve", "The Twelve (anthem for the Feast of any Apostle)", "", "1964–65"],
    ["missabrevis", "Missa Brevis", "", "1966"],
    ["alltime", "All This Time (carol)", "", "1970"],
    ["jubilate", "Jubilate Deo", "", "1971–72"],
    ["cantico", "Cantico del Sole (motet)", "", "1974"],
    ["magnificat", "Magnificat and Nunc Dimittis", "", "1974"],
    ["antiphon", "Antiphon", "", "1977"],
    ["kingherod", "King Herod and the Cock (carol)", "", "1977"]
  ]],
  ["Entertainments", "song", "", [
    ["facade", "Façade: An Entertainment", "", "1921–26"],
    ["facade2", "Façade 2: A Further Entertainment", "", "1921–29, 1977"]
  ]],
  ["Orchestral works", "orch", "", [
    ["drsyntax", "Dr. Syntax: Pedagogic Overture (lost)", "", "1921", "", "programme"],
    ["facadesuite1", "Façade: Suite No. 1", "", "1921–26"],
    ["facadesuite2", "Façade: Suite No. 2", "", "1921–26, 1938"],
    ["portsmouth", "Portsmouth Point (overture)", "", "1924–25", "", "programme"],
    ["siesta", "Siesta", "", "1926"],
    ["crown", "Crown Imperial (Coronation March)", "", "1937"],
    ["musicchildren", "Music for Children (suite)", "", "1940–41"],
    ["scapino", "Scapino: A Comedy Overture", "", "1940", "", "programme"],
    ["spitfire", "Prelude and Fugue (“The Spitfire”)", "", "1942", "", "fugue"],
    ["falstaff", "Henry V: Passacaglia (“Death of Falstaff”) for strings", "", "1944", "", "variations lament"],
    ["touchher", "Henry V: Touch Her Soft Lips and Part, for strings", "", "1944"],
    ["woodfanfare", "Memorial Fanfare for Henry Wood", "", "1945", "", "lament"],
    ["nationalanthem", "The National Anthem (arrangement)", "", "1953"],
    ["orbsceptre", "Orb and Sceptre (Coronation March)", "", "1953"],
    ["elizabethan", "Variations on an Elizabethan Theme (with Britten, Berkeley, Oldham, Searle and Tippett)", "", "1953", "", "variations"],
    ["godsave", "God Save the Queen (arrangement)", "", "1955"],
    ["starspangled", "The Star-Spangled Banner (arrangement)", "", "1955"],
    ["johannesburg", "Johannesburg Festival Overture", "", "1956"],
    ["partita", "Partita for Orchestra", "", "1957"],
    ["hindemith", "Variations on a Theme by Hindemith", "", "1962–63", "", "variations"],
    ["capriccio", "Capriccio burlesco", "", "1968"],
    ["improvisations", "Improvisations on an Impromptu of Benjamin Britten", "", "1969", "", "variations"],
    ["stringsonata", "Sonata for String Orchestra", "", "1971"],
    ["variicapricci", "Varii Capricci", "", "1975–76"],
    ["prologo", "Prologo e Fantasia", "", "1982"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["firstshoot", "The First Shoot", "", "1935"],
    ["wisevirgins", "The Wise Virgins (after J. S. Bach)", "", "1940"],
    ["wisevirginssuite", "The Wise Virgins: Suite", "", "1940"],
    ["quest", "The Quest", "", "1943"]
  ]],
  ["Film scores", "orch", "", [
    ["escape", "Escape Me Never (film score)", "", "1934"],
    ["asyoulikeit", "As You Like It (film score)", "", "1936"],
    ["dreaminglips", "Dreaming Lips (film score)", "", "1937"],
    ["stolenlife", "Stolen Life (film score)", "", "1938"],
    ["majorbarbara", "Major Barbara (film score)", "", "1941"],
    ["nextofkin", "Next of Kin (film score)", "", "1941"],
    ["foreman", "The Foreman Went to France (film score)", "", "1942"],
    ["firstfew", "The First of the Few (“Spitfire”) (film score)", "", "1942"],
    ["wentday", "Went the Day Well? (film score)", "", "1942"],
    ["henryv", "Henry V (film score)", "", "1944", "", "screen"],
    ["hamlet", "Hamlet (film score)", "", "1947", "", "screen"],
    ["richard3", "Richard III (film score)", "", "1955", "", "screen"],
    ["battlebritain", "Battle of Britain (film score)", "", "1969"],
    ["threesisters", "Three Sisters (film score)", "", "1969"]
  ]],
  ["Incidental music", "orch", "", [
    ["sonofheaven", "A Son of Heaven (incidental music, lost)", "", "1925"],
    ["boydavid", "The Boy David (incidental music, lost)", "", "1936"],
    ["columbus", "Christopher Columbus (music for the radio play)", "", "1942"],
    ["macbeth", "Macbeth (incidental music)", "", "1942"],
    ["englishspeaking", "March for “A History of the English-Speaking Peoples”", "", "1959"],
    ["granada", "Granada Prelude, Call Signs and End Music", "", "1962"],
    ["bbcshakespeare", "Title Music for the BBC Television Shakespeare Series", "", "1977"]
  ]],
  ["Songs", "song", "", [
    ["fancybred", "Tell Me Where Is Fancy Bred?", "", "1916"],
    ["childsong", "Child's Song (Swinburne)", "", "1918"],
    ["lovelaid", "Love Laid His Sleepless Head (Swinburne)", "", "1918"],
    ["lykewake", "A Lyke-Wake Song (Swinburne)", "", "1918", "", "lament"],
    ["winds", "The Winds (Swinburne)", "", "1918", "", "nature"],
    ["tritons", "Tritons", "", "1920"],
    ["passionate", "The Passionate Shepherd (lost)", "", "1920"],
    ["daphne", "Daphne (Sitwell)", "", "1932"],
    ["trellises", "Through Gilded Trellises (Sitwell)", "", "1932"],
    ["sirfaulk", "Old Sir Faulk (Sitwell)", "", "1932"],
    ["greenwood", "Under the Greenwood Tree", "", "1936"],
    ["beatriz", "Beatriz's Song (from Christopher Columbus)", "", "1942"],
    ["anoninlove", "Anon in Love (song cycle)", "", "1960"],
    ["lordmayor", "A Song for the Lord Mayor's Table (song cycle)", "", "1962"]
  ]],
  ["Chamber music", "cham", "", [
    ["pianoquartet", "Piano Quartet", "", "1919–21"],
    ["quartet1", "String Quartet No. 1", "", "1919–22"],
    ["toccata", "Toccata in A minor for violin and piano", "", "1922–23"],
    ["quartetam", "String Quartet in A minor", "", "1944–47"],
    ["canzonetta", "Canzonetta for violin and piano", "", "1948–50"],
    ["scherzetto", "Scherzetto for violin and piano", "", "1948–50"],
    ["violinsonata", "Violin Sonata", "", "1949"],
    ["duettino", "Duettino for oboe and violin", "", "1982"]
  ]],
  ["Solo instrumental works", "inst", "", [
    ["tema", "Tema (per variazioni) for cello", "", "1970"],
    ["bagatelles", "Five Bagatelles for guitar", "", "1970–71"],
    ["passacaglia", "Passacaglia for solo cello", "", "1980", "", "variations"]
  ]],
  ["Keyboard works", "key", "", [
    ["wheatley", "Chorale Prelude on “Wheatley”, for organ", "", "1916", "", "sacred"],
    ["valse", "Valse in C minor", "", "1917", "", "waltz"],
    ["herzlich", "Choral Prelude “Herzlich thut mich verlangen” (after J. S. Bach)", "", "1931", "", "sacred"],
    ["balletpiano", "Ballet (from Escape Me Never)", "", "1934", "", "ballet"],
    ["improvtheme", "Theme for Improvisation, for organ", "", "1936"],
    ["niece", "Tunes for my Niece", "", "1940"],
    ["duets", "Duets for Children, for piano duet", "", "1940"],
    ["lairondet", "Lai and Rondet de carol (lost)", "", "1944"],
    ["galop", "Galop Final (for the ballet Devoirs des Vacances)", "", "1949", "", "ballet polka"]
  ]],
  ["Fanfares and brass music", "orch", "", [
    ["queensfanfare", "A Queen's Fanfare", "", "1959"],
    ["anniversary", "Anniversary Fanfare", "", "1973"],
    ["fanfarenational", "Fanfare for the National", "", "1974"],
    ["roaring", "Roaring Fanfare", "", "1975"],
    ["introanthem", "Introduction to the National Anthem (fanfare)", "", "1979"],
    ["medley", "Medley for brass band", "", "1979"],
    ["mayer", "Salute for Sir Robert Mayer on His 100th Anniversary", "", "1979"],
    ["birthdayfanfare", "A Birthday Fanfare", "", "1981"]
  ]]
]);
