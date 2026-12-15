// George Frideric Handel: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_George_Frideric_Handel
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "messiah") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("handel", [
  ["Oratorios", "chor", "sacred", [
    ["hwv46a", "Il trionfo del Tempo e del Disinganno", "HWV 46a", "1707", "", "-sacred"],
    ["hwv47", "La resurrezione", "HWV 47", "1708"],
    ["brockes", "Brockes Passion", "HWV 48", "1719"],
    ["esther", "Esther", "HWV 50a/b", "c. 1718, rev. 1732"],
    ["deborah", "Deborah", "HWV 51", "1733"],
    ["athalia", "Athalia", "HWV 52", "1733"],
    ["saul", "Saul", "HWV 53", "1739"],
    ["israel", "Israel in Egypt", "HWV 54", "1739"],
    ["messiah", "Messiah", "HWV 56", "1741–42"],
    ["samson", "Samson", "HWV 57", "1743"],
    ["joseph", "Joseph and his Brethren", "HWV 59", "1743–44"],
    ["belshazzar", "Belshazzar", "HWV 61", "1744–45"],
    ["judas", "Judas Maccabaeus", "HWV 63", "1746–47"],
    ["joshua", "Joshua", "HWV 64", "1747–48"],
    ["solomon", "Solomon", "HWV 67", "1748–49"],
    ["theodora", "Theodora", "HWV 68", "1749–50"],
    ["jephtha", "Jephtha", "HWV 70", "1751–52"]
  ]],
  ["Operas", "opera", "opera", [
    ["almira", "Almira", "HWV 1", "1705"],
    ["agrippina", "Agrippina", "HWV 6", "1709"],
    ["rinaldo", "Rinaldo", "HWV 7", "1711"],
    ["pastorfido", "Il pastor fido", "HWV 8a/b/c", "1712, rev. 1734"],
    ["radamisto", "Radamisto", "HWV 12", "1720"],
    ["cesare", "Giulio Cesare in Egitto", "HWV 17", "1724"],
    ["tamerlano", "Tamerlano", "HWV 18", "1724"],
    ["rodelinda", "Rodelinda", "HWV 19", "1725"],
    ["alessandro", "Alessandro", "HWV 21", "1726"],
    ["tolomeo", "Tolomeo", "HWV 25", "1728"],
    ["partenope", "Partenope", "HWV 27", "1730"],
    ["ezio", "Ezio", "HWV 29", "1732"],
    ["orlando", "Orlando", "HWV 31", "1733"],
    ["ariodante", "Ariodante", "HWV 33", "1735"],
    ["alcina", "Alcina", "HWV 34", "1735"],
    ["serse", "Serse", "HWV 40", "1738"],
    ["deidamia", "Deidamia", "HWV 42", "1740–41"]
  ]],
  ["Orchestral suites", "orch", "", [
    ["water", "Water Music", "HWV 348–350", "1717"],
    ["fireworks", "Music for the Royal Fireworks", "HWV 351", "1749"]
  ]],
  ["Concerti grossi", "orch", "", [
    ["op3", "Concerti grossi, Op. 3", "HWV 312–317", "c. 1710–33"],
    ["hwv318", "Concerto grosso in C major (“Alexander's Feast”)", "HWV 318", "1736"],
    ["op6", "Concerti grossi", "Op. 6", "1739"],
    ["hwv332", "Concerti a due cori", "HWV 332–334", "1747–48"]
  ]],
  ["Concertos", "conc", "", [
    ["organ", "Organ Concertos", "Op. 4", "1735–36"],
    ["op4n6", "Harp Concerto in B♭ major (Op. 4 No. 6)", "HWV 294", ""],
    ["hwv295", "Organ Concerto in F major (“The Cuckoo and the Nightingale”)", "HWV 295", "1739", "", "nature"],
    ["op7", "Organ Concertos, Op. 7", "HWV 306–311", "1740–51"]
  ]],
  ["Anthems", "chor", "sacred", [
    ["chandos", "Chandos Anthems", "HWV 246–256", "1717–18"],
    ["zadok", "Zadok the Priest", "HWV 258", "1727"],
    ["hwv259", "Coronation Anthem “Let Thy Hand Be Strengthened”", "HWV 259", "1727"],
    ["hwv260", "Coronation Anthem “The King Shall Rejoice”", "HWV 260", "1727"],
    ["hwv261", "Coronation Anthem “My Heart Is Inditing”", "HWV 261", "1727"],
    ["hwv264", "Funeral Anthem for Queen Caroline (“The Ways of Zion Do Mourn”)", "HWV 264", "1737", "", "lament"],
    ["hwv265", "Dettingen Anthem (“The King Shall Rejoice”)", "HWV 265", "1743"],
    ["hwv268", "Foundling Hospital Anthem (“Blessed Are They That Consider the Poor”)", "HWV 268", "1749"]
  ]],
  ["Psalms and canticles", "chor", "sacred", [
    ["dixit", "Dixit Dominus", "HWV 232", "1707"],
    ["hwv238", "Nisi Dominus", "HWV 238", "1707"],
    ["hwv278", "Utrecht Te Deum", "HWV 278", "1713"],
    ["hwv279", "Utrecht Jubilate", "HWV 279", "1713"],
    ["hwv283", "Dettingen Te Deum", "HWV 283", "1743"]
  ]],
  ["Odes, masques and secular oratorios", "chor", "", [
    ["hwv74", "Ode for the Birthday of Queen Anne (“Eternal Source of Light Divine”)", "HWV 74", "1713"],
    ["acis", "Acis and Galatea", "HWV 49a/b", "c. 1718, rev. 1732"],
    ["alexander", "Alexander's Feast", "HWV 75", "1736"],
    ["cecilia", "Ode for St Cecilia's Day", "HWV 76", "1739"],
    ["allegro", "L'Allegro, il Penseroso ed il Moderato", "HWV 55", "1740"],
    ["semele", "Semele", "HWV 58", "1743–44", "", "opera"],
    ["hercules", "Hercules", "HWV 60", "1744–45"]
  ]],
  ["Keyboard works", "key", "", [
    ["blacksmith", "Keyboard Suite in E (“The Harmonious Blacksmith”)", "HWV 430", "1720"],
    ["hwv432", "Keyboard Suite in G minor (Passacaille)", "HWV 432", "1720", "", "baroquedance"],
    ["hwv437", "Keyboard Suite in D minor (Sarabande)", "HWV 437", "1733"],
    ["hwv435", "Chaconne in G major with 21 variations", "HWV 435", "c. 1705–17", "", "variations"],
    ["hwv442", "Prelude and Chaconne in G major with 62 variations", "HWV 442", "c. 1703–06", "", "variations"],
    ["fugues", "Six Fugues or Voluntarys", "HWV 605–610", "1735"]
  ]],
  ["Chamber music", "cham", "", [
    ["hwv360", "Recorder Sonata in G minor (Op. 1 No. 2)", "HWV 360", "c. 1712"],
    ["hwv361", "Violin Sonata in A major (Op. 1 No. 3)", "HWV 361", "c. 1725–26"],
    ["hwv371", "Violin Sonata in D major", "HWV 371", "c. 1749–50"],
    ["op2", "Trio Sonatas, Op. 2", "HWV 386b–391", "c. 1707–33"],
    ["op5", "Trio Sonatas, Op. 5", "HWV 396–402", "1739"]
  ]],
  ["Italian cantatas", "song", "", [
    ["hwv105", "Armida abbandonata", "HWV 105", "1707"],
    ["hwv170", "Tra le fiamme (“Il consiglio”)", "HWV 170", "1707"],
    ["hwv145", "Lucrezia (“O numi eterni”)", "HWV 145", "1708"],
    ["hwv122", "Apollo e Dafne (“La terra è liberata”)", "HWV 122", "1710"]
  ]],
  ["Incidental music", "orch", "", [
    ["alchemist", "The Alchemist", "HWV 43", "1710"],
    ["alceste", "Alceste", "HWV 45", "1749–50"]
  ]]
]);
