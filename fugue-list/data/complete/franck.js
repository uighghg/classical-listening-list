// César Franck: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_C%C3%A9sar_Franck
// Catalogue numbers: Franck's opus number where he gave one, otherwise Mohr's FWV, otherwise Fauquet's CFF (used throughout
// for the Pièces posthumes, the harmonium collections and the songs). The juvenile works of 1834–37 carry opus numbers from
// Franck's first, abandoned series; they are marked “(juvenile)” to keep them apart from the later Op. 1–22.
// Keys of the mature organ and chamber works are the standard ones; the page names the Pièces posthumes by French key
// (“en Ré”), given here as “in D”, “in D minor”.
// Folded: Cinq pièces for harmonium (CFF 32) and Trois antiennes (CFF 91) are one entry each, and L'Organiste (1890) is nine
// entries, one per set of seven pieces, as the page does not name the single pieces. The Grand trio Op. 6, listed on the
// page both as a juvenile work and as chamber music, is one entry. Rédemption, listed under orchestral works on the page,
// is filed with the oratorios, since it is for soprano, chorus and orchestra.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "symphony") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("franck", [
  ["Orchestral works", "orch", "", [
    ["symphony", "Symphony in D minor", "", "1888"],
    ["chasseur", "Le chasseur maudit", "FWV 44", "1882", "", "programme"],
    ["eolides", "Les Éolides (after Leconte de Lisle)", "FWV 43", "1876", "", "programme nature"],
    ["montagne", "Ce qu'on entend sur la montagne (after Victor Hugo)", "CFF 126", "1845–47", "", "programme nature"],
    ["psyche", "Psyché", "FWV 47", "1887–88", "chor", "programme"],
    ["jsym", "Première grande Symphonie (probably lost)", "Op. 13 (juvenile)", "1836"]
  ]],
  ["Organ works", "key", "", [
    ["op16", "Fantaisie in C major", "Op. 16", "1863"],
    ["op17", "Grande Pièce symphonique in F♯ minor", "Op. 17", "1863"],
    ["op18", "Prélude, Fugue et Variation", "Op. 18", "1862"],
    ["op19", "Pastorale in E major", "Op. 19", "1863"],
    ["op20", "Prière in C♯ minor", "Op. 20", "1860"],
    ["op21", "Final in B♭ major", "Op. 21", "1864"],
    ["fantaisiea", "Fantaisie in A major", "FWV 35", "1878"],
    ["cantabile", "Cantabile in B major", "FWV 36", "1878"],
    ["heroique", "Pièce héroïque in B minor", "FWV 37", "1878"],
    ["choral1", "Choral No. 1 in E major", "FWV 38", "1890"],
    ["choral2", "Choral No. 2 in B minor", "FWV 39", "1890"],
    ["choral3", "Choral No. 3 in A minor", "FWV 40", "1890"],
    ["grandchoeur", "Grand Chœur", "CFF 49", "1846"],
    ["piecela", "Pièce in A major", "CFF 51", "1854"],
    ["andantino", "Andantino", "FWV 25", "1856"],
    ["noels", "Recueil de Noëls", "CFF 249", "c. 1860", "", "sacred"],
    ["petitoff96", "Petit Offertoire", "CFF 96b", "c. 1877", "", "sacred"],
    ["petitoff38", "Petit Offertoire", "CFF 38", "c. 1885", "", "sacred"]
  ]],
  ["Chamber music", "cham", "", [
    ["quintet", "Piano Quintet in F minor", "", "1879"],
    ["sonata", "Violin Sonata in A", "", "1886"],
    ["quartet", "String Quartet in D major", "FWV 9", "1889"],
    ["trio1", "Trio concertant No. 1 in F♯ minor", "Op. 1 No. 1", "1841"],
    ["trio2", "Trio concertant No. 2 in B♭ major (“Trio de salon”)", "Op. 1 No. 2", "1841"],
    ["trio3", "Trio concertant No. 3 in B minor", "Op. 1 No. 3", "1842"],
    ["trio4", "Trio concertant No. 4 in B minor", "Op. 2", "1842"],
    ["duo", "Duo for violin and piano", "Op. 14", "1844"],
    ["grandtrio", "Grand Trio for piano, violin and cello", "Op. 6 (juvenile)", "1834"],
    ["jtrio", "Trio for violin, viola and piano (lost)", "Op. 16 (juvenile)", ""]
  ]],
  ["Piano works", "key", "", [
    ["pcf", "Prélude, Choral et Fugue", "FWV 21", "1884"],
    ["praf", "Prélude, Aria et Final", "FWV 23", "1886–87"],
    ["eglogue", "Églogue", "Op. 3", "1842"],
    ["caprice", "Premier grand Caprice", "Op. 5", "1843", "", "virtuoso"],
    ["aix", "Souvenirs d'Aix-la-Chapelle", "Op. 7", "1843"],
    ["jrondo", "Grand Rondo", "Op. 3 (juvenile)", "1834"],
    ["jvar4", "Variations brillantes sur un thème original", "Op. 4 (juvenile)", "1834", "", "variations virtuoso"],
    ["jvar5", "Variations brillantes sur un air du Pré aux Clercs (Hérold)", "Op. 5 (juvenile)", "1834", "", "variations virtuoso opera"],
    ["jsonata1", "Première grande Sonate", "Op. 10 (juvenile)", "1835–36"],
    ["jfant1", "Première grande Fantaisie", "Op. 12 (juvenile)", "1836"],
    ["jfant2", "Deuxième grande Fantaisie", "Op. 14 (juvenile)", "1836"],
    ["jmelodies", "Deux mélodies", "Op. 15 (juvenile)", "c. 1837"],
    ["jsonata2", "Deuxième Sonate", "Op. 18 (juvenile)", "c. 1837"],
    ["jfant3", "Troisième grande Fantaisie", "Op. 19 (juvenile)", "c. 1837"]
  ]],
  ["Works for piano and orchestra", "conc", "", [
    ["variations", "Variations symphoniques", "", "1885"],
    ["djinns", "Les Djinns (after Victor Hugo)", "FWV 45", "1884", "", "programme"],
    ["jconc1", "Premier Concerto (lost)", "Op. 2 (juvenile)", "1834–35"],
    ["jvar8", "Variations brillantes sur la ronde favorite de Gustave III (Auber)", "Op. 8 (juvenile)", "1835", "", "variations virtuoso opera"],
    ["jconc2", "Deuxième grand Concerto", "Op. 11 (juvenile)", "1836"]
  ]],
  ["Oratorios", "chor", "sacred", [
    ["beatitudes", "Les Béatitudes", "FWV 53", "1869–79"],
    ["redemption", "Rédemption", "FWV 52", "1871–74"],
    ["ruth", "Ruth", "FWV 51", "1843–46"],
    ["septparoles", "Les sept paroles du Christ en croix", "CFF 180", "1859"],
    ["rebecca", "Rebecca", "FWV 54", "1881"]
  ]],
  ["Masses and sacred choral works", "chor", "sacred", [
    ["messe12", "Messe à trois voix in A major", "Op. 12", "1860, rev. 1872"],
    ["panis", "Panis angelicus", "", "1872"],
    ["messesolennelle", "Messe solennelle", "FWV 59", "1858"],
    ["psalm150", "Psalm 150", "FWV 69", "1884"],
    ["quare", "Quare fremuerunt gentes (Offertoire pour la fête de Ste-Clotilde)", "FWV 74", "1871"],
    ["osalutaris", "O salutaris", "Op. 9 (juvenile)", "1835"]
  ]],
  ["Operas", "opera", "opera", [
    ["hulda", "Hulda", "FWV 49", "1882–85"],
    ["ghiselle", "Ghiselle", "FWV 50", "1888–90"],
    ["stradella", "Stradella", "CFF 229", "1841"],
    ["valet", "Le Valet de ferme", "CFF 230", "1851–53"]
  ]],
  ["Songs", "song", "", [
    ["emir", "L'émir de Bengador", "CFF 139", "c. 1843"],
    ["sylphe", "Le sylphe", "CFF 140", "1843"],
    ["robingray", "Robin Gray", "CFF 141", "c. 1843"],
    ["angeenfant", "L'ange et l'enfant", "CFF 142", "1846"],
    ["souvenance", "Souvenance", "CFF 143", "1846"],
    ["exiles", "Les trois exilés", "CFF 146", "1848"],
    ["aimer", "Aimer", "CFF 147", "1849"],
    ["ninon", "Ninon", "CFF 148", "1851"],
    ["gazon1", "S'il est un charmant gazon (I)", "CFF 149", "c. 1855"],
    ["gazon2", "S'il est un charmant gazon (II)", "CFF 150", "1857"],
    ["passez", "Passez, passez toujours", "CFF 151", "c. 1860"],
    ["roses", "Roses et papillons", "CFF 152", "c. 1860", "", "nature"],
    ["mariage", "Le mariage des roses", "CFF 153", "c. 1870", "", "nature"],
    ["paris", "Paris (patriotic ode for voice and orchestra)", "CFF 158", "1870"],
    ["lied", "Lied", "CFF 154", "c. 1873"],
    ["vase", "Le vase brisé", "CFF 155", "1879"],
    ["nocturne", "Nocturne", "CFF 156", "1885"],
    ["victimes", "Pour les victimes", "FWV 86", "1887"],
    ["cloches", "Les cloches du soir", "CFF 157", "1888"],
    ["procession", "La procession", "CFF 160", "1888", "", "sacred"],
    ["sourire", "Premier sourire de mai", "CFF 172", "1888", "", "nature"]
  ]],
  ["Harmonium works", "key", "", [
    ["cinqpieces", "Cinq pièces (Offertoire, Petit Offertoire, two Versets, Communion)", "CFF 32", "c. 1864", "", "sacred"],
    ["quasimarcia", "Quasi marcia", "Op. 22", "c. 1865"],
    ["noelbreton", "Offertoire sur un noël breton", "CFF 34", "c. 1867", "", "sacred folk"],
    ["entree", "Entrée", "CFF 37", "c. 1875"],
    ["andantepriere", "Andante et Prière", "CFF 39bis", "c. 1888"],
    ["lorg1", "Seven pieces in C major and C minor (L'Organiste)", "CFF 40", "1890"],
    ["lorg2", "Seven pieces in D♭ major and C♯ minor (L'Organiste)", "CFF 41", "1890"],
    ["lorg3", "Seven pieces in D major and D minor, for Christmastide (L'Organiste)", "CFF 42", "1890", "", "sacred"],
    ["lorg4", "Seven pieces in E♭ major and E♭ minor (L'Organiste)", "CFF 43", "1890"],
    ["lorg5", "Seven pieces in E major and E minor (L'Organiste)", "CFF 44", "1890"],
    ["lorg6", "Seven pieces in F major and F minor (L'Organiste)", "CFF 45", "1890"],
    ["lorg7", "Seven pieces in F♯ major and F♯ minor (L'Organiste)", "CFF 46", "1890"],
    ["lorg8", "Seven pieces in G major and G minor (L'Organiste)", "CFF 47", "1890"],
    ["lorg9", "Seven pieces in A♭ major and A♭ minor (L'Organiste)", "CFF 48", "1890"]
  ]],
  ["Short organ pieces (Pièces posthumes)", "key", "", [
    ["pp36b", "Offertoire in E♭", "CFF 36b", "1858", "", "sacred"],
    ["pp56", "Grand Chœur in C", "CFF 56", "1858"],
    ["pp57", "Offertoire pour la Messe de minuit in D minor", "CFF 57", "1858", "", "sacred"],
    ["pp55", "Offertoire in F minor", "CFF 55", "c. 1858", "", "sacred"],
    ["pp58", "Magnificat in D", "CFF 58", "c. 1858", "", "sacred"],
    ["pp59", "Grand Chœur in D", "CFF 59", "c. 1858"],
    ["pp60", "Andantino in D", "CFF 60", "c. 1858"],
    ["pp61", "Quasi marcia in D minor", "CFF 61", "c. 1858"],
    ["pp62", "Allegretto in D", "CFF 62", "c. 1858"],
    ["pp63", "Grand Chœur in D", "CFF 63", "c. 1858"],
    ["pp64", "Amen in D", "CFF 64", "c. 1858", "", "sacred"],
    ["pp65", "Gloria Patri in D", "CFF 65", "c. 1858", "", "sacred"],
    ["pp33", "Offertoire in A", "CFF 33", "c. 1858", "", "sacred"],
    ["pp66", "Quasi lento in A", "CFF 66", "c. 1858"],
    ["pp67", "Allegretto in C minor", "CFF 67", "c. 1858"],
    ["pp68", "Andantino in C", "CFF 68", "c. 1858"],
    ["pp69", "Allegretto in D minor", "CFF 69", "c. 1858"],
    ["pp70", "Allegretto non troppo in D", "CFF 70", "c. 1858"],
    ["pp71", "Magnificat in E♭ (first)", "CFF 71", "c. 1858", "", "sacred"],
    ["pp72", "Magnificat in E♭ (second)", "CFF 72", "c. 1858", "", "sacred"],
    ["pp73", "Grand Chœur in E♭", "CFF 73", "c. 1858"],
    ["pp74", "Moderato con moto in E♭", "CFF 74", "c. 1858"],
    ["pp75", "Andantino in E♭", "CFF 75", "c. 1858"],
    ["pp76", "Allegretto non troppo in E♭", "CFF 76", "c. 1858"],
    ["pp77", "Gloria Patri in E♭ (first)", "CFF 77", "c. 1858", "", "sacred"],
    ["pp78", "Gloria Patri in E♭ (second)", "CFF 78", "c. 1858", "", "sacred"],
    ["pp79", "Amen in E♭", "CFF 79", "c. 1858", "", "sacred"],
    ["pp80", "Gloria Patri in E♭ (third)", "CFF 80", "c. 1858", "", "sacred"],
    ["pp81", "Prélude pour l'Ave maris stella in D minor (first)", "CFF 81", "c. 1858", "", "sacred"],
    ["pp82", "Prélude pour l'Ave maris stella in D", "CFF 82", "c. 1858", "", "sacred"],
    ["pp83", "Prélude pour l'Ave maris stella in D minor (second)", "CFF 83", "c. 1858", "", "sacred"],
    ["pp84", "Benedicamus in C", "CFF 84", "c. 1858", "", "sacred"],
    ["pp85", "Lento in D minor", "CFF 85", "c. 1858"],
    ["pp87", "Kyrie de la Messe de Noël in C minor", "CFF 87", "c. 1858", "", "sacred"],
    ["pp88", "Moderato in C minor (first)", "CFF 88", "c. 1858"],
    ["pp89", "Moderato in C minor (second)", "CFF 89", "c. 1858"],
    ["pp90", "Grand Chœur in C minor", "CFF 90", "c. 1858"],
    ["pp93", "Élévation in A", "CFF 93", "1859", "", "sacred"],
    ["pp92", "Offertoire in G minor", "CFF 92", "1859", "", "sacred"],
    ["pp94", "Sortie in D", "CFF 94", "c. 1859"],
    ["pp91", "Trois antiennes", "CFF 91", "c. 1859", "", "sacred"],
    ["pp95", "Offertoire in B", "CFF 95", "1860", "", "sacred"],
    ["pp96a", "Offertoire in F♯ minor", "CFF 96a", "1861", "", "sacred"],
    ["pp97", "Allegro moderato in D♭", "CFF 97", "c. 1863"]
  ]]
]);
