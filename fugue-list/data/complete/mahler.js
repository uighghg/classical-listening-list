// Gustav Mahler: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Gustav_Mahler
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sym5") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Mahler's works have no catalogue numbers. Lost and fragmentary works are marked in the title.
// The song cycles (Lieder eines fahrenden Gesellen, Kindertotenlieder, Das Lied von der Erde) stay single entries;
// the independent Wunderhorn and Rückert songs and the early songs each get their own entry.
// Left out: Mahler's retouchings of Beethoven's and Schumann's symphonies and his opera revisions for performance.
COMPLETE("mahler", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in D (“Titan”)", "", "1884–88"],
    ["sym2", "Symphony No. 2 in C minor (“Resurrection”)", "", "1888–94"],
    ["sym3", "Symphony No. 3 in D minor", "", "1893–96"],
    ["sym4", "Symphony No. 4 in G", "", "1899–1900"],
    ["sym5", "Symphony No. 5 in C♯ minor", "", "1901–02"],
    ["sym6", "Symphony No. 6 in A minor (“Tragic”)", "", "1903–04"],
    ["sym7", "Symphony No. 7", "", "1904–05"],
    ["sym8", "Symphony No. 8 in E♭ (“Symphony of a Thousand”)", "", "1906–07"],
    ["sym9", "Symphony No. 9", "", "1909–10"],
    ["sym10", "Symphony No. 10: Adagio", "", "1910"]
  ]],
  ["Song cycles and collections", "song", "", [
    ["lied", "Das Lied von der Erde", "", "1908–09"],
    ["gesellen", "Lieder eines fahrenden Gesellen", "", "1883–85"],
    ["kinder", "Kindertotenlieder", "", "1901–04"],
    ["ruckert", "Rückert-Lieder", "", "1901–02"],
    ["wunderhorn", "Des Knaben Wunderhorn", "", "1892–1901"]
  ]],
  ["Wunderhorn songs", "song", "folk", [
    ["schildwache", "Der Schildwache Nachtlied", "", "1892"],
    ["verlornemuh", "Verlor'ne Müh'", "", "1892"],
    ["trost", "Trost im Unglück", "", "1892"],
    ["liedlein", "Wer hat dies Liedlein erdacht?", "", "1892"],
    ["himmlisch", "Das himmlische Leben (finale of Symphony No. 4)", "", "1892", "", "sacred"],
    ["urlicht", "Urlicht (movement 4 of Symphony No. 2)", "", "1892", "", "sacred"],
    ["irdisch", "Das irdische Leben", "", "1892–93"],
    ["fischpredigt", "Des Antonius von Padua Fischpredigt", "", "1893"],
    ["rheinlegend", "Rheinlegendchen", "", "1893"],
    ["dreiengel", "Es sungen drei Engel (movement 5 of Symphony No. 3)", "", "1895", "", "sacred"],
    ["lobverstand", "Lob des hohen Verstandes", "", "1896"],
    ["verfolgten", "Lied des Verfolgten im Turm", "", "1898"],
    ["trompeten", "Wo die schönen Trompeten blasen", "", "1898"],
    ["revelge", "Revelge", "", "1899"],
    ["tambour", "Der Tamboursg'sell", "", "1901"]
  ]],
  ["Rückert songs", "song", "", [
    ["blicke", "Blicke mir nicht in die Lieder!", "", "1901"],
    ["lindenduft", "Ich atmet' einen linden Duft", "", "1901"],
    ["abhanden", "Ich bin der Welt abhanden gekommen", "", "1901"],
    ["mitternacht", "Um Mitternacht", "", "1901"],
    ["liebst", "Liebst du um Schönheit", "", "1902"]
  ]],
  ["Cantatas", "chor", "", [
    ["klagende", "Das klagende Lied", "", "1878–80"]
  ]],
  ["Orchestral works", "orch", "", [
    ["todtenfeier", "Todtenfeier, symphonic poem (later movement 1 of Symphony No. 2)", "", "1888", "", "programme lament"],
    ["blumine", "Blumine (discarded movement of Symphony No. 1)", "", "1888"],
    ["trompeter", "Der Trompeter von Säckingen, incidental music (mostly lost)", "", "1884"],
    ["syma", "Symphony in A minor (lost)", "", "1882–83"],
    ["studentsym", "Symphony, student work (lost)", "", "1877"]
  ]],
  ["Early songs", "song", "", [
    ["heinefrag", "Two Heine song fragments (“Weder Glück noch Stern”, “Im wunderschönen Monat Mai”)", "", "1876–79"],
    ["imlenz", "Im Lenz (from “Drei Lieder”)", "", "1880", "", "nature"],
    ["winterlied", "Winterlied (from “Drei Lieder”)", "", "1880"],
    ["maitanz", "Maitanz im Grünen (from “Drei Lieder”)", "", "1880"],
    ["fruehling", "Frühlingsmorgen (from “Lieder und Gesänge”, Vol. I)", "", "1880–83", "", "nature"],
    ["erinnerung", "Erinnerung (from “Lieder und Gesänge”, Vol. I)", "", "1880–83"],
    ["hansgrethe", "Hans und Grethe (from “Lieder und Gesänge”, Vol. I)", "", "1880–83"],
    ["serenade", "Serenade aus Don Juan (from “Lieder und Gesänge”, Vol. I)", "", "1880–83"],
    ["phantasie", "Phantasie aus Don Juan (from “Lieder und Gesänge”, Vol. I)", "", "1880–83"],
    ["schlimmekinder", "Um schlimme Kinder artig zu machen (from “Lieder und Gesänge”, Vol. II)", "", "1887–90", "", "folk"],
    ["gruenwald", "Ich ging mit Lust durch einen grünen Wald (from “Lieder und Gesänge”, Vol. II)", "", "1887–90", "", "folk nature"],
    ["ausaus", "Aus! Aus! (from “Lieder und Gesänge”, Vol. II)", "", "1887–90", "", "folk"],
    ["einbildung", "Starke Einbildungskraft (from “Lieder und Gesänge”, Vol. II)", "", "1887–90", "", "folk"],
    ["strassburg", "Zu Straßburg auf der Schanz (from “Lieder und Gesänge”, Vol. III)", "", "1887–90", "", "folk"],
    ["abloesung", "Ablösung im Sommer (from “Lieder und Gesänge”, Vol. III)", "", "1887–90", "", "folk nature"],
    ["scheiden", "Scheiden und Meiden (from “Lieder und Gesänge”, Vol. III)", "", "1887–90", "", "folk"],
    ["wiedersehen", "Nicht wiedersehen! (from “Lieder und Gesänge”, Vol. III)", "", "1887–90", "", "folk"],
    ["selbstgefuehl", "Selbstgefühl (from “Lieder und Gesänge”, Vol. III)", "", "1887–90", "", "folk"]
  ]],
  ["Operas", "opera", "opera", [
    ["pintos", "Die drei Pintos (completion of Weber's unfinished opera)", "", "1886–87"],
    ["rubezahl", "Rübezahl (music lost)", "", "1879–83"],
    ["argonauten", "Die Argonauten (lost)", "", "1878–80"],
    ["herzogernst", "Herzog Ernst von Schwaben (lost)", "", "1875–78"]
  ]],
  ["Chamber music", "cham", "", [
    ["pqam", "Piano Quartet in A minor (single movement)", "", "1876"],
    ["pqgm", "Piano Quartet in G minor (scherzo fragment)", "", "1876–78"],
    ["pquintet", "Piano Quintet (lost)", "", "1875–78"],
    ["vnsonata", "Violin Sonata (lost)", "", "1875–76"]
  ]],
  ["Piano works", "key", "", [
    ["pnosuite", "Suite for piano (lost)", "", "1877"]
  ]],
  ["Arrangements", "orch", "", [
    ["bachsuite", "Suite from the orchestral works of J. S. Bach", "", "1909", "", "baroquedance"],
    ["op95arr", "Beethoven: String Quartet No. 11 in F minor (“Serioso”), arranged for string orchestra", "", ""],
    ["d810arr", "Schubert: String Quartet No. 14 in D minor (“Death and the Maiden”), arranged for string orchestra", "", ""],
    ["bruckner3", "Bruckner: Symphony No. 3, arranged for piano duet (with Rudolf Krzyzanowski)", "", "1878", "key"]
  ]]
]);
