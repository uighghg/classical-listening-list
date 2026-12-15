// Richard Wagner: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Richard_Wagner
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "tristan") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Catalogue numbers are WWV (Wagner-Werk-Verzeichnis) numbers. Lost, unfinished and sketched works are marked in the title.
// Left out: stage and literary projects with no music (libretti and prose drafts only: Leubald, Die hohe Braut,
// Die Sarazenin, Die Bergwerke zu Falun, Friedrich I., Jesus of Nazareth, Achilleus, Wieland der Schmied, Die Sieger,
// Luther's Wedding, Ein Lustspiel in einem Akt, Eine Kapitulation), and WWV 46D–F, which the source describes in the
// same words as the Paris arrangements WWV 62D–F.
COMPLETE("wagner", [
  ["Operas", "opera", "opera", [
    ["wwv6", "Pastoral opera (lost)", "WWV 6", "c. 1830"],
    ["hochzeit", "Die Hochzeit (unfinished)", "WWV 31", "1832–33"],
    ["feen", "Die Feen", "WWV 32", "1833–34"],
    ["liebesverbot", "Das Liebesverbot, oder Die Novize von Palermo", "WWV 38", "1835–36"],
    ["mannerlist", "Männerlist größer als Frauenlist, oder Die glückliche Bärenfamilie (unfinished)", "WWV 48", "c. 1838"],
    ["rienzi", "Rienzi, der letzte der Tribunen", "WWV 49", "1837–40, rev. 1843–44, 1847"],
    ["hollander", "Der fliegende Holländer", "WWV 63", "1840–41"],
    ["tannhauser", "Tannhäuser und der Sängerkrieg auf Wartburg", "WWV 70", "1842–45"],
    ["lohengrin", "Lohengrin", "WWV 75", "1845–48"],
    ["ring", "Der Ring des Nibelungen", "WWV 86A–D", "1848–74"],
    ["rheingold", "Das Rheingold", "WWV 86A", "1851–54"],
    ["walkure", "Die Walküre", "WWV 86B", "1851–56"],
    ["siegfried", "Siegfried", "WWV 86C", "1851–71"],
    ["gotterdammerung", "Götterdämmerung", "WWV 86D", "1848–74"],
    ["tristan", "Tristan und Isolde", "WWV 90", "1854–59"],
    ["meistersinger", "Die Meistersinger von Nürnberg", "WWV 96", "1845–67"],
    ["parsifal", "Parsifal", "WWV 111", "1857–82"]
  ]],
  ["Orchestral works", "orch", "", [
    ["idyll", "Siegfried Idyll", "WWV 103", "1870"],
    ["wwv104", "Kaisermarsch", "WWV 104", "1871"],
    ["wwv97", "Huldigungsmarsch", "WWV 97", "1864, orch. 1871"],
    ["wwv110", "Großer Festmarsch for the centenary of the United States Declaration of Independence", "WWV 110", "1876"],
    ["wwv73", "Trauermusik on motifs from Weber's Euryanthe, for wind band", "WWV 73", "1844", "", "lament opera"],
    ["wwv91b", "Träume, for violin and chamber orchestra", "WWV 91B", "1857", "conc"],
    ["wwv25", "Two Entr'actes tragiques (No. 1 in D major, No. 2 in C minor)", "WWV 25", "c. 1832"],
    ["wwv13", "Orchestral work in E minor (fragment)", "WWV 13", "c. 1830"],
    ["wwv98", "Romeo und Julie (sketches)", "WWV 98", "1868"],
    ["wwv107", "Plans for overtures and symphonies (sketches)", "WWV 107", "1874–83"]
  ]],
  ["Overtures", "orch", "", [
    ["wwv59", "Eine Faust-Ouvertüre", "WWV 59", "1840, rev. 1855", "", "programme"],
    ["wwv20", "Concert Overture No. 1 in D minor", "WWV 20", "1831"],
    ["wwv27", "Concert Overture No. 2 in C major", "WWV 27", "1832"],
    ["wwv39", "Polonia, overture in C major", "WWV 39", "1836", "", "folk"],
    ["wwv42", "Rule Britannia, overture in D major", "WWV 42", "1837", "", "folk"],
    ["wwv24", "Overture in E minor and incidental music to Raupach's König Enzio (only the overture survives)", "WWV 24", "1832"],
    ["wwv37", "Overture and incidental music to Apel's Columbus (only the overture survives)", "WWV 37", "1834–35"],
    ["wwv10", "Overture in B♭ major (“Paukenschlag-Ouvertüre”, lost)", "WWV 10", "1830"],
    ["wwv11", "Politische Ouvertüre (lost)", "WWV 11", "c. 1830"],
    ["wwv12", "Overture to Schiller's Die Braut von Messina (lost)", "WWV 12", "1830"],
    ["wwv14", "Overture in C major (lost)", "WWV 14", "1830"],
    ["wwv17", "Overture in E♭ major (lost)", "WWV 17", "1831"]
  ]],
  ["Symphonies", "orch", "", [
    ["wwv29", "Symphony in C major", "WWV 29", "1832"],
    ["wwv35", "Symphony in E major (unfinished)", "WWV 35", "1834"],
    ["wwv78", "Symphonies (sketches)", "WWV 78", "1846–47"]
  ]],
  ["Songs", "song", "", [
    ["wesendonck", "Wesendonck Lieder", "WWV 91", "1857–58"],
    ["wwv15", "Seven Compositions on Goethe's Faust", "WWV 15", "1831"],
    ["wwv60", "Les deux grenadiers", "WWV 60", "1839–40"],
    ["wwv53", "Dors, mon enfant", "WWV 53", "1839"],
    ["wwv55", "Attente", "WWV 55", "1839"],
    ["wwv57", "Mignonne", "WWV 57", "1839"],
    ["wwv58", "Tout n'est qu'images fugitives (“Soupir”)", "WWV 58", "1839"],
    ["wwv54", "Extase (fragment)", "WWV 54", "1839"],
    ["wwv56", "La tombe dit à la rose (fragment)", "WWV 56", "1839"],
    ["wwv61", "Adieux de Marie Stuart", "WWV 61", "1840"],
    ["wwv50", "Der Tannenbaum", "WWV 50", "c. 1838"],
    ["wwv30", "Glockentöne (“Abendglocken”, lost)", "WWV 30", "1832"],
    ["wwv92", "Es ist bestimmt in Gottes Rat (draft)", "WWV 92", "c. 1858"],
    ["wwv105", "Der Worte viele sind gemacht", "WWV 105", "1871"],
    ["wwv7", "Songs (sketches)", "WWV 7", "1828–30"]
  ]],
  ["Piano works", "key", "", [
    ["wwv21", "Piano Sonata in B♭ major, Op. 1", "WWV 21", "1831"],
    ["wwv26", "Grand Sonata in A major", "WWV 26", "1832"],
    ["wwv22", "Fantasia in F♯ minor", "WWV 22", "1831"],
    ["wwv85", "Eine Sonate für das Album von Frau Mathilde Wesendonck", "WWV 85", "1853"],
    ["wwv93", "Elegy in A♭ major", "WWV 93", "c. 1858, rev. 1881", "", "lament"],
    ["wwv23a", "Polonaise", "WWV 23A", "1831–32", "", "polonaise"],
    ["wwv23b", "Polonaise for piano four hands", "WWV 23B", "1831–32", "", "polonaise"],
    ["wwv84", "Polka", "WWV 84", "1853", "", "polka"],
    ["wwv88", "Züricher Vielliebchen-Walzer", "WWV 88", "1854", "", "waltz"],
    ["wwv64", "Albumblatt for Ernst Benedikt Kietz (“Lied ohne Worte”)", "WWV 64", "c. 1840"],
    ["wwv94", "In the Album of Fürstin M.", "WWV 94", "1861"],
    ["wwv95", "Ankunft bei den schwarzen Schwänen", "WWV 95", "1861"],
    ["wwv108", "Albumblatt for Betty Schott", "WWV 108", "1875"],
    ["wwv2", "Piano Sonata in D minor (lost)", "WWV 2", "1829"],
    ["wwv5", "Piano Sonata in F minor (lost)", "WWV 5", "1829"],
    ["wwv16", "Sonata in B♭ major for piano four hands (lost)", "WWV 16", "1831"]
  ]],
  ["Choral works", "chor", "", [
    ["wwv69", "Das Liebesmahl der Apostel", "WWV 69", "1843", "", "sacred"],
    ["wwv72", "An Webers Grabe", "WWV 72", "1844", "", "lament"],
    ["wwv68a", "Festgesang “Der Tag erscheint”, for male chorus a cappella", "WWV 68A", "1843"],
    ["wwv68b", "Festgesang “Der Tag erscheint”, for male chorus and brass", "WWV 68B", "c. 1843"],
    ["wwv71", "Gruß seiner Treuen an Friedrich August", "WWV 71", "1844"],
    ["wwv44", "Folk hymn “Nicolay”", "WWV 44", "1837"],
    ["wwv51", "Gesang am Grabe (“Funeral Dirge”, lost)", "WWV 51", "1838–39", "", "lament"],
    ["wwv65", "“Descendons gaiement la courtille”, for Dumersan and Dupeuty's La descente de la courtille", "WWV 65", "c. 1841"],
    ["wwv36", "Incidental music for Schmale's Beim Antritt des neuen Jahres 1835", "WWV 36", "1834"],
    ["wwv41", "Incidental music to J. Singer's Die letzte Heidenverschwörung in Preußen (fragment, lost)", "WWV 41", "c. 1837"],
    ["wwv101", "Wahlspruch für die Deutsche Feuerwehr", "WWV 101", "1869"],
    ["wwv106", "Kinderkatechismus zu Kosels Geburtstag", "WWV 106", "1873"],
    ["wwv112", "Willkommen in Wahnfried, du heil'ger Christ", "WWV 112", "1877"],
    ["wwv113", "Ihr Kinder, geschwinde, geschwinde", "WWV 113", "c. 1880"]
  ]],
  ["Arias", "song", "", [
    ["wwv33", "New allegro for Aubry's aria “Wie ein schöner Frühlingsmorgen” in Marschner's Der Vampyr", "WWV 33", "1833", "", "opera"],
    ["wwv43", "“Sanfte Wehmut will sich regen”, bass aria for Carl Blum's Mary, Max und Michel", "WWV 43", "1837", "", "opera"],
    ["wwv52", "“Norma il predisse, o Druidi”, bass aria with male chorus for Bellini's Norma", "WWV 52", "1839", "", "opera"],
    ["wwv45", "Bass aria for Die Schweizer Familie (lost)", "WWV 45", "c. 1837", "", "opera"],
    ["wwv3", "Aria (lost)", "WWV 3", "1829"],
    ["wwv8", "Aria for soprano and orchestra (lost)", "WWV 8", "c. 1830"],
    ["wwv28", "Scene and Aria for soprano and orchestra (lost)", "WWV 28", "1832"]
  ]],
  ["Fugues", "chor", "fugue", [
    ["wwv19a", "Study fugue “Dein ist das Reich”", "WWV 19A", "1831–32", "", "sacred"],
    ["wwv19b", "Double fugue (no instrumentation or text)", "WWV 19B", "1831–32", "key"]
  ]],
  ["Chamber music", "cham", "", [
    ["sqd", "String Quartet in D major (lost)", "", "1829"]
  ]],
  ["Arrangements of other composers' works", "orch", "", [
    ["wwv18", "Piano reduction of Haydn's Symphony No. 103 in E♭ major (lost)", "WWV 18", "1831", "key"],
    ["wwv34", "Instrumentation of a cavatina from Bellini's Il pirata (lost)", "WWV 34", "1833", "song", "opera"],
    ["wwv46a", "Retouched orchestration of Bellini's Norma", "WWV 46A", "c. 1837", "opera", "opera"],
    ["wwv46b", "Cavatina (No. 18) from Meyerbeer's Robert der Teufel, transcribed for strings", "WWV 46B", "c. 1838", "", "opera"],
    ["wwv46c", "Hunting Chorus (No. 18) from Weber's Euryanthe, reorchestrated", "WWV 46C", "c. 1839", "chor", "opera"],
    ["wwv47", "Instrumentation of the duet “Li marinari” from Rossini's Les soirées musicales", "WWV 47", "c. 1838", "song"],
    ["wwv62a", "Suites for cornet à pistons on works by various composers (lost)", "WWV 62A", "c. 1840", "inst"],
    ["wwv62b", "Arrangements from Donizetti's La favorite", "WWV 62B", "c. 1840–42", "key", "opera"],
    ["wwv62c", "Herz's Grande Fantaisie sur La Romanesca, Op. 111, arranged for piano four hands", "WWV 62C", "c. 1840–42", "key"],
    ["wwv62d", "Arrangements from Halévy's Le guitarrero", "WWV 62D", "c. 1840–42", "key", "opera"],
    ["wwv62e", "Arrangements from Halévy's La reine de Chypre", "WWV 62E", "c. 1840–42", "key", "opera"],
    ["wwv62f", "Arrangements from Auber's Zanetta for flute quartet", "WWV 62F", "c. 1840–42", "cham", "opera"],
    ["wwv74", "Revised orchestration of Spontini's La vestale", "WWV 74", "c. 1844", "opera", "opera"],
    ["wwv77", "Arrangement of Gluck's Iphigénie en Aulide", "WWV 77", "c. 1846–47", "opera", "opera"],
    ["wwv87", "Concert ending (Konzertschluss) for the overture to Gluck's Iphigénie en Aulide", "WWV 87", "c. 1854", "", "opera"],
    ["wwv79", "Arrangement of Palestrina's Stabat mater", "WWV 79", "c. 1848", "chor", "sacred"],
    ["wwv83", "Arrangement of Mozart's Don Giovanni (lost)", "WWV 83", "1850", "opera", "opera"],
    ["wwv109", "Arrangement of Johann Strauss II's waltz Wein, Weib und Gesang", "WWV 109", "1875", "", "waltz"]
  ]]
]);
