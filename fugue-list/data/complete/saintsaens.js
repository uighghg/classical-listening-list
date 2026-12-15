// Camille Saint-Saëns: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Camille_Saint-Sa%C3%ABns
// Catalogue numbers are Saint-Saëns's opus numbers or, where the page gives no opus, Ratner (R) numbers.
// The fetch read the page verbatim only up to the first concertos (operas, ballet, film, incidental, orchestral and band
// music, and Piano Concerto No. 1 and Violin Concertos Nos. 1 and 2). Everything after that (the other concertante
// works, chamber, piano, organ, choral works and songs) is not on the part of the page that was read and is added from
// general knowledge, because the source is incomplete: only works whose opus number is certain are listed, and their year
// is left empty wherever it is not certain. Many smaller works of those genres are therefore missing.
// Folded: songs, motets and partsongs are set entries; Mélodies persanes is one entry. The Swan is listed singly beside
// the curated Carnival of the Animals, and the Bacchanale and Mon cœur s'ouvre à ta voix beside the curated Samson et Dalila.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "organ") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("saintsaens", [
  ["Symphonies", "orch", "", [
    ["syma", "Symphony in A major", "R 159", "c. 1850"],
    ["sym1", "Symphony No. 1 in E♭ major", "Op. 2", "1853"],
    ["urbsroma", "Symphony in F major (“Urbs Roma”)", "R 163", "1856"],
    ["sym2", "Symphony No. 2 in A minor", "Op. 55", "1859"],
    ["organ", "Symphony No. 3 in C minor (“Organ”)", "Op. 78", "1886"]
  ]],
  ["Piano concertos", "conc", "", [
    ["pc1", "Piano Concerto No. 1 in D major", "Op. 17", "1858"],
    ["pc2", "Piano Concerto No. 2 in G minor", "Op. 22", "1868"],
    ["pc3", "Piano Concerto No. 3 in E♭ major", "Op. 29", "1869"],
    ["pc4", "Piano Concerto No. 4 in C minor", "Op. 44", "1875"],
    ["pc5", "Piano Concerto No. 5 in F (“Egyptian”)", "Op. 103", "1896"]
  ]],
  ["Violin concertos", "conc", "", [
    ["vc2", "Violin Concerto No. 2 in C major", "Op. 58", "1858"],
    ["vc1", "Violin Concerto No. 1 in A major", "Op. 20", "1859"],
    ["vc3", "Violin Concerto No. 3 in B minor", "Op. 61", "1880"]
  ]],
  ["Cello concertos", "conc", "", [
    ["cello1", "Cello Concerto No. 1 in A minor", "Op. 33", "1872"],
    ["cello2", "Cello Concerto No. 2 in D minor", "Op. 119", "1902"]
  ]],
  ["Other works for soloist and orchestra", "conc", "", [
    ["op6", "Tarantelle for flute, clarinet and orchestra", "Op. 6", "1857", "", "tarantella"],
    ["rondo", "Introduction and Rondo capriccioso", "Op. 28", "1863"],
    ["op37", "Romance in D♭ major for flute and orchestra", "Op. 37", "1871"],
    ["op36", "Romance in F major for horn and orchestra", "Op. 36", "1874"],
    ["op48", "Romance in C major for violin and orchestra", "Op. 48", "1874"],
    ["op43", "Allegro appassionato for cello and orchestra", "Op. 43", "1875"],
    ["op62", "Morceau de concert for violin and orchestra", "Op. 62", "1880"],
    ["op73", "Rapsodie d'Auvergne for piano and orchestra", "Op. 73", "1884", "", "folk"],
    ["op76", "Wedding Cake, caprice-valse for piano and strings", "Op. 76", "1885", "", "waltz"],
    ["op83", "Havanaise for violin and orchestra", "Op. 83", "1887", "", "spanish"],
    ["op94", "Morceau de concert for horn and orchestra", "Op. 94", "1887"],
    ["op89", "Africa, fantasy for piano and orchestra", "Op. 89", "1891", "", "folk"],
    ["op122", "Caprice andalous for violin and orchestra", "Op. 122", "1904", "", "folk"],
    ["op132", "La muse et le poète for violin, cello and orchestra", "Op. 132", "1910"],
    ["op154", "Morceau de concert for harp and orchestra", "Op. 154", "1918"],
    ["op156", "Cyprès et lauriers for organ and orchestra", "Op. 156", "1919", "", "lament"],
    ["op162", "Odelette for flute and orchestra", "Op. 162", "1920"]
  ]],
  ["Symphonic poems", "orch", "programme", [
    ["rouet", "Le rouet d'Omphale in A major", "Op. 31", "1872"],
    ["phaeton", "Phaéton in C major", "Op. 39", "1873"],
    ["macabre", "Danse macabre", "Op. 40", "1874"],
    ["hercule", "La jeunesse d'Hercule in E♭ major", "Op. 50", "1877"]
  ]],
  ["Operas", "opera", "opera", [
    ["timbre", "Le timbre d'argent", "R 289", "1864–65"],
    ["princesse", "La princesse jaune", "Op. 30", "1872"],
    ["samson", "Samson et Dalila", "Op. 47", "1877"],
    ["bacchanale", "Bacchanale from Samson et Dalila", "", "1877", "orch", "ballet"],
    ["moncoeur", "Mon cœur s'ouvre à ta voix, aria from Samson et Dalila", "", "1877", "song"],
    ["marcel", "Étienne Marcel", "R 290", "1879"],
    ["henry8", "Henry VIII", "R 291", "1881–82"],
    ["proserpine", "Proserpine", "R 292", "1887"],
    ["ascanio", "Ascanio", "R 293", "1887–88"],
    ["phryne", "Phryné", "R 294", "1893"],
    ["fredegonde", "Frédégonde (Guiraud's opera, completed by Saint-Saëns)", "", "1895"],
    ["barbares", "Les barbares", "R 295", "1900–01"],
    ["helene", "Hélène", "R 296", "1902–03"],
    ["ancetre", "L'ancêtre", "R 297", "1905"],
    ["dejanire", "Déjanire", "R 298", "1909–10"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["javotte", "Javotte", "R 306", "1896"]
  ]],
  ["Film scores", "orch", "", [
    ["guise", "L'assassinat du duc de Guise (film score)", "Op. 128", "1908", "", "programme"]
  ]],
  ["Incidental music", "orch", "", [
    ["dejanireim", "Déjanire (incidental music)", "", ""],
    ["antigone", "Antigone (incidental music)", "R 317", "1893"],
    ["parysatis", "Parysatis (incidental music)", "R 312", "1902"],
    ["andromaque", "Andromaque (incidental music)", "R 320", "1902"],
    ["lafoi", "La foi (incidental music)", "Op. 130", "1908"],
    ["badine", "On ne badine pas avec l'amour (incidental music)", "", "1917"]
  ]],
  ["Orchestral works", "orch", "", [
    ["ovemin", "Ouverture d'un opéra comique in E minor", "", "c. 1850"],
    ["scherzoa", "Scherzo in A major for chamber orchestra", "", "c. 1850"],
    ["ovgmaj", "Overture to an Unfinished Comic Opera in G major", "R 162", "1854"],
    ["suite49", "Suite in D major", "Op. 49", "1863"],
    ["spartacus", "Spartacus, overture in E♭ major", "R 166", "1863"],
    ["bretonne", "Rhapsodie bretonne", "Op. 7b", "1866/1891", "", "folk"],
    ["orient", "Orient et occident", "Op. 25", "1869"],
    ["op34", "Heroic March (Marche héroïque) in E♭ major", "Op. 34", "1871", "", "lament"],
    ["chantdusoir", "Chant du soir (Schumann's Abendlied, transcribed for orchestra)", "", "1872"],
    ["algerienne", "Suite algérienne in C major", "Op. 60", "1880", "", "programme folk"],
    ["lisbonne", "Une nuit à Lisbonne in E♭ major", "Op. 63", "1880", "", "programme"],
    ["jota", "La jota aragonese in A major", "Op. 64", "1880", "", "folk spanish"],
    ["hugo", "Hymne à Victor Hugo (with chorus ad libitum)", "Op. 69", "1881"],
    ["op93", "Sarabande et rigaudon in E major", "Op. 93", "1892", "", "baroquedance"],
    ["op117", "Coronation March in E♭ major", "Op. 117", "1902"],
    ["tableaux", "Trois tableaux symphoniques d'après La foi", "Op. 130", "1908", "", "programme"],
    ["op133", "Ouverture de fête in F major", "Op. 133", "1910"],
    ["california", "Hail! California, for orchestra, band and organ", "", "1915"]
  ]],
  ["Band music", "orch", "", [
    ["hymnefe", "Hymne franco-espagnol", "", "1900"],
    ["op125", "Sur les bords du Nil, marche militaire", "Op. 125", "1908"]
  ]],
  ["String quartets", "cham", "", [
    ["sq1", "String Quartet No. 1 in E minor", "Op. 112", "1899"],
    ["sq2", "String Quartet No. 2 in G major", "Op. 153", "1918"]
  ]],
  ["Sonatas", "cham", "", [
    ["cs1", "Cello Sonata No. 1 in C minor", "Op. 32", "1872"],
    ["vs1", "Violin Sonata No. 1 in D minor", "Op. 75", "1885"],
    ["vs2", "Violin Sonata No. 2 in E♭ major", "Op. 102", "1896"],
    ["cs2", "Cello Sonata No. 2 in F major", "Op. 123", "1905"],
    ["oboe", "Oboe Sonata in D major", "Op. 166", "1921"],
    ["clarinet", "Clarinet Sonata", "Op. 167", "1921"],
    ["bassoon", "Bassoon Sonata in G major", "Op. 168", "1921"]
  ]],
  ["Chamber music", "cham", "", [
    ["op14", "Piano Quintet in A minor", "Op. 14", "1855"],
    ["op16", "Suite for cello and piano", "Op. 16", ""],
    ["trio1", "Piano Trio No. 1 in F major", "Op. 18", "1863"],
    ["op38", "Berceuse for violin and piano", "Op. 38", ""],
    ["op41", "Piano Quartet in B♭ major", "Op. 41", "1875"],
    ["op65", "Septet in E♭ major for trumpet, strings and piano", "Op. 65", "1880"],
    ["carnival", "The Carnival of the Animals", "", "1886"],
    ["swan", "The Swan (Le cygne), from The Carnival of the Animals", "", "1886", "", "nature"],
    ["op79", "Caprice sur des airs danois et russes for flute, oboe, clarinet and piano", "Op. 79", "1887", "", "folk"],
    ["op91", "Chant saphique for cello and piano", "Op. 91", ""],
    ["trio2", "Piano Trio No. 2 in E minor", "Op. 92", "1892"],
    ["op95", "Fantaisie for harp", "Op. 95", "1893", "inst"],
    ["op108", "Barcarolle for violin, cello, harmonium and piano", "Op. 108", ""],
    ["op124", "Fantaisie for violin and harp", "Op. 124", "1907"],
    ["op136", "Triptyque for violin and piano", "Op. 136", ""],
    ["op143", "Élégie for violin and piano", "Op. 143", "1915", "", "lament"],
    ["op144", "Cavatine for trombone and piano", "Op. 144", "1915"],
    ["op158", "Prière for cello and organ", "Op. 158", ""],
    ["op160", "Élégie No. 2 for violin and piano", "Op. 160", "", "", "lament"]
  ]],
  ["Piano music", "key", "", [
    ["op3", "Six Bagatelles", "Op. 3", ""],
    ["op21", "Mazurka No. 1", "Op. 21", "", "", "mazurka"],
    ["op23", "Gavotte", "Op. 23", "", "", "dance"],
    ["op24", "Mazurka No. 2", "Op. 24", "", "", "mazurka"],
    ["op52", "Six Études", "Op. 52", "1877", "", "virtuoso"],
    ["op52n6", "Étude en forme de valse", "Op. 52 No. 6", "1877", "", "virtuoso waltz"],
    ["op56", "Menuet et valse", "Op. 56", "", "", "minuet waltz"],
    ["op66", "Mazurka No. 3", "Op. 66", "", "", "mazurka"],
    ["op72", "Album pour piano", "Op. 72", ""],
    ["op80", "Souvenir d'Italie", "Op. 80", ""],
    ["op85", "Les cloches du soir", "Op. 85", ""],
    ["op88", "Valse canariote", "Op. 88", "", "", "waltz"],
    ["op90", "Suite for piano", "Op. 90", ""],
    ["op97", "Thème varié", "Op. 97", "", "", "variations"],
    ["op100", "Souvenir d'Ismaïlia", "Op. 100", ""],
    ["op104", "Valse mignonne", "Op. 104", "", "", "waltz"],
    ["op110", "Valse nonchalante", "Op. 110", "", "", "waltz"],
    ["op111", "Six Études", "Op. 111", "1899", "", "virtuoso"],
    ["op111n6", "Toccata (after the finale of Piano Concerto No. 5)", "Op. 111 No. 6", "1899", "", "virtuoso"],
    ["op120", "Valse langoureuse", "Op. 120", "", "", "waltz"],
    ["op135", "Six Études for the left hand", "Op. 135", "1912", "", "virtuoso"],
    ["op139", "Valse gaie", "Op. 139", "", "", "waltz"],
    ["op161", "Six Fugues", "Op. 161", "1920", "", "fugue"]
  ]],
  ["Works for two pianos", "key", "", [
    ["op35", "Variations on a Theme of Beethoven", "Op. 35", "1874", "", "variations"],
    ["op77", "Polonaise", "Op. 77", "", "", "polonaise"],
    ["op87", "Scherzo", "Op. 87", ""],
    ["op96", "Caprice arabe", "Op. 96", "", "", "folk"],
    ["op106", "Caprice héroïque", "Op. 106", ""]
  ]],
  ["Organ music", "key", "", [
    ["fantaisie1", "Fantaisie No. 1 in E♭ major", "", "1857"],
    ["op9", "Bénédiction nuptiale", "Op. 9", ""],
    ["op7", "Trois rhapsodies sur des cantiques bretons", "Op. 7", "1866", "", "folk sacred"],
    ["op99", "Three Preludes and Fugues", "Op. 99", "1894", "", "fugue"],
    ["op101", "Fantaisie No. 2 in D♭ major", "Op. 101", "1895"],
    ["op109", "Three Preludes and Fugues", "Op. 109", "1898", "", "fugue"],
    ["op150", "Sept improvisations", "Op. 150", ""],
    ["op157", "Fantaisie No. 3 in C major", "Op. 157", "1919"]
  ]],
  ["Masses and sacred choral works", "chor", "sacred", [
    ["messe", "Messe", "Op. 4", "1856"],
    ["noel", "Oratorio de Noël (Christmas Oratorio)", "Op. 12", "1858"],
    ["deluge", "Le déluge, oratorio", "Op. 45", "1875"],
    ["requiem", "Requiem", "Op. 54", "1878", "", "lament"],
    ["terrepromise", "La terre promise (The Promised Land), oratorio", "", "1913"]
  ]],
  ["Secular choral works", "chor", "", [
    ["promethee", "Les noces de Prométhée, cantata", "Op. 19", "1867"],
    ["lyre", "La lyre et la harpe, cantata", "Op. 57", "1879"],
    ["op114", "La nuit, for soprano, female chorus and orchestra", "Op. 114", ""],
    ["op115", "Le feu céleste, cantata", "Op. 115", ""]
  ]],
  ["Songs", "song", "", [
    ["persanes", "Mélodies persanes", "Op. 26", "1870"],
    ["macabresong", "Danse macabre (song on a poem by Henri Cazalis)", "", "1872"],
    ["op82", "La fiancée du timbalier, for voice and orchestra", "Op. 82", ""]
  ]]
]);
