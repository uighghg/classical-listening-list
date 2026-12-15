// Heinrich Schütz: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Heinrich_Sch%C3%BCtz , https://en.wikipedia.org/wiki/Heinrich_Sch%C3%BCtz
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Catalogue numbers are Schütz-Werke-Verzeichnis (SWV); "" where the source gives none. Lost works are marked in the title.
// Dates: the Italian Madrigals (1611) and the Luke (1665) and John (1666) Passions are dated from the main Schütz article;
// the list page gives 1614 for the madrigals and no date for SWV 480–481.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "matthaus") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("schutz", [
  ["Passions and histories", "chor", "sacred", [
    ["matthaus", "Matthäus-Passion", "SWV 479", "1666"],
    ["lukas", "Lukas-Passion (St Luke Passion)", "SWV 480", "1665"],
    ["johannes", "Johannes-Passion (St John Passion)", "SWV 481", "1666"],
    ["auferstehung", "Historia der Auferstehung Jesu Christi (Resurrection Story)", "SWV 50", "1623"],
    ["weihnacht", "Weihnachtshistorie: Die Geburt unsers Herren Jesu Christi (Christmas Story)", "SWV 435", "1664"],
    ["siebenworte", "Die sieben Worte Jesu Christi am Kreuz (The Seven Last Words)", "SWV 478", ""]
  ]],
  ["Sacred collections", "chor", "sacred", [
    ["psalmen", "Psalmen Davids", "SWV 22–47", "1619"],
    ["cantiones", "Cantiones sacrae", "SWV 53–93", "1625"],
    ["becker", "Becker Psalter (revised 1661)", "SWV 97–256", "1628"],
    ["symsac1", "Symphoniae sacrae I", "SWV 257–276", "1629"],
    ["kgk1", "Kleine geistliche Konzerte I", "SWV 282–305", "1636"],
    ["kgk2", "Kleine geistliche Konzerte II", "SWV 306–337", "1639"],
    ["symsac2", "Symphoniae sacrae II", "SWV 341–367", "1647"],
    ["chormusik", "Geistliche Chormusik", "SWV 369–397", "1648"],
    ["symsac3", "Symphoniae sacrae III", "SWV 398–418", "1650"],
    ["gesange12", "Zwölf geistliche Gesänge", "SWV 420–431", "1657"],
    ["schwanengesang", "Schwanengesang (“Opus ultimum”)", "SWV 482–494", "1671"]
  ]],
  ["Psalms and motets", "chor", "sacred", [
    ["swv22", "Der Herr sprach zu meinem Herren (Psalm 110; Psalmen Davids)", "SWV 22", "1619"],
    ["swv36", "Jauchzet dem Herren, alle Welt (Psalm 100; Psalmen Davids)", "SWV 36", "1619"],
    ["swv38", "Alleluja! Lobet den Herren (Psalm 150; Psalmen Davids)", "SWV 38", "1619"],
    ["swv41", "Nun lob, mein Seel, den Herren (canzon; Psalmen Davids)", "SWV 41", "1619"],
    ["swv48", "Siehe, wie fein und lieblich ist's (Psalm 133)", "SWV 48", "1619"],
    ["swv53", "O bone, o dulcis, o benigne Jesu (Cantiones sacrae)", "SWV 53", "1625"],
    ["swv372", "Verleih uns Frieden genädiglich (Geistliche Chormusik)", "SWV 372", "1648"],
    ["swv378", "Die mit Tränen säen werden mit Freuden ernten (Geistliche Chormusik)", "SWV 378", "1648"],
    ["swv380", "Also hat Gott die Welt geliebt (Geistliche Chormusik)", "SWV 380", "1648"],
    ["swv391", "Selig sind die Toten (Geistliche Chormusik)", "SWV 391", "1648"],
    ["swv397", "Du Schalksknecht (Geistliche Chormusik)", "SWV 397", "1648"],
    ["swv494", "Meine Seele erhebt den Herren (“Deutsches Magnificat”; Schwanengesang)", "SWV 494", "1671"]
  ]],
  ["Sacred concertos", "chor", "sacred", [
    ["saul", "Saul, Saul, was verfolgst du mich", "SWV 415", "1650"],
    ["swv265", "O quam tu pulchra es, amica mea (Symphoniae sacrae I)", "SWV 265", "1629"],
    ["swv269", "Fili mi, Absalon (Symphoniae sacrae I)", "SWV 269", "1629", "song", "lament"],
    ["swv285", "O süßer, o freundlicher, o gütiger Herr Jesu Christe (Kleine geistliche Konzerte I)", "SWV 285", "1636"],
    ["swv301", "Nun komm, der Heiden Heiland (Kleine geistliche Konzerte I)", "SWV 301", "1636"],
    ["swv315", "Hodie Christus natus est (Kleine geistliche Konzerte II)", "SWV 315", "1639"],
    ["swv344", "Meine Seele erhebt den Herren (Magnificat; Symphoniae sacrae II)", "SWV 344", "1647"],
    ["swv356", "Es steh Gott auf (Symphoniae sacrae II)", "SWV 356", "1647"],
    ["swv398", "Der Herr ist mein Hirt (Psalm 23; Symphoniae sacrae III)", "SWV 398", "1650"],
    ["swv401", "Mein Sohn, warum hast du uns das getan (dialogue; Symphoniae sacrae III)", "SWV 401", "1650"],
    ["swv418", "Nun danket alle Gott (Symphoniae sacrae III)", "SWV 418", "1650"],
    ["swv443", "Weib, was weinest du (Easter dialogue)", "SWV 443", ""],
    ["swv445", "Ach bleib mit deiner Gnade (doubtful)", "SWV 445", ""],
    ["swv448", "Gelobet seist du, Herr (Gesang der dreyer Menner im feurig Ofen)", "SWV 448", ""],
    ["swv465", "Da pacem Domine", "SWV 465", ""],
    ["swv468", "Magnificat anima mea", "SWV 468", ""],
    ["swv470", "Christ ist erstanden", "SWV 470", ""]
  ]],
  ["Funeral music", "chor", "sacred lament", [
    ["exequien", "Musikalische Exequien", "SWV 279–281", "1636"],
    ["swv52", "Kläglicher Abschied von der Churfürstlichen Grufft zu Freybergk (“Grimmige Gruft”)", "SWV 52", "1622–23", "", "-sacred"],
    ["swv94", "De vitae fugacitate (“Ich hab mein Sach Gott heimgestellt”)", "SWV 94", "1625"],
    ["swv95", "Ultima verba psalmi 23 (“Gutes und Barmherzigkeit”)", "SWV 95", "1625"],
    ["swv277", "Das ist je gewißlich wahr (funeral motet for Johann Hermann Schein)", "SWV 277", "1630"],
    ["swv419", "O meine Seel, warum bist du betrübet (Trauer-Lied)", "SWV 419", "1652"],
    ["swv432", "Canticum B. Simeonis: Herr, nun lässest du deinen Diener (funeral music for Elector John George I)", "SWV 432–433", "1657"],
    ["swv501", "Mit dem Amphion zwar mein Orgel und mein Harfe (Klag-Lied on the death of Magdalena Schütz)", "SWV 501", "1625", "song", "-sacred"]
  ]],
  ["Wedding and ceremonial works", "chor", "", [
    ["swv20", "Wohl dem, der ein tugendsam Weib hat (wedding concerto)", "SWV 20", "1618", "", "sacred"],
    ["swv21", "Haus und Güter erbet man von Eltern (wedding concerto)", "SWV 21", "1618", "", "sacred"],
    ["swv49", "En novus Elysiis (Syncharma musicum)", "SWV 49", "1621"]
  ]],
  ["Madrigals and secular songs", "song", "", [
    ["madrigals", "Il primo libro de madrigali (Italian Madrigals), for five voices", "SWV 1–19", "1611"],
    ["swv438", "Die Erde trinkt für sich (madrigal on Opitz)", "SWV 438", ""],
    ["swv440", "Güldne Haare, gleich Aurore (canzonetta)", "SWV 440", ""]
  ]],
  ["Stage works (lost)", "opera", "opera", [
    ["dafne", "Dafne (lost)", "", "1627"],
    ["orpheus", "Orpheus und Eurydike, ballet (lost)", "", "1638", "", "ballet -opera"],
    ["paris", "Paris und Helena, Sing-Ballet (lost)", "", "", "", "ballet -opera"]
  ]]
]);
