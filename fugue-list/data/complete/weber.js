// Carl Maria von Weber: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Carl_Maria_von_Weber
// First batch: the first 50 rows of the source's "By opus number" table (Op. 1 to Op. 49, with Op. 10a and 10b as separate rows).
// Op. 50–81, the Jähns-catalogue works, Anh. entries and the miscellaneous list are not yet included; the curated works (Op. 65, Op. 73, Der Freischütz) fall in those later rows.
// Sets of songs, variations and small pieces are one entry per opus, as the source lists them without the individual pieces.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "freischutz") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("weber", [
  ["Operas", "opera", "opera", [
    ["schmoll", "Peter Schmoll und seine Nachbarn", "Op. 8", "1801–02"]
  ]],
  ["Orchestral works", "orch", "", [
    ["sym1", "Symphony No. 1 in C major", "Op. 19", "1806–07"],
    ["op17", "Overture in E♭ major", "Op. 17", ""],
    ["beherrscher", "Der Beherrscher der Geister (Ruler of the Spirits), overture", "Op. 27", "1811", "", "opera"],
    ["turandot", "Turandot, incidental music to Schiller's play after Gozzi", "Op. 37", "1809"]
  ]],
  ["Concertos", "conc", "", [
    ["pc1", "Piano Concerto No. 1 in C major", "Op. 11", "1810"],
    ["pc2", "Piano Concerto No. 2 in E♭ major", "Op. 32", "1812"],
    ["clconcertino", "Clarinet Concertino in E♭ major", "Op. 26", "1811"],
    ["hornconcertino", "Horn Concertino in E minor", "Op. 45", "1806, rev. 1815"],
    ["potpourri", "Grand Pot-pourri (Fantasia) for cello and orchestra", "Op. 20", "1808"],
    ["op35", "Andante e Rondo ungarese in C minor for bassoon and orchestra", "Op. 35", "1809", "", "folk"]
  ]],
  ["Chamber music", "cham", "", [
    ["clquintet", "Clarinet Quintet in B♭ major", "Op. 34", "1815"],
    ["pianoquartet", "Piano Quartet in B♭ major", "Op. 18", "1811"],
    ["grandduo", "Grand Duo concertant in E♭ major for clarinet and piano", "Op. 48", "1815–16"],
    ["op10b", "Six Violin Sonatas", "Op. 10b", "1810"],
    ["op22", "Nine Variations on a Norwegian Air for violin and piano", "Op. 22", "1808", "", "variations folk"],
    ["op33", "Seven Variations on a theme from Silvana for clarinet and piano", "Op. 33", "1811", "", "variations opera"],
    ["op38", "Divertimento assai facile for guitar and piano", "Op. 38", "1816"]
  ]],
  ["Piano sonatas", "key", "", [
    ["sonata1", "Piano Sonata No. 1 in C major", "Op. 24", "1812"],
    ["sonata2", "Piano Sonata No. 2 in A♭ major", "Op. 39", "1816"],
    ["sonata3", "Piano Sonata No. 3 in D minor", "Op. 49", "1816"]
  ]],
  ["Piano variations", "key", "variations", [
    ["op2", "Six Variations on an Original Theme in C major", "Op. 2", "1800"],
    ["op5", "Eight Variations on a theme from Vogler's Castor and Pollux", "Op. 5", "1801", "", "opera"],
    ["op6", "Six Variations in C major on a theme from Vogler's Samori", "Op. 6", "1804", "", "opera"],
    ["op7", "Seven Variations on “Vien quà, Dorina bella”", "Op. 7", "1807"],
    ["op9", "Thème original varié", "Op. 9", "1808"],
    ["op28", "Seven Variations on “A peine au sortir de l'enfance”", "Op. 28", "1812"],
    ["op40", "Nine Variations", "Op. 40", "1815"]
  ]],
  ["Piano pieces", "key", "", [
    ["op1", "Six Fughettas", "Op. 1", "1798", "", "fugue"],
    ["op12", "Momento capriccioso in B♭ major", "Op. 12", "1808", "", "virtuoso"],
    ["op21", "Grande Polonaise in E♭ major", "Op. 21", "1808", "", "polonaise"],
    ["op4", "Twelve Allemandes", "Op. 4", "1801", "", "landler"],
    ["op3", "Six petites pièces faciles for piano four hands", "Op. 3", "1801"],
    ["op10a", "Six Pieces for piano four hands", "Op. 10a", "1809"]
  ]],
  ["Cantatas and choruses", "chor", "", [
    ["ersterton", "Der erste Ton (cantata)", "Op. 14", "1808, rev. 1810"],
    ["op36", "In seiner Ordnung schafft der Herr (cantata)", "Op. 36", "1812", "", "sacred"],
    ["kampfundsieg", "Kampf und Sieg (cantata)", "Op. 44", "1815"],
    ["op42", "Leyer und Schwert (six male-voice choruses)", "Op. 42", "1814"]
  ]],
  ["Songs", "song", "", [
    ["op41", "Leyer und Schwert (cycle of four songs)", "Op. 41", "1814"],
    ["op46", "Die Temperamente beim Verluste der Geliebten (song cycle)", "Op. 46", ""],
    ["op16", "Il momento s'avvicina (aria)", "Op. 16", "1810"],
    ["op43", "Bei der Musik des Prinzen Louis Ferdinand von Preussen", "Op. 43", "1816"],
    ["op13", "Five Songs and a Canon", "Op. 13", ""],
    ["op15", "Six Songs", "Op. 15", ""],
    ["op23", "Four Songs and Two Choruses", "Op. 23", ""],
    ["op25", "Five Songs for voice and guitar", "Op. 25", ""],
    ["op29", "Three Songs", "Op. 29", ""],
    ["op30", "Six Songs", "Op. 30", ""],
    ["op31", "Three Duets", "Op. 31", ""],
    ["op47", "Six Songs", "Op. 47", "1816"]
  ]]
]);
