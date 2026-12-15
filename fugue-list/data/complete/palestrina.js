// Giovanni Pierluigi da Palestrina: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Giovanni_Pierluigi_da_Palestrina
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// The source gives no catalogue numbers (only Breitkopf & Härtel collected-edition volumes), so that field is "" throughout.
// Mass years are the source's first-publication dates, written "by 1570" (composed by then); other works have no dates in the source, so "".
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "marcelli") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("palestrina", [
  ["Masses", "chor", "sacred", [
    ["marcelli", "Missa Papae Marcelli", "", "1562"],
    ["brevis", "Missa brevis", "", "by 1570"],
    ["homme5", "Missa L'homme armé (five voices)", "", "by 1570"],
    ["homme4", "Missa L'homme armé (Missa quarta, four voices)", "", "by 1582"],
    ["tuespetrusmass", "Missa Tu es Petrus (I)", "", "by 1601"],
    ["utremi", "Missa Ut re mi fa sol la", "", "by 1570"],
    ["venicreator", "Missa Veni creator Spiritus", "", ""],
    ["adcoenam", "Missa Ad coenam agni", "", "by 1554"],
    ["eccesacerdos", "Missa Ecce sacerdos magnus", "", "by 1554"],
    ["gabriel", "Missa Gabriel archangelus", "", "by 1554"],
    ["virtute", "Missa Virtute magna", "", "by 1554"],
    ["prodefunctis", "Missa pro defunctis (Requiem)", "", "by 1590", "", "lament"],
    ["assumptamass", "Missa Assumpta est Maria", "", ""],
    ["aeterna", "Missa Aeterna Christi munera", "", "by 1590"],
    ["almamass", "Missa Alma redemptoris", "", "by 1600"],
    ["iste", "Missa Iste confessor", "", "by 1590"],
    ["avereg", "Missa Ave regina coelorum", "", "by 1599"],
    ["tedeum", "Missa Te Deum laudamus", "", "by 1599"],
    ["primitoni", "Missa primi toni", "", "by 1582"],
    ["omagnummass", "Missa O magnum mysterium", "", "by 1582"],
    ["venisancte", "Missa Veni Sancte Spiritus", "", "by 1582"],
    ["laudasion", "Missa Lauda Sion", "", "by 1582"],
    ["iomison", "Missa Io mi son giovinetta", "", "by 1570"],
    ["beata4", "Missa de beata Virgine (four voices)", "", "by 1567"],
    ["spem", "Missa Spem in alium", "", "by 1570"],
    ["sicutlilium", "Missa Sicut lilium inter spinas", "", "by 1590"],
    ["nigrasum", "Missa Nigra sum", "", "by 1590"],
    ["vestivamass", "Missa Vestiva i colli", "", "by 1599"],
    ["petrasancta", "Missa Petra sancta", "", "by 1600"],
    ["hodiemass", "Missa Hodie Christus natus est (eight voices)", "", "by 1601"],
    ["dumcompmass", "Missa Dum complerentur", "", "by 1599"],
    ["benedicta", "Missa Benedicta es caelorum regina (Missa sine titulo a6)", "", ""],
    ["adfugam", "Missa ad fugam", "", "by 1567", "", "fugue"],
    ["sacerdotes", "Missa Sacerdotes Domini", "", "by 1599", "", "fugue"]
  ]],
  ["Motets", "chor", "sacred", [
    ["sicut", "Sicut cervus", "", "1584"],
    ["stabat", "Stabat Mater", "", "c. 1590"],
    ["canticum", "Canticum canticorum (Song of Songs motets)", "", "1584"],
    ["omagnum", "O magnum mysterium", "", ""],
    ["osacrum", "O sacrum convivium", "", ""],
    ["tuespetrus", "Tu es Petrus", "", ""],
    ["superflumina", "Super flumina Babylonis", "", ""],
    ["assumpta", "Assumpta est Maria", "", ""],
    ["surge", "Surge illuminare Hierusalem", "", ""],
    ["exsultate", "Exsultate Deo", "", ""],
    ["dumcomp", "Dum complerentur", "", ""],
    ["hodie", "Hodie Christus natus est", "", ""],
    ["subtuum", "Sub tuum praesidium", "", ""]
  ]],
  ["Liturgical cycles", "chor", "sacred", [
    ["lamentations", "Lamentations of Jeremiah (Lamentationes Jeremiae Prophetae)", "", "", "", "lament"],
    ["magnificats", "Magnificats in the eight tones", "", ""],
    ["hymni", "Hymni totius anni (hymns for four voices)", "", ""],
    ["offertoria", "Offertoria totius anni (offertories for five voices)", "", ""],
    ["litaniae", "Litaniae de Beata Virgine Maria", "", ""]
  ]],
  ["Spiritual madrigals", "song", "sacred", [
    ["vergine", "Vergine bella", "", ""],
    ["jesurex", "Jesu, Rex admirabilis", "", ""]
  ]],
  ["Madrigals", "song", "", [
    ["vestiva", "Vestiva i colli", "", ""],
    ["iosonferito", "Io son ferito", "", ""],
    ["giafu", "Già fu chi m'ebbe cara", "", ""],
    ["allariva", "Alla riva del Tebro", "", ""]
  ]]
]);
