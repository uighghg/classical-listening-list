// Claudio Monteverdi: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Claudio_Monteverdi
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Catalogue numbers are Stattkus-Verzeichnis (SV); "" where the source gives none. Lost works are marked in the title.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "orfeo") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("monteverdi", [
  ["Operas", "opera", "opera", [
    ["orfeo", "L'Orfeo", "SV 318", "1607"],
    ["arianna", "L'Arianna (lost except the Lamento)", "SV 291", "1608"],
    ["ulisse", "Il ritorno d'Ulisse in patria", "SV 325", "1640"],
    ["poppea", "L'incoronazione di Poppea", "SV 308", "1643"],
    ["tetide", "Le nozze di Tetide (unfinished, lost)", "", "1616–17"],
    ["andromeda", "Andromeda (lost)", "", "1620"],
    ["armida", "Armida abbandonata (lost)", "", "1626"],
    ["licori", "La finta pazza Licori (lost)", "", "1627"],
    ["proserpina", "Proserpina rapita (lost except one canzonetta)", "SV 323", "1630"],
    ["enea", "Le nozze d'Enea e Lavinia (lost)", "", "1640"]
  ]],
  ["Dramatic madrigals and ballets", "opera", "ballet", [
    ["combattimento", "Il combattimento di Tancredi e Clorinda", "SV 153", "1624"],
    ["ingrate", "Il ballo delle ingrate", "SV 167", "1608"],
    ["bellezza", "De la bellezza le dovute lodi (ballo)", "SV 245", "1607"],
    ["tirsi", "Tirsi e Clori (ballo)", "", "1616"],
    ["movete", "Movete al mio bel suon le piante snelle (ballo)", "SV 154", "1636"],
    ["maddalena", "Prologue to La Maddalena", "SV 333", "1617", "", "-ballet"]
  ]],
  ["Madrigal books", "song", "", [
    ["canzonette", "Canzonette a tre voci", "SV 1–21", "1584"],
    ["book1", "Madrigals, Book I", "SV 23–39", "1587"],
    ["book2", "Madrigals, Book II", "SV 40–59", "1590"],
    ["book3", "Madrigals, Book III", "SV 60–74", "1592"],
    ["book4", "Madrigals, Book IV", "SV 75–93", "1603"],
    ["book5", "Madrigals, Book V", "SV 94–106", "1605"],
    ["scherzi1607", "Scherzi musicali a tre voci", "SV 230–245", "1607"],
    ["book6", "Madrigals, Book VI", "SV 107–116", "1614"],
    ["book7", "Madrigals, Book VII (Concerto)", "SV 117–145", "1619"],
    ["scherzi1632", "Scherzi musicali cioè arie", "SV 246–251", "1632"],
    ["book8", "Madrigals, Book VIII (Madrigali guerrieri et amorosi)", "", "1638"],
    ["book9", "Madrigals, Book IX (Madrigali e canzonette, published posthumously)", "", "1651"]
  ]],
  ["Masses, Vespers and sacred collections", "chor", "sacred", [
    ["vespers", "Vespro della Beata Vergine (Vespers of 1610)", "SV 206", "1610"],
    ["illotempore", "Missa in illo tempore, for six voices", "SV 205", "1610"],
    ["selva", "Selva morale e spirituale", "SV 252–288", "1641"],
    ["messaetsalmi", "Messa et salmi (published posthumously)", "SV 190–204", "1650"],
    ["messa1650", "Messa a 4 voci da cappella", "SV 190", "1650"],
    ["cantiunculae", "Sacrae cantiunculae (23 motets for three voices)", "SV 207–229", "1582"],
    ["spirituali", "Madrigali spirituali, for four voices (bass part only survives)", "SV 179–189", "1583"]
  ]],
  ["Madrigals, laments and songs", "song", "", [
    ["sv22", "Lamento d'Arianna (“Lasciatemi morire”), solo version", "SV 22", "1608", "", "opera lament"],
    ["arianna5", "Lamento d'Arianna, five-voice version (Madrigals, Book VI)", "SV 107", "1614", "", "lament"],
    ["ninfa", "Lamento della ninfa", "", "1638"],
    ["zefiro", "Zefiro torna", "SV 251", "1632"],
    ["amarilli", "Cruda Amarilli (Madrigals, Book V)", "SV 94", "1605"],
    ["tamo", "T'amo mia vita (Madrigals, Book V)", "SV 104", "1605"],
    ["ecco", "Ecco mormorar l'onde (Madrigals, Book II)", "", "1590", "", "nature"],
    ["dolente", "Ah, dolente partita (Madrigals, Book IV)", "SV 75", "1603"],
    ["sichio", "Sì ch'io vorrei morire (Madrigals, Book IV)", "", "1603"],
    ["sestina", "Sestina: Lagrime d'amante al sepolcro dell'amata (Madrigals, Book VI)", "", "1614", "", "lament"],
    ["lettera", "Lettera amorosa: Se i languidi miei sguardi (Madrigals, Book VII)", "SV 141", "1619"],
    ["chiome", "Chiome d'oro (Madrigals, Book VII)", "", "1619"],
    ["altricanti", "Altri canti d'amor (Madrigals, Book VIII)", "SV 146", "1638"],
    ["horch", "Hor ch'el ciel e la terra (Madrigals, Book VIII)", "SV 147", "1638"],
    ["sidolce", "Si dolce è 'l tormento", "SV 332", "1624"],
    ["sguardo", "Quel sguardo sdegnosetto (Scherzi musicali, 1632)", "", "1632"]
  ]],
  ["Motets and psalms", "chor", "sacred", [
    ["beatus", "Beatus vir (Selva morale e spirituale)", "SV 268", "1641"],
    ["gloria7", "Gloria a 7 voci (Selva morale e spirituale)", "SV 258", "1641"],
    ["pianto", "Pianto della Madonna (Selva morale e spirituale)", "SV 288", "1641", "song", "lament"],
    ["laetaniae", "Laetaniae della Beata Vergine, for six voices", "SV 204", "1620"],
    ["cantate", "Cantate Domino canticum novum, for six voices", "SV 293", "1620"],
    ["adoramus", "Adoramus te Christe", "SV 289", "1620"],
    ["christe", "Christe adoramus te", "SV 294", "1620"],
    ["domine", "Domine ne in furore tuo", "SV 298", "1620"],
    ["egoflos", "Ego flos campi", "SV 301", "1624", "song"],
    ["venite", "Venite sitientes ad aquas", "SV 335", "1624", "song"],
    ["exulta", "Exulta filia Sion", "SV 303", "1629", "song"],
    ["exultent", "Exultent coeli et gaudeant angeli", "SV 304", "1629"]
  ]]
]);
