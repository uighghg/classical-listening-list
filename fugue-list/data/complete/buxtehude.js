// Dieterich Buxtehude: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Dieterich_Buxtehude
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Catalogue numbers are Buxtehude-Werke-Verzeichnis (BuxWV). The list page gives no composition dates, so years are blank
// except for the two published sonata sets (Op. 1 c. 1694, Op. 2 1696) and the curated works. Lost and doubtful works are marked in the title.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "membra") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("buxtehude", [
  ["Praeludia, toccatas and fugues", "key", "", [
    ["praeludium149", "Praeludium in G minor", "BuxWV 149", "c. 1680s"],
    ["prelude137", "Prelude in C", "BuxWV 137", "c. 1690"],
    ["bux136", "Praeludium (with 3 Fugues) in C", "BuxWV 136", "", "", "fugue"],
    ["bux139", "Praeludium (with 3 Fugues) in D", "BuxWV 139", "", "", "fugue"],
    ["bux140", "Praeludium (with 2 Fugues) in D minor", "BuxWV 140", "", "", "fugue"],
    ["bux142", "Praeludium (with 3 Fugues) in E minor", "BuxWV 142", "", "", "fugue"],
    ["bux150", "Praeludium (with 4 Fugues) in G minor", "BuxWV 150", "", "", "fugue"],
    ["bux152", "Praeludium in A minor (Phrygian mode)", "BuxWV 152", ""],
    ["bux155", "Toccata (with Fugal Sections) in D minor", "BuxWV 155", "", "", "fugue"],
    ["bux157", "Toccata and Fugue in F", "BuxWV 157", "", "", "fugue"],
    ["bux174", "Fugue in C (“Gigue”) for harpsichord", "BuxWV 174", "", "", "fugue"]
  ]],
  ["Chaconnes and passacaglias", "key", "variations", [
    ["passacaglia", "Passacaglia in D minor", "BuxWV 161", "c. 1690"],
    ["ciaccona", "Ciaccona in E minor", "BuxWV 160", "c. 1690"],
    ["bux159", "Chaconne in C minor", "BuxWV 159", ""]
  ]],
  ["Chorale preludes and fantasias", "key", "sacred", [
    ["bux179", "Auf meinen lieben Gott (chorale suite)", "BuxWV 179", "", "", "variations baroquedance"],
    ["bux184", "Ein feste Burg ist unser Gott", "BuxWV 184", ""],
    ["bux186", "Es ist das Heil uns kommen her", "BuxWV 186", ""],
    ["bux188", "Gelobet seist du, Jesu Christ (chorale fantasia)", "BuxWV 188", ""],
    ["bux191", "Herr Christ, der einig Gotts Sohn", "BuxWV 191", ""],
    ["bux198", "Jesus Christus, unser Heiland, der den Tod überwand", "BuxWV 198", ""],
    ["bux199", "Komm, Heiliger Geist, Herre Gott", "BuxWV 199", ""],
    ["bux203", "Magnificat primi toni in D minor (fantasia)", "BuxWV 203", ""],
    ["bux208", "Nun bitten wir den heiligen Geist", "BuxWV 208", ""],
    ["bux210", "Nun freut euch, lieben Christen g'mein (chorale fantasia)", "BuxWV 210", ""],
    ["bux211", "Nun komm, der Heiden Heiland", "BuxWV 211", ""],
    ["bux212", "Nun lob, mein Seel, den Herren (chorale fantasia)", "BuxWV 212", ""],
    ["bux218", "Te Deum laudamus (fantasia in 5 sections)", "BuxWV 218", ""],
    ["bux219", "Vater unser im Himmelreich", "BuxWV 219", ""],
    ["bux223", "Wie schön leuchtet der Morgenstern (chorale fantasia)", "BuxWV 223", ""]
  ]],
  ["Cantatas", "chor", "sacred", [
    ["membra", "Membra Jesu nostri", "BuxWV 75", "1680"],
    ["bux15", "Der Herr ist mit mir", "BuxWV 15", ""],
    ["bux52", "In dulci jubilo", "BuxWV 52", ""],
    ["bux76a", "Fried- und Freudenreiche Hinfarth: Mit Fried und Freud", "BuxWV 76a", "", "", "lament"],
    ["bux76b", "Fried- und Freudenreiche Hinfarth: Klag-Lied", "BuxWV 76b", "", "song", "lament"],
    ["bux96", "Schwinget euch himmelan, Herzen und Sinnen (“Lübeck-Kantate”)", "BuxWV 96", ""],
    ["bux102", "Wär Gott nicht mit uns diese Zeit", "BuxWV 102", ""],
    ["bux27", "Erhalt uns, Herr, bei deinem Wort", "BuxWV 27", ""],
    ["bux41", "Herzlich lieb hab ich dich, o Herr", "BuxWV 41", ""],
    ["bux43", "Heut triumphieret Gottes Sohn", "BuxWV 43", ""],
    ["bux60", "Jesu meine Freude, meines Herzens Weide", "BuxWV 60", ""],
    ["bux100", "Wachet auf, ruft uns die Stimme", "BuxWV 100", ""],
    ["bux109", "Wie soll ich dich empfangen", "BuxWV 109", ""],
    ["bux13", "Das neugeborne Kindelein, das herzeliebe Jesulein", "BuxWV 13", ""],
    ["bux12", "Cantate Domino canticum novum", "BuxWV 12", ""],
    ["bux17", "Dixit Dominus Domino meo", "BuxWV 17", ""],
    ["bux64", "Jubilate Domino, omnis terra", "BuxWV 64", "", "song"],
    ["bux98", "Singet dem Herren ein neues Lied", "BuxWV 98", "", "song"],
    ["bux38", "Herr, wenn ich nur dich hab", "BuxWV 38", "", "song"]
  ]],
  ["Masses and motets", "chor", "sacred", [
    ["bux114", "Missa brevis", "BuxWV 114", ""],
    ["bux113", "Benedicam Dominum in omni tempore", "BuxWV 113", ""],
    ["buxanh1", "Magnificat anima mea Domine (doubtful)", "BuxWV Anh. 1", ""]
  ]],
  ["Oratorios and Abendmusiken", "chor", "sacred", [
    ["buxanh3", "Das jüngste Gericht (doubtful)", "BuxWV Anh. 3", ""],
    ["bux128", "Die Hochzeit des Lammes (lost)", "BuxWV 128", ""]
  ]],
  ["Harpsichord suites and variations", "key", "", [
    ["suites", "Nineteen Suites for harpsichord", "BuxWV 226–244", "", "", "baroquedance"],
    ["bux250", "Aria “La Capricciosa” (Theme and 32 Variations) in G major", "BuxWV 250", "", "", "variations"],
    ["bux247", "Aria “More Palatino” (Theme and 12 Variations) in C major", "BuxWV 247", "", "", "variations"],
    ["bux248", "Aria “Rofilis” (Theme and 3 Variations) in D minor", "BuxWV 248", "", "", "variations"],
    ["bux245", "Courante zimble with 8 variations in A minor", "BuxWV 245", "", "", "variations"]
  ]],
  ["Chamber sonatas", "cham", "", [
    ["op1", "Seven Sonatas, Op. 1, for violin, viola da gamba and continuo", "BuxWV 252–258", "c. 1694"],
    ["op2", "Seven Sonatas, Op. 2, for violin, viola da gamba and continuo", "BuxWV 259–265", "1696"],
    ["bux266", "Sonata in C major for 2 violins, viola da gamba and basso continuo", "BuxWV 266", ""],
    ["bux267", "Sonata in D major for viola da gamba, violone and basso continuo", "BuxWV 267", ""]
  ]]
]);
