// Antonio Vivaldi: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Antonio_Vivaldi
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "seasons") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("vivaldi", [
  ["Concerto sets", "conc", "", [
    ["estro", "L'estro armonico", "Op. 3", "1711"],
    ["op4", "La stravaganza", "Op. 4", "c. 1714"],
    ["op6", "Six Violin Concertos", "Op. 6", "1716–21"],
    ["op7", "Twelve Concertos", "Op. 7", "1716–17"],
    ["seasons", "The Four Seasons", "Op. 8", "1725"],
    ["op9", "La cetra", "Op. 9", "1727"],
    ["op10", "Six Flute Concertos", "Op. 10", "c. 1728"],
    ["op11", "Six Concertos", "Op. 11", "1729"],
    ["op12", "Six Violin Concertos", "Op. 12", "1729"]
  ]],
  ["Concertos", "conc", "", [
    ["op3n6", "Violin Concerto in A minor", "Op. 3 No. 6, RV 356", "1711"],
    ["op3n8", "Concerto for Two Violins in A minor", "Op. 3 No. 8, RV 522", "1711"],
    ["op3n10", "Concerto for Four Violins in B minor", "Op. 3 No. 10, RV 580", "1711"],
    ["op8n5", "Violin Concerto in E♭ major (“La tempesta di mare”)", "Op. 8 No. 5, RV 253", "1725", "", "programme nature"],
    ["op8n6", "Violin Concerto in C major (“Il piacere”)", "Op. 8 No. 6, RV 180", "1725"],
    ["op8n10", "Violin Concerto in B♭ major (“La caccia”)", "Op. 8 No. 10, RV 362", "1725", "", "programme"],
    ["op10n1", "Flute Concerto in F major (“La tempesta di mare”)", "Op. 10 No. 1, RV 433", "c. 1728", "", "programme nature"],
    ["op10n2", "Flute Concerto in G minor (“La notte”)", "Op. 10 No. 2, RV 439", "c. 1728", "", "programme nature"],
    ["op10n3", "Flute Concerto in D major (“Il gardellino”)", "Op. 10 No. 3, RV 428", "c. 1728", "", "programme nature"],
    ["op11n2", "Violin Concerto in E minor (“Il favorito”)", "Op. 11 No. 2, RV 277", "1729"],
    ["lute", "Lute Concerto in D", "RV 93", "c. 1730"],
    ["rv95", "Chamber Concerto in D major (“La pastorella”)", "RV 95", "", "cham"],
    ["rv199", "Violin Concerto in C minor (“Il sospetto”)", "RV 199", ""],
    ["rv208", "Violin Concerto in D major (“Grosso Mogul”)", "RV 208", ""],
    ["rv212", "Violin Concerto in D major (“Fatto per la solennità della Lingua di S. Antonio in Padua”)", "RV 212", ""],
    ["rv270", "Violin Concerto in E major (“Il riposo – per il Natale”)", "RV 270", ""],
    ["rv271", "Violin Concerto in E major (“L'amoroso”)", "RV 271", ""],
    ["rv425", "Mandolin Concerto in C major", "RV 425", ""],
    ["rv431a", "Flute Concerto in D minor (“Il Gran Mogol”)", "RV 431a", ""],
    ["rv443", "Flautino Concerto in C major", "RV 443", ""],
    ["rv501", "Bassoon Concerto in B♭ major (“La notte”)", "RV 501", "", "", "programme nature"],
    ["rv531", "Concerto for Two Cellos in G minor", "RV 531", ""],
    ["rv532", "Concerto for Two Mandolins in G major", "RV 532", ""],
    ["rv537", "Concerto for Two Trumpets in C major", "RV 537", ""],
    ["rv559", "Concerto in C major for Two Oboes and Two Clarinets", "RV 559", ""]
  ]],
  ["Sacred choral works", "chor", "sacred", [
    ["gloria", "Gloria", "RV 589", "c. 1715"],
    ["rv588", "Gloria in D major", "RV 588", ""],
    ["rv587", "Kyrie in G minor", "RV 587", ""],
    ["rv591", "Credo in E minor", "RV 591", ""],
    ["rv595", "Dixit Dominus in D major", "RV 595", ""],
    ["rv597", "Beatus vir in C major", "RV 597", ""],
    ["rv610", "Magnificat in G minor", "RV 610", ""],
    ["juditha", "Juditha triumphans", "RV 644", "1716"]
  ]],
  ["Sacred works for solo voice", "song", "sacred", [
    ["stabat", "Stabat Mater", "RV 621", "1712"],
    ["nisi", "Nisi Dominus", "RV 608", "c. 1715"],
    ["rv626", "In furore iustissimae irae", "RV 626", ""],
    ["rv630", "Nulla in mundo pax sincera", "RV 630", ""]
  ]],
  ["Operas", "opera", "opera", [
    ["ottone", "Ottone in villa", "RV 729", "1713"],
    ["arsilda", "Arsilda, regina di Ponto", "RV 700", "1716"],
    ["titomanlio", "Tito Manlio", "RV 738", "1719"],
    ["verita", "La verità in cimento", "RV 739", "1720"],
    ["giustino", "Giustino", "RV 717", "1724"],
    ["farnace", "Farnace", "RV 711", "1727"],
    ["orlando", "Orlando furioso", "RV 728", "1727"],
    ["motezuma", "Motezuma", "RV 723", "1733"],
    ["olimpiade", "L'Olimpiade", "RV 725", "1734"],
    ["tamerlano", "Il Tamerlano (Bajazet)", "RV 703", "1735"],
    ["griselda", "Griselda", "RV 718", "1735"],
    ["catone", "Catone in Utica", "RV 705", "1737"]
  ]],
  ["Sinfonias and string concertos", "orch", "", [
    ["rv129", "Concerto in D minor for strings (“Madrigalesco”)", "RV 129", ""],
    ["rv151", "Concerto in G major for strings (“Alla rustica”)", "RV 151", ""],
    ["rv169", "Sinfonia in B minor (“Al Santo Sepolcro”)", "RV 169", "", "", "sacred"]
  ]],
  ["Sonatas", "cham", "", [
    ["op1", "Twelve Trio Sonatas", "Op. 1", "1705"],
    ["folia", "La Folia (Trio Sonata in D minor)", "Op. 1 No. 12, RV 63", "1705"],
    ["op2", "Twelve Violin Sonatas", "Op. 2", "1709"],
    ["op5", "Six Violin Sonatas", "Op. 5", "1716"]
  ]],
  ["Serenatas and cantatas", "song", "", [
    ["rv684", "Cessate, omai cessate", "RV 684", ""],
    ["rv687", "La Gloria e Imeneo", "RV 687", ""],
    ["rv693", "La Senna festeggiante", "RV 693", ""]
  ]]
]);
