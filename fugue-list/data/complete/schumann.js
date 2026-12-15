// Robert Schumann: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Robert_Schumann
// Complete for the orchestral, concertante, chamber, stage and large choral works and for the named piano works and sets;
// songs, duets and part-songs are one entry per opus or collection, plus the best-known single songs and piano pieces.
// Left out: the unnumbered posthumous piano fragments (5 Short Pieces, Romanza in F, Hasche-Mann) and arrangements of his own works.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sym1") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("schumann", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in B♭ major (“Spring”)", "Op. 38", "1841"],
    ["sym2", "Symphony No. 2 in C major", "Op. 61", "1845–46"],
    ["sym3", "Symphony No. 3 in E♭ major (“Rhenish”)", "Op. 97", "1850"],
    ["sym4", "Symphony No. 4 in D minor", "Op. 120", "1841, rev. 1851"],
    ["zwickau", "Symphony in G minor (“Zwickau”, unfinished)", "WoO 29", "1832–33"]
  ]],
  ["Concertos", "conc", "", [
    ["pc", "Piano Concerto in A minor", "Op. 54", "1841–45"],
    ["cello", "Cello Concerto in A minor", "Op. 129", "1850"],
    ["vc", "Violin Concerto in D minor", "WoO 23", "1853"],
    ["op86", "Konzertstück in F major for four horns and orchestra", "Op. 86", "1849"],
    ["op92", "Introduction and Allegro appassionato in G major for piano and orchestra", "Op. 92", "1849"],
    ["op131", "Fantasy in C major for violin and orchestra", "Op. 131", "1853"],
    ["op134", "Introduction and Concert Allegro in D minor for piano and orchestra", "Op. 134", "1853"]
  ]],
  ["Overtures", "orch", "", [
    ["op52", "Overture, Scherzo and Finale in E major", "Op. 52", "1841"],
    ["op100", "Overture “Die Braut von Messina” (The Bride of Messina)", "Op. 100", "1850–51"],
    ["op128", "Overture “Julius Caesar”", "Op. 128", "1851"],
    ["op136", "Overture “Hermann und Dorothea”", "Op. 136", "1851"]
  ]],
  ["Piano cycles", "key", "", [
    ["op2", "Papillons", "Op. 2", "1829–31", "", "programme dance"],
    ["davids", "Davidsbündlertänze", "Op. 6", "1837"],
    ["carnaval", "Carnaval", "Op. 9", "1834–35"],
    ["op12", "Fantasiestücke", "Op. 12", "1837"],
    ["op12n2", "Aufschwung (from “Fantasiestücke”)", "Op. 12 No. 2", "1837"],
    ["op12n3", "Warum? (from “Fantasiestücke”)", "Op. 12 No. 3", "1837"],
    ["kinderszenen", "Kinderszenen (Scenes from Childhood)", "Op. 15", "1838"],
    ["op15n7", "Träumerei (from “Kinderszenen”)", "Op. 15 No. 7", "1838"],
    ["kreisleriana", "Kreisleriana", "Op. 16", "1838, rev. 1850"],
    ["op21", "Novelletten", "Op. 21", "1838"],
    ["op23", "Nachtstücke (Night Pieces)", "Op. 23", "1839"],
    ["op26", "Faschingsschwank aus Wien (Carnival Jest from Vienna)", "Op. 26", "1839", "", "programme"],
    ["op68", "Album for the Young (Album für die Jugend)", "Op. 68", "1848"],
    ["op68n8", "Wilder Reiter (The Wild Horseman, from “Album for the Young”)", "Op. 68 No. 8", "1848"],
    ["op68n10", "Fröhlicher Landmann (The Happy Farmer, from “Album for the Young”)", "Op. 68 No. 10", "1848"],
    ["woo16", "Additional pieces for the “Album for the Young”", "WoO 16, WoO 30", "1848"],
    ["waldszenen", "Waldszenen (Forest Scenes)", "Op. 82", "1848–49"],
    ["op82n7", "Vogel als Prophet (Bird as Prophet, from “Waldszenen”)", "Op. 82 No. 7", "1848–49", "", "programme nature"],
    ["op99", "Bunte Blätter", "Op. 99", "1836–49"],
    ["op124", "Albumblätter (Album Leaves)", "Op. 124", "1832–45"],
    ["op133", "Gesänge der Frühe (Songs of Dawn)", "Op. 133", "1853"]
  ]],
  ["Piano sonatas and single pieces", "key", "", [
    ["op11", "Piano Sonata No. 1 in F♯ minor", "Op. 11", "1833–35"],
    ["op22", "Piano Sonata No. 2 in G minor", "Op. 22", "1833–35, rev. 1838"],
    ["op14", "Piano Sonata No. 3 in F minor (“Concerto without Orchestra”)", "Op. 14", "1836, rev. 1853"],
    ["op118", "Three Piano Sonatas for the Young", "Op. 118", "1853"],
    ["woo5", "Scherzo and Presto passionato", "WoO 5", "1835"],
    ["fantasie", "Fantasie in C major", "Op. 17", "1836, rev. 1839"],
    ["op7", "Toccata in C major", "Op. 7", "1832", "", "virtuoso"],
    ["op8", "Allegro in B minor", "Op. 8", "1831"],
    ["arabeske", "Arabeske in C major", "Op. 18", "1839"],
    ["op19", "Blumenstück in D♭ major (Flower Piece)", "Op. 19", "1839"],
    ["op20", "Humoreske in B♭ major", "Op. 20", "1839"],
    ["op4", "Intermezzi", "Op. 4", "1832"],
    ["op28", "Three Romances", "Op. 28", "1839"],
    ["op32", "Four Piano Pieces (Scherzo, Gigue, Romance and Fughette)", "Op. 32", "1838–39"],
    ["op76", "Four Marches", "Op. 76", "1849"],
    ["op111", "Three Fantasiestücke", "Op. 111", "1851"],
    ["woo28", "Supplement to the “Fantasiestücke” Op. 12", "WoO 28", "1837"]
  ]],
  ["Piano variations and studies", "key", "", [
    ["op1", "Variations on the Name “Abegg”", "Op. 1", "1830", "", "variations"],
    ["op5", "Impromptus on a Theme by Clara Wieck", "Op. 5", "1833, rev. 1850", "", "variations"],
    ["symphonic", "Symphonic Études", "Op. 13", "1834"],
    ["woo6", "Supplementary Variations for the “Symphonic Études”", "WoO 6", "1837", "", "variations"],
    ["woo31", "Studies in the Form of Free Variations on a Theme by Beethoven", "WoO 31", "1831–35", "", "variations"],
    ["woo24", "Geistervariationen (Variations in E♭ major on an Original Theme)", "WoO 24", "1854", "", "variations"],
    ["op3", "Studies after Caprices by Paganini", "Op. 3", "1832", "", "virtuoso"],
    ["op10", "Six Concert Studies on Caprices by Paganini", "Op. 10", "1833", "", "virtuoso"]
  ]],
  ["Song cycles and collections", "song", "", [
    ["dichterliebe", "Dichterliebe", "Op. 48", "1840"],
    ["op48n1", "Im wunderschönen Monat Mai (from “Dichterliebe”)", "Op. 48 No. 1", "1840"],
    ["op48n7", "Ich grolle nicht (from “Dichterliebe”)", "Op. 48 No. 7", "1840"],
    ["frauenliebe", "Frauenliebe und -leben (Chamisso)", "Op. 42", "1840"],
    ["liederkreis", "Liederkreis (Eichendorff)", "Op. 39", "1840"],
    ["op39n5", "Mondnacht (from “Liederkreis”)", "Op. 39 No. 5", "1840", "", "nature"],
    ["op39n12", "Frühlingsnacht (from “Liederkreis”)", "Op. 39 No. 12", "1840", "", "nature"],
    ["op24", "Liederkreis (Heine), 9 songs", "Op. 24", "1840"],
    ["op25", "Myrthen, 26 songs", "Op. 25", "1840"],
    ["op25n1", "Widmung (from “Myrthen”)", "Op. 25 No. 1", "1840"],
    ["op25n3", "Der Nussbaum (from “Myrthen”)", "Op. 25 No. 3", "1840", "", "nature"],
    ["op25n7", "Die Lotosblume (from “Myrthen”)", "Op. 25 No. 7", "1840", "", "nature"],
    ["op25n24", "Du bist wie eine Blume (from “Myrthen”)", "Op. 25 No. 24", "1840"],
    ["op35", "Twelve Songs on poems by Kerner", "Op. 35", "1840"],
    ["op36", "Six Songs on poems by Reinick (“Liederbuch eines Malers”)", "Op. 36", "1840"],
    ["op37", "Twelve Songs from Rückert's “Liebesfrühling” (Nos. 2, 4 and 11 by Clara Schumann)", "Op. 37", "1840"],
    ["op79", "Song Album for the Young (Liederalbum für die Jugend), 29 songs", "Op. 79", "1849"],
    ["op98a", "Songs from Goethe's “Wilhelm Meister”", "Op. 98a", "1849"],
    ["op135", "Poems of Queen Mary Stuart (Gedichte der Königin Maria Stuart)", "Op. 135", "1852"]
  ]],
  ["Songs", "song", "", [
    ["op27", "Lieder und Gesänge, Vol. I (5 songs)", "Op. 27", "1840"],
    ["op30", "Three Songs on poems by Geibel", "Op. 30", "1840"],
    ["op31", "Three Songs on poems by Chamisso", "Op. 31", "1840"],
    ["op40", "Five Songs", "Op. 40", "1840"],
    ["op45", "Romances and Ballads, Vol. I (3 songs)", "Op. 45", "1840"],
    ["op49", "Romances and Ballads, Vol. II (3 songs)", "Op. 49", "1840"],
    ["op49n1", "Die beiden Grenadiere (The Two Grenadiers)", "Op. 49 No. 1", "1840"],
    ["op51", "Lieder und Gesänge, Vol. II (5 songs)", "Op. 51", "1842"],
    ["op53", "Romances and Ballads, Vol. III (3 songs)", "Op. 53", "1840"],
    ["op57", "Belsatzar, ballad (Heine)", "Op. 57", "1840"],
    ["op64", "Romances and Ballads, Vol. IV (3 songs)", "Op. 64", "1841–47"],
    ["op77", "Lieder und Gesänge, Vol. III (5 songs)", "Op. 77", "1841–50"],
    ["op83", "Three Songs", "Op. 83", "1850"],
    ["op87", "Der Handschuh, ballad (Schiller)", "Op. 87", "1850"],
    ["op89", "Six Songs on poems by Wilfried von der Neun", "Op. 89", "1850"],
    ["op90", "Six Songs on poems by Lenau, and Requiem", "Op. 90", "1850", "", "lament"],
    ["op95", "Three Songs from Byron's “Hebrew Melodies”", "Op. 95", "1849"],
    ["op96", "Lieder und Gesänge, Vol. IV", "Op. 96", "1850"],
    ["op104", "Seven Songs on poems by Elisabeth Kulmann", "Op. 104", "1851"],
    ["op107", "Six Songs", "Op. 107", "1851–52"],
    ["op117", "Four Hussar Songs on poems by Lenau, for baritone", "Op. 117", "1851"],
    ["op119", "Three Poems from “Die Waldlieder” (Pfarrius)", "Op. 119", "1851", "", "nature"],
    ["op125", "Five Cheerful Songs (Fünf heitere Gesänge)", "Op. 125", "1851"],
    ["op127", "Five Lieder und Gesänge", "Op. 127", "1850–51"],
    ["op142", "Four Songs", "Op. 142", "1852"],
    ["op106", "Schön Hedwig, ballad for declamation and piano", "Op. 106", "1849"],
    ["op122", "Two Ballads for declamation and piano (“Ballade vom Heideknaben” and “Die Flüchtlinge”)", "Op. 122", "1852"]
  ]],
  ["Piano quintet and quartets", "cham", "", [
    ["quintet", "Piano Quintet in E♭ major", "Op. 44", "1842"],
    ["op47", "Piano Quartet in E♭ major", "Op. 47", "1842"],
    ["woo32", "Piano Quartet in C minor", "WoO 32", "1829"]
  ]],
  ["Piano trios", "cham", "", [
    ["op63", "Piano Trio No. 1 in D minor", "Op. 63", "1847"],
    ["op80", "Piano Trio No. 2 in F major", "Op. 80", "1847"],
    ["op110", "Piano Trio No. 3 in G minor", "Op. 110", "1851"],
    ["op88", "Fantasiestücke for piano trio", "Op. 88", "1842"]
  ]],
  ["String quartets", "cham", "", [
    ["op41n1", "String Quartet No. 1 in A minor", "Op. 41 No. 1", "1842"],
    ["op41n2", "String Quartet No. 2 in F major", "Op. 41 No. 2", "1842"],
    ["op41n3", "String Quartet No. 3 in A major", "Op. 41 No. 3", "1842"]
  ]],
  ["Violin sonatas", "cham", "", [
    ["op105", "Violin Sonata No. 1 in A minor", "Op. 105", "1851"],
    ["op121", "Violin Sonata No. 2 in D minor", "Op. 121", "1851"],
    ["woo2", "Violin Sonata No. 3 in A minor", "WoO 2", "1853"],
    ["fae", "F-A-E Sonata for violin and piano (with Brahms and Dietrich)", "", ""]
  ]],
  ["Duos and other chamber works", "cham", "", [
    ["op70", "Adagio and Allegro in A♭ major for horn (or violin) and piano", "Op. 70", "1849"],
    ["op73", "Fantasiestücke for clarinet (or violin) and piano", "Op. 73", "1849"],
    ["op94", "Three Romances for oboe (or violin, or clarinet) and piano", "Op. 94", "1849"],
    ["op102", "Five Pieces in Folk Style (Fünf Stücke im Volkston) for cello and piano", "Op. 102", "1849", "", "folk"],
    ["op113", "Märchenbilder (Fairy-Tale Pictures) for viola and piano", "Op. 113", "1851"],
    ["op132", "Märchenerzählungen (Fairy-Tale Narrations) for clarinet, viola and piano", "Op. 132", "1853"],
    ["woo10", "Andante and Variations for two pianos, two cellos and horn (original version of Op. 46)", "WoO 10", "1843", "", "variations"]
  ]],
  ["Opera and stage music", "opera", "opera", [
    ["genoveva", "Genoveva", "Op. 81", "1844–48"],
    ["manfred", "Manfred, overture and incidental music to Byron's dramatic poem", "Op. 115", "1848–49", "orch", "-opera"]
  ]],
  ["Oratorios and works for chorus and orchestra", "chor", "", [
    ["op50", "Das Paradies und die Peri, oratorio", "Op. 50", "1841–43"],
    ["faust", "Scenes from Goethe's Faust", "WoO 3", "1844–53"],
    ["op112", "Der Rose Pilgerfahrt (The Pilgrimage of the Rose), fairy tale for soloists, chorus and orchestra", "Op. 112", "1851"],
    ["op116", "Der Königssohn, ballad for soloists, chorus and orchestra", "Op. 116", "1851"],
    ["op139", "Des Sängers Fluch, ballad for soloists, chorus and orchestra", "Op. 139", "1852"],
    ["op140", "Vom Pagen und der Königstochter, ballad for soloists, chorus and orchestra", "Op. 140", "1852"],
    ["op143", "Das Glück von Edenhall, ballad for soloists, chorus and orchestra", "Op. 143", "1853"],
    ["op98b", "Requiem für Mignon, for soloists, chorus and orchestra", "Op. 98b", "1849", "", "lament"],
    ["op108", "Nachtlied, for chorus and orchestra", "Op. 108", "1849", "", "nature"],
    ["op84", "Beim Abschied zu singen, for chorus and winds", "Op. 84", "1848"],
    ["op123", "Festival Overture on the “Rheinweinlied”, with chorus", "Op. 123", "1853"],
    ["op144", "Neujahrslied, for chorus and orchestra", "Op. 144", "1849–50"]
  ]],
  ["Masses and sacred works", "chor", "sacred", [
    ["op147", "Missa sacra in C minor", "Op. 147", "1852"],
    ["op148", "Requiem in D♭ major", "Op. 148", "1852", "", "lament"],
    ["op71", "Adventlied, for soprano, chorus and orchestra", "Op. 71", "1848"],
    ["op93", "Motet “Verzweifle nicht im Schmerzenstal”, for male double chorus", "Op. 93", "1849–52"]
  ]],
  ["Fugues, canons and pedal-piano works", "key", "fugue", [
    ["bach", "Six Fugues on B-A-C-H for organ or pedal piano", "Op. 60", "1845"],
    ["canons", "Studies in Canonic Form for pedal piano", "Op. 56", "1845"],
    ["op58", "Sketches for pedal piano", "Op. 58", "1845", "", "-fugue"],
    ["op72", "Four Fugues", "Op. 72", "1845"],
    ["op126", "Seven Pieces in Fughetta Form", "Op. 126", "1853"],
    ["woo4", "Canon for Alexis (Kanon für Alexis)", "WoO 4", "1832–33"]
  ]],
  ["Piano duets and two pianos", "key", "", [
    ["op46", "Andante and Variations in B♭ major for two pianos", "Op. 46", "1843", "", "variations"],
    ["op66", "Bilder aus Osten (Pictures from the East), six impromptus for piano four hands", "Op. 66", "1848", "", "programme"],
    ["op85", "Twelve Piano Pieces for Young and Older Children, for piano four hands", "Op. 85", "1849"],
    ["op85n12", "Abendlied (from Op. 85)", "Op. 85 No. 12", "1849"],
    ["op109", "Ball-Scenen (Scenes from a Ball), for piano four hands", "Op. 109", "1851", "", "dance"],
    ["op130", "Kinderball (Children's Ball), for piano four hands", "Op. 130", "1853", "", "dance"],
    ["woo20", "Eight Polonaises for piano four hands", "WoO 20", "1828", "", "polonaise"]
  ]],
  ["Duets and vocal ensembles", "song", "", [
    ["op29", "Three Songs on poems by Geibel, for vocal ensemble and piano", "Op. 29", "1840"],
    ["op34", "Four Duets for soprano and tenor", "Op. 34", "1840"],
    ["op43", "Three Duets", "Op. 43", "1840"],
    ["op74", "Spanisches Liederspiel, for solo voices and vocal quartet with piano", "Op. 74", "1849"],
    ["op78", "Four Duets for soprano and tenor", "Op. 78", "1849"],
    ["op101", "Minnespiel, from Rückert's “Liebesfrühling”, for solo voices and vocal quartet with piano", "Op. 101", "1849"],
    ["op103", "Mädchenlieder (Kulmann), for two sopranos and piano", "Op. 103", "1851"],
    ["op114", "Three Songs for three female voices and piano", "Op. 114", "1853"],
    ["op138", "Spanische Liebeslieder, for solo voices and vocal quartet with piano four hands", "Op. 138", "1849"]
  ]],
  ["Part-songs", "chor", "", [
    ["op33", "Six Songs for male chorus", "Op. 33", "1840"],
    ["op55", "Five Songs on poems by Robert Burns, for chorus", "Op. 55", "1846"],
    ["op59", "Four Songs for chorus", "Op. 59", "1846"],
    ["op62", "Three Songs for male chorus", "Op. 62", "1847"],
    ["op65", "Ritornelle in canonischen Weisen (Rückert), for male voices", "Op. 65", "1847", "", "fugue"],
    ["op67", "Romances and Ballads for chorus, Vol. I", "Op. 67", "1849"],
    ["op75", "Romances and Ballads for chorus, Vol. II", "Op. 75", "1849"],
    ["op145", "Romances and Ballads for chorus, Vol. III", "Op. 145", "1849–51"],
    ["op146", "Romances and Ballads for chorus, Vol. IV", "Op. 146", "1849"],
    ["op69", "Romances for women's chorus, Vol. I", "Op. 69", "1849"],
    ["op91", "Romances for women's chorus, Vol. II", "Op. 91", "1849"],
    ["op137", "Five Hunting Songs (Jagdlieder) for male chorus, with four horns ad lib.", "Op. 137", "1849"],
    ["op141", "Four Songs for double chorus", "Op. 141", "1849"],
    ["woo13", "Freiheitsgesang I–III, for male chorus", "WoO 13–15", "1848"],
    ["woo18", "Hirtenknaben-Gesang", "WoO 18", "1846"],
    ["woo12", "Canon for male voices", "WoO 12", "1847", "", "fugue"],
    ["woo17", "Canon for male voices", "WoO 17", "1847", "", "fugue"]
  ]]
]);
