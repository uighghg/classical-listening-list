// Giuseppe Verdi: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Giuseppe_Verdi
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "aida") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Verdi's works have no catalogue numbers. Opera years are premiere years.
COMPLETE("verdi", [
  ["Operas", "opera", "opera", [
    ["oberto", "Oberto, conte di San Bonifacio", "", "1839"],
    ["giorno", "Un giorno di regno", "", "1840"],
    ["nabucco", "Nabucco", "", "1842"],
    ["lombardi", "I Lombardi alla prima crociata", "", "1843"],
    ["ernani", "Ernani", "", "1844"],
    ["foscari", "I due Foscari", "", "1844"],
    ["giovanna", "Giovanna d'Arco", "", "1845"],
    ["alzira", "Alzira", "", "1845"],
    ["attila", "Attila", "", "1846"],
    ["macbeth", "Macbeth", "", "1847, rev. 1865"],
    ["masnadieri", "I masnadieri", "", "1847"],
    ["jerusalem", "Jérusalem", "", "1847"],
    ["corsaro", "Il corsaro", "", "1848"],
    ["legnano", "La battaglia di Legnano", "", "1849"],
    ["luisa", "Luisa Miller", "", "1849"],
    ["stiffelio", "Stiffelio", "", "1850"],
    ["rigoletto", "Rigoletto", "", "1851"],
    ["trovatore", "Il trovatore", "", "1853"],
    ["traviata", "La traviata", "", "1853"],
    ["vepres", "Les vêpres siciliennes (I vespri siciliani)", "", "1855"],
    ["boccanegra", "Simon Boccanegra", "", "1857, rev. 1881"],
    ["aroldo", "Aroldo", "", "1857"],
    ["ballo", "Un ballo in maschera", "", "1859"],
    ["forza", "La forza del destino", "", "1862, rev. 1869"],
    ["carlo", "Don Carlos (Don Carlo)", "", "1867"],
    ["aida", "Aida", "", "1871"],
    ["otello", "Otello", "", "1887"],
    ["falstaff", "Falstaff", "", "1893"]
  ]],
  ["Sacred works", "chor", "sacred", [
    ["requiem", "Messa da Requiem", "", "1874"],
    ["liberame", "Libera me (for the Messa per Rossini)", "", "1869", "", "lament"],
    ["paternoster", "Pater noster for five-part chorus", "", ""],
    ["avemaria", "Ave Maria for soprano and strings", "", "1880", "song"],
    ["pezzi", "Quattro pezzi sacri", "", "1888–97"],
    ["pezziave", "Ave Maria (Quattro pezzi sacri No. 1)", "", "1889"],
    ["pezzistabat", "Stabat Mater (Quattro pezzi sacri No. 2)", "", "1897", "", "lament"],
    ["pezzilaudi", "Laudi alla Vergine Maria (Quattro pezzi sacri No. 3)", "", "1888"],
    ["pezzitedeum", "Te Deum (Quattro pezzi sacri No. 4)", "", "1896"],
    ["tantumg", "Tantum ergo in G major", "", "1836"],
    ["tantumf", "Tantum ergo in F major", "", ""],
    ["messaeb", "Messa in E♭ major", "", ""],
    ["laudate", "Laudate pueri in D major", "", ""],
    ["quitollis", "Qui tollis in F major", "", ""]
  ]],
  ["Ballet music", "orch", "ballet opera", [
    ["jerusalemballet", "Ballet music from Jérusalem", "", "1847"],
    ["saisons", "Ballet music from Les vêpres siciliennes (“Les quatre saisons”)", "", "1855", "", "nature"],
    ["trouvereballet", "Ballet music from Le trouvère", "", "1856"],
    ["macbethballet", "Ballet music from Macbeth (Paris version)", "", "1865"],
    ["peregrina", "Ballet music from Don Carlos (“La Peregrina”)", "", "1867"],
    ["otelloballet", "Ballet music from Otello (Paris version)", "", "1894"]
  ]],
  ["Songs", "song", "", [
    ["romanza1", "Non t'accostar all'urna (Sei romanze No. 1)", "", "1838"],
    ["romanza2", "More, Elisa, lo stanco poeta (Sei romanze No. 2)", "", "1838"],
    ["romanza3", "In solitaria stanza (Sei romanze No. 3)", "", "1838"],
    ["romanza4", "Nell'orror di notte oscura (Sei romanze No. 4)", "", "1838"],
    ["romanza5", "Perduta ho la pace (Sei romanze No. 5)", "", "1838"],
    ["romanza6", "Deh, pietoso, o addolorata (Sei romanze No. 6)", "", "1838", "", "sacred"],
    ["esule", "L'esule", "", "1839"],
    ["seduzione", "La seduzione", "", "1839"],
    ["biancaluna", "Guarda che bianca luna (notturno for soprano, tenor, bass and flute)", "", "1839", "", "nature"],
    ["album1", "Il tramonto (Album di sei romanze No. 1)", "", "1845", "", "nature"],
    ["album2", "La zingara (Album di sei romanze No. 2)", "", "1845"],
    ["album3", "Ad una stella (Album di sei romanze No. 3)", "", "1845", "", "nature"],
    ["album4", "Lo spazzacamino (Album di sei romanze No. 4)", "", "1845"],
    ["album5", "Il mistero (Album di sei romanze No. 5)", "", "1845"],
    ["album6", "Brindisi (Album di sei romanze No. 6)", "", "1845"],
    ["poveretto", "Il poveretto", "", "1847"],
    ["abandonee", "L'Abandonée", "", "1849"],
    ["stornello", "Stornello (“Tu dici che non m'ami”)", "", "1869", "", "folk"],
    ["pietasignor", "Pietà, Signor", "", "1894", "", "sacred"]
  ]],
  ["Choral works", "chor", "", [
    ["suonatromba", "Suona la tromba (patriotic hymn)", "", "1848"],
    ["innonazioni", "Inno delle nazioni", "", "1862", "", "folk"]
  ]],
  ["Orchestral works", "orch", "", [
    ["aidasinfonia", "Aida Sinfonia (unused overture)", "", "1872", "", "opera"],
    ["sinfoniabb", "Sinfonia in B♭ major", "", ""],
    ["sinfoniac", "Sinfonia in C major", "", ""],
    ["sinfoniad", "Sinfonia del M. Verdi in D major", "", ""],
    ["virginia", "Canto di Virginia con variazioni per oboe (with Giacomo Mori)", "", "", "conc", "variations"]
  ]],
  ["Chamber music", "cham", "", [
    ["quartet", "String Quartet in E minor", "", "1873"],
    ["stramberia", "Stramberia for violin and piano", "", ""]
  ]],
  ["Piano pieces", "key", "", [
    ["romanza", "Romanza senza parole", "", "1844"],
    ["waltzf", "Waltz in F major", "", "1859", "", "waltz"],
    ["valzer", "Valzer (orchestrated by Nino Rota for “The Leopard”)", "", "", "", "waltz screen"]
  ]]
]);
