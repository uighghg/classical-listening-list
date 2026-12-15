// Georg Philipp Telemann: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Georg_Philipp_Telemann (redirects to https://en.wikipedia.org/wiki/Georg_Philipp_Telemann, "Partial list of works")
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "wasser") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("telemann", [
  ["Orchestral suites and symphonies", "orch", "baroquedance", [
    ["wasser", "Wassermusik (Hamburger Ebb' und Flut)", "TWV 55:C3", "1723"],
    ["nations", "Ouverture des nations anciens et modernes in G major", "TWV 55:G4", "", "", "folk"],
    ["alster", "Ouverture in F major (“Alster Echo”)", "TWV 55:F11", "", "", "programme nature"],
    ["recsuite", "Suite in A minor for recorder and strings", "TWV 55:a2", "", "conc"],
    ["gambasuite", "Concert Suite in D major for viola da gamba and strings", "TWV 55:D6", "", "conc"],
    ["grillen", "Grillen-Symphonie", "TWV 50:1", "", "", "-baroquedance"]
  ]],
  ["Concertos", "conc", "", [
    ["viola", "Viola Concerto in G", "TWV 51:G9", "c. 1720"],
    ["relinge", "Violin Concerto in A major (“Die Relinge”)", "TWV 51:A4", "", "", "nature"],
    ["vn3f", "Concerto for Three Violins in F major", "TWV 53:F1", "1733"],
    ["va2g", "Concerto for Two Violas in G major", "TWV 52:G3", ""],
    ["hn2d", "Concerto for Two Horns in D major", "TWV 52:D1", ""],
    ["hnd", "Horn Concerto in D major", "TWV 51:D8", ""],
    ["tptd", "Trumpet Concerto in D major", "TWV 51:D7", ""],
    ["tpt3d", "Concerto for Three Trumpets in D major", "TWV 54:D4", ""],
    ["chal2c", "Concerto for Two Chalumeaux in C major", "TWV 52:C1", ""],
    ["chal2d", "Concerto for Two Chalumeaux in D minor", "TWV 52:d1", ""],
    ["obc", "Oboe Concerto in C minor", "TWV 51:c1", ""],
    ["recbsn", "Concerto for Recorder and Bassoon in F major", "TWV 52:F1", ""],
    ["recc", "Recorder Concerto in C major", "TWV 51:C1", ""],
    ["recf", "Recorder Concerto in F major", "TWV 51:F1", ""],
    ["recgamba", "Concerto for Recorder and Viola da Gamba in A minor", "TWV 52:a1", ""],
    ["rec2a", "Concerto for Two Recorders in A minor", "TWV 52:a2", ""],
    ["fld", "Flute Concerto in D major", "TWV 51:D2", ""]
  ]],
  ["Chamber music", "cham", "", [
    ["tafel", "Tafelmusik (Musique de table)", "TWV 55", "1733"],
    ["paris", "Paris Quartets", "", "1730/1738"],
    ["musikmeister", "Der getreue Musikmeister", "", "1728"],
    ["spirituosa", "Sinfonia spirituosa in D major", "TWV 44:1", ""],
    ["vn4", "Four Concertos for Four Violins", "TWV 40:201–204", ""],
    ["sansbasse", "Sonates sans basse", "TWV 40:101–106", ""],
    ["canonic", "Six Canonic Sonatas", "TWV 40:118–123", "", "", "fugue"],
    ["flhpd", "Six Concertos for Flute and Harpsichord", "TWV 42", ""],
    ["methodical", "Methodical Sonatas", "", ""]
  ]],
  ["Sonatas", "cham", "", [
    ["frankfurt", "Six Violin Sonatas (“Frankfurt Sonatas”)", "", "1715"],
    ["chiesa", "Sonata da chiesa in G minor", "TWV 41:g5", ""],
    ["oba", "Oboe Sonata in A minor", "TWV 41:a3", ""],
    ["bsnf", "Bassoon Sonata in F minor", "TWV 41:f1", "1728"]
  ]],
  ["Solo fantasias", "inst", "", [
    ["fantasias", "Twelve Fantasias for solo flute", "TWV 40:2–13", "1733"],
    ["vnfant", "Twelve Fantasias for solo violin", "TWV 40:14–25", ""],
    ["gambafant", "Twelve Fantasias for solo viola da gamba", "TWV 40:26–37", ""]
  ]],
  ["Passions and oratorios", "chor", "sacred", [
    ["brockes", "Brockes Passion", "", "1716"],
    ["todjesu", "Der Tod Jesu", "TWV 5:6", "1755"],
    ["reformation", "Reformations-Oratorium (“Holder Friede, heilger Glaube”)", "TWV 13:18", "1755"],
    ["auferstehung", "Die Auferstehung und Himmelfahrt Jesu", "TWV 6:6", "1760"],
    ["gericht", "Der Tag des Gerichts", "TWV 6:8", "1761–62"],
    ["donnerode", "Die Donner-Ode", "TWV 6:3a–b", ""],
    ["daniel", "Der aus der Löwengrube errettete Daniel", "", "1731"]
  ]],
  ["Cantatas and motets", "chor", "sacred", [
    ["cycle1716", "Cantata cycle 1716–1717", "", "1716–17"],
    ["harmonischer", "Harmonischer Gottes-Dienst", "", "", "song"],
    ["gottman", "Gott, man lobet dich in der Stille", "TWV 14:12", "1763"],
    ["festeburg", "Ein feste Burg ist unser Gott", "TWV 8:7", ""],
    ["jauchzet", "Jauchzet dem Herrn, alle Welt", "TWV 8:10", ""],
    ["tageszeiten", "Die Tageszeiten", "", "1757", "", "-sacred nature"],
    ["ino", "Ino", "", "1765", "song", "-sacred"]
  ]],
  ["Operas", "opera", "opera", [
    ["germanicus", "Germanicus", "", ""],
    ["pimpinone", "Pimpinone", "", ""],
    ["orpheus", "Orpheus", "", ""],
    ["miriways", "Miriways", "", ""],
    ["donquichotte", "Don Quichotte auf der Hochzeit des Comacho", "", ""]
  ]],
  ["Keyboard and organ works", "key", "", [
    ["kbfant", "Thirty-six Fantasias for keyboard", "TWV 33:1–36", ""],
    ["kbov", "Six Overtures for keyboard", "TWV 32:5–10", ""],
    ["lightfugues", "Six Light Fugues with Small Fresh Additions", "TWV 30:21–26", "", "", "fugue"],
    ["littlefugues", "Twenty Little Fugues", "TWV 30:1–20", "", "", "fugue"],
    ["chorales", "Forty-eight Chorale Preludes for organ", "TWV 31:1–48", "", "", "sacred"]
  ]],
  ["Occasional and funeral music", "chor", "", [
    ["admiralitat", "Hamburger Admiralitätsmusik", "TWV 24:1", ""],
    ["kapitan", "Hamburgische Kapitänsmusik", "TWV 15", ""],
    ["karl7", "Trauermusik for Emperor Karl VII", "TWV 4:13", "1745", "", "lament"],
    ["sillem", "Trauermusik for Garlieb Sillem (“Schwanengesang”)", "TWV 4:6", "", "", "lament"]
  ]]
]);
