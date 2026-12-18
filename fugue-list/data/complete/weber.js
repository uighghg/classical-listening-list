// Carl Maria von Weber: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Carl_Maria_von_Weber
// Both of the source's tables are in: "By opus number" (Op. 1 to Op. 81) and "By Jähns catalogue number" (J. 1 to J. 308 and the Anhang), read 2026-12-18.
// A work with an opus number carries it; the others carry their Jähns number (J.). Years are the source's. A set published under one opus has the span of its pieces in the Jähns table.
// Sets of songs, variations and small pieces are one entry per opus, as the source lists them without the individual pieces.
// Left out: Weber's arrangements and orchestrations of other composers' pieces (J. 39, 150–153, 162–163, 215–216, 247); J. 227, which the source marks as possibly spurious;
// J. 88, which IMSLP's list of Weber's works gives to Franz Danzi; J. 158, the bassoon version filed with Op. 35; and J. 110–113, songs for Der arme Minnesinger, three of them printed in Op. 25.
// Op. 52 in the opus table is the same scena as Op. 57 (J. 178). Opp. 67 and 69 are blank in the source, and Op. 17 has no Jähns number or year there.
// Op. 5 is dated 1804 after the Jähns table (the opus table says 1801). Six titles the source misprints are spelled as in IMSLP's list and Klassika: J. 36, 41, 90, 167, 180, 283.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "freischutz") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("weber", [
  ["Operas", "opera", "opera", [
    ["machtderliebe", "Die Macht der Liebe und des Weins (Singspiel, lost)", "J. Anh. 6", "1798"],
    ["waldmadchen", "Das Waldmädchen", "J. Anh. 1", "1800"],
    ["schmoll", "Peter Schmoll und seine Nachbarn", "Op. 8", "1801–02"],
    ["rubezahl", "Rübezahl (three numbers only)", "J. 44–46", "1804–05"],
    ["silvana", "Silvana", "J. 87", "1808–10"],
    ["abuhassan", "Abu Hassan (Singspiel)", "J. 106", "1810–11"],
    ["freischutz", "Der Freischütz", "Op. 77", "1817–21"],
    ["pintos", "Die drei Pintos (unfinished; completed by Mahler, 1888)", "J. Anh. 5", "1820–24"],
    ["euryanthe", "Euryanthe", "Op. 81", "1822–23"],
    ["oberon", "Oberon", "J. 306", "1825–26"]
  ]],
  ["Incidental music", "orch", "", [
    ["turandot", "Turandot, incidental music to Schiller's play after Gozzi", "Op. 37", "1809"],
    ["yngurd", "König Yngurd, incidental music to Müllner's play", "J. 214", "1817"],
    ["donnadiana", "Donna Diana, incidental music", "J. 220", "1817"],
    ["heinrich4", "Heinrich IV, incidental music to Gehe's play", "J. 237", "1818"],
    ["liebumliebe", "Lieb' um Liebe, incidental music to Rublack's play", "J. 246", "1818"],
    ["prolog", "Music for a ceremonial prologue, for chorus and six wind instruments", "J. 271", "1819"],
    ["leuchtturm", "Der Leuchtturm, incidental music to Houwald's play (four numbers for harp)", "J. 276", "1820"],
    ["preciosa", "Preciosa, incidental music to Wolff's play after Cervantes", "Op. 78", "1820"],
    ["sachsensohn", "Den Sachsensohn vermählet heute, incidental music (overture and five choral numbers)", "J. 289", "1822"]
  ]],
  ["Orchestral works", "orch", "", [
    ["sym1", "Symphony No. 1 in C major", "Op. 19", "1806–07"],
    ["sym2", "Symphony No. 2 in C", "J. 51", "1807"],
    ["op17", "Overture in E♭ major", "Op. 17", ""],
    ["grandeouverture", "Grande ouverture à plusieurs instruments (the overture to Peter Schmoll, revised)", "J. 54", "1807", "", "opera"],
    ["beherrscher", "Der Beherrscher der Geister (Ruler of the Spirits), overture", "Op. 27", "1811", "", "opera"],
    ["jubelouverture", "Jubel-Ouverture in E major", "Op. 59", "1818"],
    ["deutscher", "Deutscher (Original-Walzer) in D for orchestra", "J. 185", "1815", "", "waltz"],
    ["tedesco", "Tedesco in D for orchestra", "J. 191", "1816"],
    ["windwaltz", "Waltz for wind instruments", "J. 149", "1812", "", "waltz"],
    ["tusch", "Tusch for twenty trumpets", "J. 47a", "1806"],
    ["marciavivace", "Marcia vivace for ten trumpets", "J. 288", "1822"],
    ["windmarch", "March for wind instruments", "J. 307", "1826"]
  ]],
  ["Concertos", "conc", "", [
    ["pc1", "Piano Concerto No. 1 in C major", "Op. 11", "1810"],
    ["pc2", "Piano Concerto No. 2 in E♭ major", "Op. 32", "1812"],
    ["konzertstuck", "Konzertstück in F minor for piano and orchestra", "Op. 79", "1821"],
    ["clconcertino", "Clarinet Concertino in E♭ major", "Op. 26", "1811"],
    ["clarinet1", "Clarinet Concerto No. 1 in F minor", "Op. 73", "1811"],
    ["clarinet2", "Clarinet Concerto No. 2 in E♭ major", "Op. 74", "1811"],
    ["bassoon", "Bassoon Concerto in F", "Op. 75", "1811, rev. 1822"],
    ["hornconcertino", "Horn Concertino in E minor", "Op. 45", "1806, rev. 1815"],
    ["potpourri", "Grand Pot-pourri (Fantasia) for cello and orchestra", "Op. 20", "1808"],
    ["cellovariations", "Variations in F for cello and orchestra", "J. 94", "1810", "", "variations"],
    ["op35", "Andante e Rondo ungarese in C minor for viola and orchestra (revised for bassoon)", "Op. 35", "1809, rev. 1813", "", "folk"],
    ["violavariations", "Six Variations in C on “A Schüsserl und a Rein'dl” for viola and orchestra", "J. 49", "1806", "", "variations"],
    ["romanza", "Romanza siciliana in G minor for flute and orchestra", "J. 47", "1805"],
    ["adagiorondo", "Adagio and Rondo in F for harmonium and orchestra", "J. 115", "1811"]
  ]],
  ["Chamber music", "cham", "", [
    ["clquintet", "Clarinet Quintet in B♭ major", "Op. 34", "1815"],
    ["pianoquartet", "Piano Quartet in B♭ major", "Op. 18", "1811"],
    ["trio", "Trio in G minor for flute, cello and piano", "Op. 63", "1819"],
    ["grandduo", "Grand Duo concertant in E♭ major for clarinet and piano", "Op. 48", "1815–16"],
    ["op10b", "Six Violin Sonatas", "Op. 10b", "1810"],
    ["op22", "Nine Variations on a Norwegian Air for violin and piano", "Op. 22", "1808", "", "variations folk"],
    ["op33", "Seven Variations on a theme from Silvana for clarinet and piano", "Op. 33", "1811", "", "variations opera"],
    ["op38", "Divertimento assai facile for guitar and piano", "Op. 38", "1816"],
    ["melody", "Melody in F for clarinet (piano accompaniment by F. W. Jähns)", "J. 119", "1811"]
  ]],
  ["Piano sonatas", "key", "", [
    ["sonata1", "Piano Sonata No. 1 in C major", "Op. 24", "1812"],
    ["sonata2", "Piano Sonata No. 2 in A♭ major", "Op. 39", "1816"],
    ["sonata3", "Piano Sonata No. 3 in D minor", "Op. 49", "1816"],
    ["sonata4", "Piano Sonata No. 4 in E minor", "Op. 70", "1819–22"]
  ]],
  ["Piano variations", "key", "variations", [
    ["op2", "Six Variations on an Original Theme in C major", "Op. 2", "1800"],
    ["op5", "Eight Variations on a theme from Vogler's Castor and Pollux", "Op. 5", "1804", "", "opera"],
    ["op6", "Six Variations in C major on a theme from Vogler's Samori", "Op. 6", "1804", "", "opera"],
    ["op7", "Seven Variations on “Vien quà, Dorina bella”", "Op. 7", "1807"],
    ["op9", "Thème original varié", "Op. 9", "1808"],
    ["op28", "Seven Variations on “A peine au sortir de l'enfance”", "Op. 28", "1812"],
    ["op40", "Nine Variations on a Russian air (“Schöne Minka”)", "Op. 40", "1815"],
    ["op55", "Seven Variations in C on a Gypsy Song", "Op. 55", "1817"]
  ]],
  ["Piano pieces", "key", "", [
    ["op1", "Six Fughettas", "Op. 1", "1798", "", "fugue"],
    ["op12", "Momento capriccioso in B♭ major", "Op. 12", "1808", "", "virtuoso"],
    ["op21", "Grande Polonaise in E♭ major", "Op. 21", "1808", "", "polonaise"],
    ["op62", "Rondo brillante in E♭ major, “La gaîté”", "Op. 62", "1819"],
    ["invitation", "Invitation to the Dance", "Op. 65", "1819"],
    ["op72", "Polacca brillante in E major, “L'hilarité”", "Op. 72", "1819", "", "polonaise"],
    ["op4", "Twelve Allemandes", "Op. 4", "1801", "", "landler"],
    ["ecossaises", "Six Écossaises", "J. 29–34", "1802"],
    ["marielouise", "Six Favourite Waltzes of the Queen of France, Marie Louise", "J. 143–148", "1812", "", "waltz"],
    ["op3", "Six petites pièces faciles for piano four hands", "Op. 3", "1801"],
    ["op10a", "Six Pieces for piano four hands", "Op. 10a", "1809"],
    ["op60", "Eight Pieces for piano four hands", "Op. 60", "1818–19"]
  ]],
  ["Masses and sacred works", "chor", "sacred", [
    ["jugendmesse", "Mass in E♭ major, “Grosse Jugendmesse”", "J. Anh. 8", "1802"],
    ["mass1", "Missa sancta No. 1 in E♭ major", "Op. 75a", "1817–18"],
    ["gloriaethonore", "Offertory “Gloria et honore” (for the Missa sancta No. 1)", "J. 226", "1818"],
    ["mass2", "Missa sancta No. 2 in G, “Jubelmesse”", "Op. 76", "1818–19"],
    ["indie", "Offertory “In die solemnitatis” (for the Missa sancta No. 2)", "J. 250", "1818"],
    ["agnusdei", "Agnus Dei for three high voices and wind instruments", "J. 273", "1820"]
  ]],
  ["Cantatas and choruses", "chor", "", [
    ["ersterton", "Der erste Ton (cantata)", "Op. 14", "1808, rev. 1810"],
    ["op36", "In seiner Ordnung schafft der Herr (cantata)", "Op. 36", "1812", "", "sacred"],
    ["kampfundsieg", "Kampf und Sieg (cantata)", "Op. 44", "1815"],
    ["accoglienza", "L'accoglienza (cantata)", "J. 221", "1817"],
    ["jubelkantate", "Jubel-Kantate", "Op. 58", "1818"],
    ["laren", "Du, bekränzend uns're Laren (cantata)", "J. 283", "1821"],
    ["blumen", "Wo nehm ich Blumen her (cantata)", "J. 290", "1823"],
    ["op42", "Leyer und Schwert (six male-voice choruses)", "Op. 42", "1814"],
    ["op53b", "Zwei Kränze zum Annen-Tage, for four male voices and piano", "Op. 53b", "1817"],
    ["op61", "Natur und Liebe, for chorus and piano", "Op. 61", "1818"],
    ["op68", "Six Partsongs for male voices", "Op. 68", "1812–22"],
    ["gartchen", "Ein Gärtchen und ein Häuschen drin, for three voices", "J. 36", "1803"],
    ["grablied", "Grablied, for male voices and nine wind instruments", "J. 37", "1803", "", "lament"],
    ["lethe", "Die Lethe des Lebens, for bass, chorus and piano", "J. 66", "1809"],
    ["chorlied", "Chorlied", "J. 69", "1809"],
    ["trauermusik", "Trauer-Musik, for baritone, chorus and ten wind instruments", "J. 116", "1811", "", "lament"],
    ["lenz", "Lenz erwacht, und Nachtigallen, for solo voices, chorus and piano", "J. 131", "1812"],
    ["tanzlied", "Schwäbisches Tanzlied, for chorus and piano", "J. 135", "1812"],
    ["kriegseid", "Kriegs-Eid, for unison male voices and wind instruments", "J. 139", "1812"],
    ["lebenslied", "Lebenslied am Geburtstage, for four male voices and piano", "J. 165", "1814"],
    ["dreiknabchen", "Drei Knäbchen lieblich ausstaffiret (burlesque on Mozart's Magic Flute), for male voices", "J. 180", "1815"],
    ["zyanenkranz", "Hold ist der Zyanenkranz, for solo voices and chorus", "J. 222", "1817"],
    ["ahnung", "Schöne Ahnung ist erglommen, for four male voices and piano", "J. 228", "1818"],
    ["sappho", "Heil dir, Sappho, for chorus, wind and percussion", "J. 240", "1818"],
    ["deorosa", "Deo rosa, for four male voices and piano (incomplete)", "J. Anh. 3", "1821"],
    ["reiterlied", "Reiterlied, for four male voices", "J. 293", "1825"],
    ["schutzenweihe", "Schützenweihe, for four male voices", "J. 294", "1825"]
  ]],
  ["Canons", "chor", "fugue", [
    ["canon89", "Canon “Die Sonate soll ich spielen”, for three voices", "J. 89", "1810"],
    ["canon90", "Canon “Canons zu zwey sind nicht drey”, for three voices", "J. 90", "1810"],
    ["canon95", "Canon “Leck mich im Angesicht”, for three voices", "J. 95", "1810"],
    ["canon164", "Canon “Zu dem Reich der Töne schweben”, for four voices", "J. 164", "1814"],
    ["canon167", "Canon “Scheiden und leiden ist einerlei”, for four voices", "J. 167", "1814"],
    ["canon193", "Canon “Weil Maria Töne hext”, for three voices", "J. 193", "1816"],
    ["canon272", "Double canon for four voices", "J. 272", "1819"]
  ]],
  ["Arias and numbers for the stage", "song", "", [
    ["op16", "Il momento s'avvicina (aria)", "Op. 16", "1810"],
    ["op50", "Scena and aria “Misera me!”", "Op. 50", "1811"],
    ["op53a", "Scena and aria “Signor, se padre sei”", "Op. 53a", "1812"],
    ["qualaltro", "Scena and aria “Qual altro attendi”", "J. 126", "1812"],
    ["op51", "Scena and aria “Non paventar mia vita”", "Op. 51", "1815"],
    ["op57", "Scena “Ah, se Edmondo”, for Méhul's Héléna", "Op. 57", "1815", "", "opera"],
    ["op56", "Scena and aria “Was sag ich?”, for Cherubini's Lodoiska", "Op. 56", "1818", "", "opera"],
    ["freibrief", "Two numbers for the Haydn pasticcio Der Freibrief", "J. 77–78", "1809", "", "opera"],
    ["aeneas", "Two songs for Fischer's Singspiel Der travestierte Aeneas", "J. 183–184", "1815", "", "opera"],
    ["liebundversohnen", "Two songs in Lieb und Versöhnen", "J. 186–187", "1815"],
    ["sternenmadchen", "Arietta for Das Sternenmädchen (text lost)", "J. 194", "1816"],
    ["kaufmann", "Song for The Merchant of Venice, “Sagt, woher”, for women's voices and guitar", "J. 280", "1821"],
    ["olympie", "Arioso and recitative “Doch welche Töne”, for Spontini's Olympie", "J. 305", "1825", "", "opera"]
  ]],
  ["Songs", "song", "", [
    ["op41", "Leyer und Schwert (cycle of four songs)", "Op. 41", "1814"],
    ["op46", "Die Temperamente beim Verluste der Geliebten (song cycle)", "Op. 46", "1816"],
    ["op43", "Bei der Musik des Prinzen Louis Ferdinand von Preussen", "Op. 43", "1816"],
    ["op13", "Five Songs and a Canon", "Op. 13", "1802–10"],
    ["op15", "Six Songs", "Op. 15", "1808–09"],
    ["op23", "Four Songs and Two Choruses", "Op. 23", "1808–12"],
    ["op25", "Five Songs for voice and guitar", "Op. 25", "1811–12"],
    ["op29", "Three Songs", "Op. 29", "1811"],
    ["op30", "Six Songs", "Op. 30", "1804–14"],
    ["op31", "Three Duets", "Op. 31", "1811"],
    ["op47", "Six Songs", "Op. 47", "1814–16"],
    ["op54", "Five Songs and Two Duets", "Op. 54", "1817–18"],
    ["op64", "Six Songs, a Duet and a Chorus", "Op. 64", "1817–19"],
    ["op66", "Six Songs", "Op. 66", "1806–18"],
    ["op71", "Six Songs", "Op. 71", "1802–19"],
    ["op80", "Six Songs", "Op. 80", "1818–21"],
    ["scottish", "Ten Scottish National Songs, accompaniments for flute, violin, cello and piano", "J. 295–304", "1825", "", "folk"],
    ["kerze", "Die Kerze", "J. 27", "1802"],
    ["entfliehet", "Entfliehet schnell von mir", "J. 38", "1803"],
    ["hingesunken", "Ich sah sie hingesunken", "J. 41", "1804"],
    ["sendschreiben", "Komisches musikalisches Sendschreiben", "J. 60", "1808"],
    ["ruinen", "Romanze (“Die Ruinen”)", "J. 71", "1809"],
    ["trinklied", "Trinklied", "J. 80", "1809"],
    ["neuelied", "Das neue Lied", "J. 92", "1810"],
    ["wiedersehen", "Romanze (“Wiedersehen”)", "J. 129", "1812"],
    ["konig", "Romance “Ein König einst gefangen sass”, for voice and guitar", "J. 195", "1816"],
    ["leiseweht", "Romance “Leise weht es”", "J. 223", "1818"],
    ["frausonne", "Sei gegrüsst, Frau Sonne, mir", "J. 225", "1818"],
    ["solfeges", "Four solfèges", "J. Anh. 67–70", "1818"],
    ["lichtimtale", "Das Licht im Tale", "J. 286", "1822"],
    ["elleetait", "Romance “Elle était simple et gentilette”", "J. 292", "1824"],
    ["nurmahal", "Gesang der Nurmahal (“From Chindara's warbling fount I come”)", "J. 308", "1826"]
  ]]
]);
