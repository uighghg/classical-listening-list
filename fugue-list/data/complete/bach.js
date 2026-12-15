// Johann Sebastian Bach: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Johann_Sebastian_Bach
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "matthew") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("bach", [
  ["Passions and oratorios", "chor", "sacred", [
    ["matthew", "St Matthew Passion", "BWV 244", "1727"],
    ["john", "St John Passion", "BWV 245", "1724"],
    ["xmas", "Christmas Oratorio", "BWV 248", "1734"],
    ["bwv249", "Easter Oratorio (“Kommt, eilet und laufet”)", "BWV 249", "1725"],
    ["bwv11", "Ascension Oratorio (“Lobet Gott in seinen Reichen”)", "BWV 11", "1735"],
    ["bwv247", "St Mark Passion (music lost)", "BWV 247", "1731"]
  ]],
  ["Masses and Magnificat", "chor", "sacred", [
    ["bminor", "Mass in B minor", "BWV 232", "1733–49"],
    ["magnificat", "Magnificat in D", "BWV 243", "1733"],
    ["missae", "Missae breves (“Lutheran Masses”) in F major, A major, G minor and G major", "BWV 233–236", "c. 1738"]
  ]],
  ["Sacred cantatas", "chor", "sacred", [
    ["bwv4", "Cantata “Christ lag in Todes Banden”", "BWV 4", "c. 1707"],
    ["bwv106", "Cantata “Gottes Zeit ist die allerbeste Zeit” (Actus tragicus)", "BWV 106", "c. 1707"],
    ["bwv140", "Cantata “Wachet auf, ruft uns die Stimme”", "BWV 140", "1731"],
    ["bwv147", "Cantata “Herz und Mund und Tat und Leben”", "BWV 147", "1723"],
    ["bwv131", "Cantata “Aus der Tiefe rufe ich, Herr, zu dir”", "BWV 131", "1707"],
    ["bwv150", "Cantata “Nach dir, Herr, verlanget mich”", "BWV 150", "c. 1707"],
    ["bwv71", "Cantata “Gott ist mein König”", "BWV 71", "1708"],
    ["bwv12", "Cantata “Weinen, Klagen, Sorgen, Zagen”", "BWV 12", "1714"],
    ["bwv21", "Cantata “Ich hatte viel Bekümmernis”", "BWV 21", "1714"],
    ["bwv61", "Cantata “Nun komm, der Heiden Heiland”", "BWV 61", "1714"],
    ["bwv10", "Cantata “Meine Seel erhebt den Herren” (“German Magnificat”)", "BWV 10", "1724"],
    ["bwv78", "Cantata “Jesu, der du meine Seele”", "BWV 78", "1724"],
    ["bwv80", "Cantata “Ein feste Burg ist unser Gott”", "BWV 80", "c. 1729–35"],
    ["bwv29", "Cantata “Wir danken dir, Gott, wir danken dir”", "BWV 29", "1731"]
  ]],
  ["Keyboard works", "key", "", [
    ["wtc1", "The Well-Tempered Clavier, Book I", "BWV 846–869", "1722"],
    ["wtc2", "The Well-Tempered Clavier, Book II", "BWV 870–893", "1742"],
    ["goldberg", "Goldberg Variations", "BWV 988", "1741"],
    ["chromatic", "Chromatic Fantasia and Fugue", "BWV 903", "c. 1720"],
    ["inventions", "Inventions and Sinfonias", "BWV 772–801", "1723"],
    ["toccatas", "Toccatas for harpsichord", "BWV 910–916", "c. 1705–14"],
    ["partitas", "Partitas for keyboard", "BWV 825–830", "1726–31"],
    ["english", "English Suites", "BWV 806–811", "c. 1715"],
    ["french", "French Suites", "BWV 812–817", "c. 1722"],
    ["italian", "Italian Concerto", "BWV 971", "1735"],
    ["bwv831", "Overture in the French style in B minor (“French Overture”)", "BWV 831", "1735", "", "baroquedance"],
    ["bwv992", "Capriccio in B♭ major (“On the Departure of a Beloved Brother”)", "BWV 992", "c. 1704", "", "programme"],
    ["bwv972", "Keyboard concertos after Vivaldi, Marcello and others", "BWV 972–987", "c. 1713–14"],
    ["amb", "Notebook for Anna Magdalena Bach", "", "1722–25"]
  ]],
  ["Organ works", "key", "", [
    ["toccata565", "Toccata and Fugue in D minor", "BWV 565", "c. 1704"],
    ["passacaglia", "Passacaglia and Fugue in C minor", "BWV 582", "c. 1710"],
    ["bwv542", "Fantasia and Fugue in G minor (“Great”)", "BWV 542", "c. 1720"],
    ["bwv543", "Prelude and Fugue in A minor", "BWV 543", "c. 1715"],
    ["bwv552", "Prelude and Fugue in E♭ (“St Anne”)", "BWV 552", "1739"],
    ["bwv578", "Fugue in G minor (“Little”)", "BWV 578", "c. 1707"],
    ["bwv564", "Toccata, Adagio and Fugue in C major", "BWV 564", "", "", "fugue"],
    ["bwv538", "Toccata and Fugue in D minor (“Dorian”)", "BWV 538", "", "", "fugue"],
    ["bwv532", "Prelude and Fugue in D major", "BWV 532", "", "", "fugue"],
    ["bwv548", "Prelude and Fugue in E minor (“Wedge”)", "BWV 548", "", "", "fugue"],
    ["bwv572", "Fantasia in G major (“Pièce d'orgue”)", "BWV 572", ""],
    ["trio", "Organ Trio Sonatas", "BWV 525–530", "c. 1730"],
    ["bwv592", "Organ concertos after Vivaldi and Prince Johann Ernst", "BWV 592–596", "c. 1713–14"],
    ["orgelbuchlein", "Orgelbüchlein", "BWV 599–644", "c. 1713–15"],
    ["leipzig", "Leipzig Chorales (“Great Eighteen”)", "BWV 651–668", "c. 1740s"],
    ["cu3", "Chorale preludes from Clavier-Übung III (“German Organ Mass”)", "BWV 669–689", "1739", "", "sacred"],
    ["schubler", "Schübler Chorales", "BWV 645–650", "c. 1748", "", "sacred"],
    ["neumeister", "Neumeister Chorales", "BWV 1090–1120", "", "", "sacred"],
    ["bwv766", "Chorale partitas on “Christ, der du bist der helle Tag”, “O Gott, du frommer Gott” and “Sei gegrüßet, Jesu gütig”", "BWV 766–768", "", "", "sacred variations"],
    ["vomhimmel", "Canonic Variations on “Vom Himmel hoch”", "BWV 769", "1747"]
  ]],
  ["Concertos", "conc", "", [
    ["brandenburg", "Brandenburg Concertos", "BWV 1046–1051", "1721"],
    ["vc", "Violin Concertos in A minor and E major", "BWV 1041–1042", "c. 1730"],
    ["double", "Concerto for Two Violins in D minor", "BWV 1043", "c. 1730"],
    ["bwv1052", "Keyboard Concerto in D minor", "BWV 1052", "c. 1738"],
    ["bwv1053", "Keyboard Concerto No. 2 in E major", "BWV 1053", "c. 1738"],
    ["bwv1054", "Keyboard Concerto No. 3 in D major", "BWV 1054", "c. 1738"],
    ["bwv1055", "Keyboard Concerto No. 4 in A major", "BWV 1055", "c. 1738"],
    ["bwv1056", "Keyboard Concerto No. 5 in F minor", "BWV 1056", "c. 1738"],
    ["bwv1057", "Keyboard Concerto No. 6 in F major", "BWV 1057", "c. 1738"],
    ["bwv1058", "Keyboard Concerto No. 7 in G minor", "BWV 1058", "c. 1738"],
    ["bwv1060", "Concertos for two harpsichords in C minor, C major and C minor", "BWV 1060–1062", ""],
    ["bwv1063", "Concertos for three harpsichords in D minor and C major", "BWV 1063–1064", ""],
    ["bwv1065", "Concerto for four harpsichords in A minor (after Vivaldi)", "BWV 1065", ""],
    ["bwv1044", "Triple Concerto in A minor for flute, violin and harpsichord", "BWV 1044", ""]
  ]],
  ["Orchestral suites", "orch", "", [
    ["suites", "Orchestral Suites", "BWV 1066–1069", "c. 1720s"],
    ["air", "Air from Orchestral Suite No. 3 in D major (“Air on the G String”)", "BWV 1068", "", "", "screen"]
  ]],
  ["Solo instrumental works", "inst", "", [
    ["violin", "Sonatas and Partitas for solo violin", "BWV 1001–1006", "1720"],
    ["chaconne", "Chaconne (Partita No. 2 in D minor)", "BWV 1004", "1720"],
    ["cello", "Cello Suites", "BWV 1007–1012", "c. 1720"],
    ["flute", "Partita in A minor for solo flute", "BWV 1013", "c. 1720"],
    ["lute", "Lute Suite in E minor", "BWV 996", "c. 1710"],
    ["bwv995", "Lute Suite in G minor", "BWV 995", "", "", "baroquedance"],
    ["bwv997", "Lute Suite in C minor", "BWV 997", "", "", "baroquedance"],
    ["bwv998", "Prelude, Fugue and Allegro in E♭ major", "BWV 998", "", "", "fugue"],
    ["bwv1006a", "Lute Suite in E major", "BWV 1006a", "", "", "baroquedance"]
  ]],
  ["Chamber music", "cham", "", [
    ["violinkey", "Sonatas for violin and harpsichord", "BWV 1014–1019", "c. 1720s"],
    ["gamba", "Sonatas for viola da gamba and harpsichord", "BWV 1027–1029", "c. 1730s"],
    ["flutesonatas", "Sonatas for flute and harpsichord or continuo", "BWV 1030–1035", ""]
  ]],
  ["Canons and late contrapuntal works", "key", "fugue", [
    ["aof", "The Art of Fugue", "BWV 1080", "c. 1742–50"],
    ["offering", "The Musical Offering", "BWV 1079", "1747"],
    ["goldcanons", "Fourteen Canons on the Goldberg Ground", "BWV 1087", "c. 1747"],
    ["bwv1076", "Canon triplex a 6", "BWV 1076", "", "cham"]
  ]],
  ["Solo cantatas", "song", "sacred", [
    ["bwv82", "Cantata “Ich habe genug”", "BWV 82", "1727"],
    ["bwv199", "Cantata “Mein Herze schwimmt im Blut”", "BWV 199", "1714"],
    ["bwv56", "Cantata “Ich will den Kreuzstab gerne tragen”", "BWV 56", "1726", "chor"],
    ["bwv170", "Cantata “Vergnügte Ruh, beliebte Seelenlust”", "BWV 170", "1726"],
    ["bwv51", "Cantata “Jauchzet Gott in allen Landen”", "BWV 51", "1730"]
  ]],
  ["Motets", "chor", "sacred", [
    ["bwv225", "Motet “Singet dem Herrn ein neues Lied”", "BWV 225", ""],
    ["bwv226", "Motet “Der Geist hilft unser Schwachheit auf”", "BWV 226", "1729", "", "lament"],
    ["bwv227", "Motet “Jesu, meine Freude”", "BWV 227", ""],
    ["bwv228", "Motet “Fürchte dich nicht, ich bin bei dir”", "BWV 228", ""],
    ["bwv229", "Motet “Komm, Jesu, komm”", "BWV 229", ""]
  ]],
  ["Secular cantatas", "chor", "", [
    ["coffee", "Coffee Cantata (“Schweigt stille, plaudert nicht”)", "BWV 211", "c. 1734"],
    ["bwv208", "Hunting Cantata (“Was mir behagt, ist nur die muntre Jagd”)", "BWV 208", "1713"],
    ["bwv202", "Wedding Cantata (“Weichet nur, betrübte Schatten”)", "BWV 202", "", "song"],
    ["bwv198", "Trauer-Ode (“Laß, Fürstin, laß noch einen Strahl”)", "BWV 198", "1727", "", "lament"],
    ["bwv201", "Cantata “Geschwinde, ihr wirbelnden Winde” (“The Contest between Phoebus and Pan”)", "BWV 201", "1729"],
    ["bwv212", "Peasant Cantata (“Mer hahn en neue Oberkeet”)", "BWV 212", "1742", "", "folk"]
  ]],
  ["Songs", "song", "sacred", [
    ["schemelli", "Sacred songs from Schemelli's Musicalisches Gesang-Buch", "BWV 439–507", "1736"]
  ]]
]);
