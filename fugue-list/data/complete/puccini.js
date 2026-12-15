// Giacomo Puccini: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Giacomo_Puccini
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "boheme") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Puccini's works have no catalogue numbers. Opera years are premiere years.
COMPLETE("puccini", [
  ["Operas", "opera", "opera", [
    ["villi", "Le Villi", "", "1884"],
    ["edgar", "Edgar", "", "1889, rev. 1892"],
    ["lescaut", "Manon Lescaut", "", "1893"],
    ["boheme", "La bohème", "", "1896"],
    ["tosca", "Tosca", "", "1900"],
    ["butterfly", "Madama Butterfly", "", "1904"],
    ["fanciulla", "La fanciulla del West", "", "1910"],
    ["rondine", "La rondine", "", "1917"],
    ["tabarro", "Il tabarro (Il trittico No. 1)", "", "1918"],
    ["angelica", "Suor Angelica (Il trittico No. 2)", "", "1918"],
    ["schicchi", "Gianni Schicchi", "", "1918"],
    ["turandot", "Turandot", "", "1924"]
  ]],
  ["Sacred choral works", "chor", "sacred", [
    ["messa", "Messa a 4 voci con orchestra (“Messa di Gloria”)", "", "1880"],
    ["requiem", "Requiem", "", "1905", "", "lament"],
    ["plaudite", "Plaudite populi", "", "1877"],
    ["credo", "Credo", "", "1878"],
    ["vexilla", "Vexilla Regis", "", "1878"]
  ]],
  ["Chamber music", "cham", "", [
    ["crisantemi", "Crisantemi", "", "1890"],
    ["quartetd", "String Quartet in D major", "", "c. 1880–83"],
    ["scherzoam", "Scherzo in A minor for string quartet", "", "c. 1880–83"],
    ["minuetto1", "Minuetto No. 1 for string quartet (Tre minuetti)", "", "1881", "", "minuet"],
    ["minuetto2", "Minuetto No. 2 for string quartet (Tre minuetti)", "", "1881", "", "minuet"],
    ["minuetto3", "Minuetto No. 3 for string quartet (Tre minuetti)", "", "1881", "", "minuet"]
  ]],
  ["Orchestral works", "orch", "", [
    ["capriccio", "Capriccio sinfonico", "", "1883"],
    ["preludio1876", "Preludio sinfonico", "", "1876"],
    ["preludio1882", "Preludio sinfonico in A major", "", "1882"],
    ["largo", "Largo Adagietto in F major", "", "c. 1881–83"]
  ]],
  ["Songs", "song", "", [
    ["ate", "A te", "", "c. 1875"],
    ["salve", "Salve del ciel Regina", "", "c. 1882", "", "sacred"],
    ["mentia", "Mentìa l'avviso", "", "c. 1882"],
    ["storiella", "Storiella d'amore", "", "1883"],
    ["sole", "Sole e amore", "", "1888"],
    ["urania", "Avanti Urania!", "", "1896"],
    ["diana", "Inno a Diana", "", "1897"],
    ["uccellino", "E l'uccellino", "", "1899"],
    ["terramare", "Terra e mare", "", "1902"],
    ["cantoanime", "Canto d'anime", "", "1904"],
    ["diosypatria", "Dios y Patria (school hymn)", "", "1905"],
    ["casamia", "Casa mia, casa mia", "", "1908"],
    ["sognodor", "Sogno d'or", "", "1913"],
    ["morire", "Morire?", "", "c. 1917"],
    ["innoroma", "Inno a Roma", "", "1919"]
  ]],
  ["Piano and organ works", "key", "", [
    ["pezziorgano", "Pezzi per organo e per pianoforte", "", "1874–78"],
    ["adagio", "Adagio in A major", "", "1881"],
    ["fugues", "Fugues", "", "c. 1883", "", "fugue"],
    ["scherzod", "Scherzo in D", "", "1883"],
    ["valzer", "Piccolo valzer", "", "1894", "", "waltz"],
    ["scossa", "Scossa elettrica", "", "1896"],
    ["pezzo1916", "Pezzo per pianoforte", "", "1916"],
    ["foglio", "Foglio d'album in B♭ major", "", ""]
  ]]
]);
