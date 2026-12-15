// Pietro Mascagni: works list. Source: https://en.wikipedia.org/wiki/Pietro_Mascagni , https://en.wikipedia.org/wiki/Category:Compositions_by_Pietro_Mascagni , https://en.wikipedia.org/wiki/Category:Operas_by_Pietro_Mascagni , https://imslp.org/wiki/Category:Mascagni,_Pietro
// Also checked: https://it.wikipedia.org/wiki/Pietro_Mascagni ("Opere scelte"), https://pietromascagni.com/index.php/en/repertoire/other-compositions , https://www.concertoclassics.it/shop/opere-per-pianoforte-due-quattro-mani/ (scoring of the piano pieces)
// (https://en.wikipedia.org/wiki/List_of_compositions_by_Pietro_Mascagni was also tried; no list page exists at that title.)
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "cavalleria") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Mascagni's works have no catalogue numbers. Opera years are premiere years; other years are composition years as the sources give them.
// Left out because no source gives their scoring: Leggenda (1883), Canzone popolare (1882), Motivo di danza popolare (1885),
// Polka di Titania (1888), Marcia militare (1889), Danza boema (1889), Pastorale (1905), Sinfonia religiosa (1883), In nativitate Domini (1881).
COMPLETE("mascagni", [
  ["Operas", "opera", "opera", [
    ["cavalleria", "Cavalleria rusticana", "", "1890"],
    ["amicofritz", "L'amico Fritz", "", "1891"],
    ["rantzau", "I Rantzau", "", "1892"],
    ["ratcliff", "Guglielmo Ratcliff", "", "1895"],
    ["silvano", "Silvano", "", "1895"],
    ["zanetto", "Zanetto", "", "1896"],
    ["iris", "Iris", "", "1898"],
    ["maschere", "Le maschere", "", "1901"],
    ["amica", "Amica", "", "1905"],
    ["isabeau", "Isabeau", "", "1911"],
    ["parisina", "Parisina", "", "1913"],
    ["lodoletta", "Lodoletta", "", "1917"],
    ["siop", "Sì (operetta)", "", "1919"],
    ["piccolomarat", "Il piccolo Marat", "", "1921"],
    ["pinotta", "Pinotta (reworking of the cantata In filanda)", "", "1932"],
    ["nerone", "Nerone", "", "1935"]
  ]],
  ["Opera intermezzi", "orch", "opera", [
    ["cavintermezzo", "Cavalleria rusticana: Intermezzo sinfonico", "", "1890", "", "screen"],
    ["ratcliffsogno", "Guglielmo Ratcliff: Intermezzo (“Il sogno di Ratcliff”)", "", "1895"]
  ]],
  ["Sacred works", "chor", "sacred", [
    ["messagloria", "Messa di Gloria in F major, for soloists, chorus and orchestra", "", "1888"],
    ["requiem1887", "Messa di Requiem", "", "1887", "", "lament"],
    ["messa1880", "Messa for tenor, baritone, bass and orchestra (with S. Barbini)", "", "1880"],
    ["kyrie1880", "Kyrie for first and second tenors, basses and organ", "", "1880"],
    ["kyriefa", "Kyrie (Larghetto) in F major, for tenors, basses, organ and orchestra", "", "1880"],
    ["christe", "Christe for tenor, baritone and organ", "", "1880"],
    ["salveregina", "Salve Regina for soprano, tenor and baritone", "", "1881"],
    ["introibo", "Introibo, Alleluja, Sanctus", "", "1883"],
    ["avemaria1880", "Ave Maria for voice and piano", "", "1880", "song"],
    ["paternoster", "Pater noster for soprano and string quintet", "", "1880", "song"],
    ["epiphania", "In epiphania Domini, for voice and organ", "", "1882", "song"],
    ["mottetto", "Mottetto in modo dorio, for voice and organ", "", "1882", "song"],
    ["invocazione", "Invocazione alla Madonna", "", "1932", "song"],
    ["oromafelix", "O Roma felix, for voice and organ", "", "1943", "song"]
  ]],
  ["Cantatas and choral works", "chor", "", [
    ["infilanda", "In filanda, cantata for soloists, chorus and orchestra", "", "1881"],
    ["allagioja", "Alla gioja, cantata for soloists, chorus and orchestra (on Schiller's ode)", "", "1882"],
    ["strofe", "Strofe a coro", "", "1881"],
    ["pensosa", "La pensosa, for chorus", "", "1882"],
    ["coronuziale", "Coro nuziale, for two voices with solo", "", "1882"],
    ["canzonettacoro", "Canzonetta per coro", "", "1883"],
    ["innopalermo", "Inno per l'esposizione di Palermo, for tenor, seven-part chorus and orchestra", "", "1890"],
    ["savoia", "Savoia (hymn)", "", "1891"],
    ["innocairoli", "Inno ad Adelaide Cairoli, for chorus and soloists", "", "1899"],
    ["cordafratres", "Corda fratres (student hymn)", "", "1900"],
    ["corofanti", "Il coro dei fanti, for unaccompanied voices", "", "1915–18"],
    ["cantolavoro", "Il canto del lavoro, for chorus and orchestra", "", "1928"]
  ]],
  ["Works for voice and orchestra", "song", "", [
    ["leopardi", "A Giacomo Leopardi, poem for soprano and orchestra", "", "1898"],
    ["reanapoli", "Il re a Napoli, romanza for tenor and orchestra", "", "1884"],
    ["ballata1884", "Ballata, for voice and full orchestra", "", "1884"],
    ["ballatamaggio", "La ballata di maggio, for voice and instruments", "", "1917"]
  ]],
  ["Orchestral works", "orch", "", [
    ["sinfoniacm", "Sinfonia in C minor", "", "1879"],
    ["sinfoniaf", "Sinfonia in F major (for piano four hands, with orchestral transcription)", "", "1880"],
    ["elegiawagner", "Elegia in morte di R. Wagner, for orchestra", "", "1883", "", "lament"],
    ["danzaesotica", "Danza esotica", "", "1891", "", "dance"],
    ["gavotta", "Gavotta delle bambole", "", "1900", "", "dance"],
    ["gianduiotti", "Danza dei Gianduiotti e Giacomette (for the choreographic action Fiori del Brabante)", "", "1930", "", "ballet dance"]
  ]],
  ["Incidental and film music", "orch", "", [
    ["eternalcity", "The Eternal City, incidental music for Hall Caine's play", "", "1902"],
    ["rapsodia", "Rapsodia satanica, music for Nino Oxilia's film", "", "1915", "", "programme"]
  ]],
  ["Songs", "song", "", [
    ["duolo", "Duolo eterno!", "", "1878"],
    ["elegia1879", "Elegia, for soprano, violin and piano", "", "1879", "", "lament"],
    ["leggendatenor", "Leggenda, for tenor", "", "1880"],
    ["romanza1881", "Romanza for tenor, violin, harmonium and piano", "", "1881"],
    ["tuastella", "La tua stella", "", "1882"],
    ["stellagaribaldi", "La stella di Garibaldi (stornello)", "", "1882", "", "folk"],
    ["allaluna", "Alla luna", "", "1882", "", "nature"],
    ["penadamore", "Pena d'amore", "", "1883"],
    ["serenata1883", "Serenata (words by E. Cappelli)", "", "1883"],
    ["sullariva", "Sulla riva", "", "1883"],
    ["mama", "M'ama… non m'ama (scherzo)", "", "1884"],
    ["romanzina", "Romanzina francese", "", "1886"],
    ["sullegioie", "Sulle gioie d'amor", "", "1886"],
    ["povero", "Va' mio povero sospir", "", "1886"],
    ["croce", "Una croce in camposanto", "", "1886"],
    ["sorriso", "Sorriso di fanciulla", "", "1889"],
    ["messaggio", "Messaggio d'amore", "", "1890"],
    ["rosa", "Rosa", "", "1890"],
    ["risveglio", "Risveglio (sketch)", "", "1890"],
    ["scherzo1890", "Scherzo, for voice and piano", "", "1890"],
    ["alloraedora", "Allora ed ora", "", "1891"],
    ["sintomi", "Sintomi d'amore", "", "1891"],
    ["palamidone", "L'addio di Palamidone (satirical verses)", "", "1894"],
    ["serenata1894", "Serenata (words by L. Stecchetti)", "", "1894"],
    ["seradottobre", "Sera d'ottobre", "", "1894", "", "nature"],
    ["sansunadieu", "Sans un adieu", "", ""],
    ["ascoltiamo", "Ascoltiamo", "", "1906"],
    ["spesultima", "Spes ultima", "", "1906"],
    ["stornelli", "Stornelli marini", "", "1906", "", "folk nature"],
    ["laluna", "La luna (ballata)", "", "1913", "", "nature"]
  ]],
  ["Chamber music", "cham", "", [
    ["minuetto", "Minuetto in C major, for string quintet", "", "1880", "", "minuet"],
    ["melodiavn", "Melodia for violin", "", "1880"],
    ["melodiavc", "Melodia for cello", "", "1882"],
    ["canzonemilitare", "Canzone militare, for flute, violin, cello and piano", "", "1882"],
    ["canzoneamorosa", "Canzone amorosa, for flute, violin, cello and piano", "", "1882"],
    ["valzer", "Valzer for quartet", "", "1887", "", "waltz"],
    ["serenatella", "Serenatella, for mandolin and piano", "", ""]
  ]],
  ["Piano works", "key", "", [
    ["novellina", "Novellina", "", "1881"],
    ["agricoltore", "Il canto dell'agricoltore", "", "1882"],
    ["chiaia", "Sulle rive di Chiaia", "", "1883"],
    ["pifferata", "Pifferata di Natale", "", "1890"],
    ["temaandante", "Tema di andante", "", "1899"],
    ["processional", "New World Processional (triumphal march)", "", "1904"],
    ["bagnante", "La prima bagnante (fragment)", "", "1908"],
    ["lacrymae", "Sunt lacrymae rerum!", "", "1914"],
    ["visione", "Visione lirica (“Guardando la Santa Teresa del Bernini”)", "", "1923", "", "programme"],
    ["sanfrancisco", "Un pensiero a San Francisco (fragment)", "", ""],
    ["tomina", "Tomina (intermezzo)", "", ""]
  ]]
]);
