// Vincenzo Bellini: works list. Source: https://en.wikipedia.org/wiki/Vincenzo_Bellini
// (https://en.wikipedia.org/wiki/List_of_compositions_by_Vincenzo_Bellini was also tried; no list page exists at that title.)
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "norma") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Bellini's works have no catalogue numbers in the source. Opera years are premiere years; the source gives no years for the songs.
// The source names only some of the instrumental and sacred works (it mentions eight sinfonias, seven piano works and some
// 40 sacred works without listing them), so only the works it names are given here.
COMPLETE("bellini", [
  ["Operas", "opera", "opera", [
    ["adelson", "Adelson e Salvini", "", "1825"],
    ["gernando", "Bianca e Gernando", "", "1826"],
    ["pirata", "Il pirata", "", "1827"],
    ["fernando", "Bianca e Fernando (revision of Bianca e Gernando)", "", "1828"],
    ["straniera", "La straniera", "", "1829"],
    ["zaira", "Zaira", "", "1829"],
    ["capuleti", "I Capuleti e i Montecchi", "", "1830"],
    ["sonnambula", "La sonnambula", "", "1831"],
    ["norma", "Norma", "", "1831"],
    ["beatrice", "Beatrice di Tenda", "", "1833"],
    ["puritani", "I puritani", "", "1835"]
  ]],
  ["Songs", "song", "", [
    ["farfalletta", "La farfalletta", "", ""],
    ["quandoincise", "Quando incise su quel marmo (scena ed aria)", "", ""],
    ["sogno", "Sogno d'infanzia", "", ""],
    ["abbandono", "L'abbandono", "", ""],
    ["marinaro", "L'allegro marinaro", "", ""],
    ["fillide", "Torna, vezzosa Fillide", "", ""],
    ["fervido", "Il fervido desiderio (Tre ariette)", "", ""],
    ["dolente", "Dolente immagine di Fille mia (Tre ariette)", "", ""],
    ["vagaluna", "Vaga luna, che inargenti (Tre ariette)", "", ""],
    ["malinconia", "Malinconia, ninfa gentile (Sei ariette)", "", ""],
    ["vanne", "Vanne, o rosa fortunata (Sei ariette)", "", ""],
    ["bellanice", "Bella Nice, che d'amore (Sei ariette)", "", ""],
    ["almen", "Almen se non poss'io (Sei ariette)", "", ""],
    ["perpieta", "Per pietà, bell'idol mio (Sei ariette)", "", ""],
    ["rendi", "Ma rendi pur contento (Sei ariette)", "", ""]
  ]],
  ["Sacred works", "chor", "sacred", [
    ["massd", "Mass in D major", "", "1818"],
    ["massg", "Mass in G major", "", "1818"],
    ["gloriaam", "Messa di Gloria in A minor", "", "1821"],
    ["massem", "Mass in E minor", "", "c. 1823"],
    ["massgm", "Mass in G minor", "", "c. 1823"],
    ["salvea", "Salve Regina in A major", "", "c. 1820"],
    ["salvefm", "Salve Regina in F minor for soprano and piano", "", "c. 1820", "song"],
    ["versetti", "Versetti da cantarsi il Venerdì Santo (nine verses for Good Friday)", "", "c. 1816–19"]
  ]],
  ["Orchestral works", "orch", "", [
    ["capriccio", "Capriccio, ossia Sinfonia per studio", "", "c. 1820"]
  ]],
  ["Concertos", "conc", "", [
    ["oboeconc", "Oboe Concerto in E♭ major", "", "c. 1823"]
  ]],
  ["Organ works", "key", "", [
    ["organsonata", "Organ Sonata in G major", "", ""]
  ]]
]);
