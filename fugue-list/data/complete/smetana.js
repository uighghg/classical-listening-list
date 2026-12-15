// Bedřich Smetana: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Bed%C5%99ich_Smetana
// Catalogue: Smetana's opus number where the page gives one and it is not shared with another work, otherwise the
// Berkovec (JB) number, otherwise the Bartoš (B.) or Teige (T.) number. The page's table is partly misaligned, so its
// B. numbers for the later works (Má vlast, Dreams, Evening Songs) are not used. The page gives Op. 4 to both the
// Festive Overture and Sketches I and Op. 6 to both the Festive Symphony and the Bagatelles and Impromptus; the overture
// and the bagatelles carry their JB numbers. Czech Dances II is Op. 21 on the page; it carries JB 1:114 beside Book I.
// Sets whose pieces the page names by key are split (Má vlast, Sketches, Dreams, polka sets, Czech Dances, organ preludes).
// The titles of the six Dreams and the ten Czech Dances of Book II are not on the page.
// Folded or left out: the piano-duet version of the Six Preludes (B. 52) is the organ set; the piano version of The Country
// Woman is filed with the orchestral one; the C major polka revision of Ball-Vision, the 1883 second version of the Bettina
// Polka and the Scherzo-Étude (first version of the Concert Étude) are filed with those works; sets the page lists without
// keys (Five Waltzes, Bagatelles and Impromptus, Six Characteristic Pieces Op. 1, the Album Leaf sets, Four Polkas from the
// 1850s, Three Female Choruses, Two Slogans, Evening Songs) are one entry each; “Fragments and Sketches” is left out.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "vlast") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("smetana", [
  ["Symphonic poems", "orch", "programme", [
    ["vlast", "Má vlast (My Country)", "JB 1:112", "1872–79"],
    ["vysehrad", "Má vlast No. 1: Vyšehrad", "JB 1:112 No. 1", "1872–74", "", "folk"],
    ["vltava", "Má vlast No. 2: Vltava (The Moldau)", "JB 1:112 No. 2", "1874", "", "folk nature"],
    ["sarka", "Má vlast No. 3: Šárka", "JB 1:112 No. 3", "1875", "", "folk"],
    ["luhy", "Má vlast No. 4: From Bohemian Woods and Fields (Z českých luhů a hájů)", "JB 1:112 No. 4", "1875", "", "folk nature"],
    ["tabor", "Má vlast No. 5: Tábor", "JB 1:112 No. 5", "1878", "", "folk"],
    ["blanik", "Má vlast No. 6: Blaník", "JB 1:112 No. 6", "1879", "", "folk"],
    ["richard3", "Richard III", "Op. 11", "1857–58"],
    ["wallenstein", "Wallenstein’s Camp (Valdštýnův tábor)", "Op. 14", "1858–59"],
    ["hakon", "Hakon Jarl", "Op. 16", "1860–61"]
  ]],
  ["Operas", "opera", "opera", [
    ["bride", "The Bartered Bride (Prodaná nevěsta)", "JB 1:100", "1863–66"],
    ["brandenburgers", "The Brandenburgers in Bohemia (Braniboři v Čechách)", "JB 1:87", "1862–63"],
    ["dalibor", "Dalibor", "JB 1:101", "1865–67, rev. 1870"],
    ["libuse", "Libuše", "JB 1:102", "1869–72"],
    ["twowidows", "The Two Widows (Dvě vdovy)", "JB 1:108", "1873–74, rev. 1877"],
    ["kiss", "The Kiss (Hubička)", "JB 1:104", "1875–76"],
    ["secret", "The Secret (Tajemství)", "JB 1:110", "1877–78"],
    ["devilswall", "The Devil’s Wall (Čertova stěna)", "JB 1:122", "1879–82"],
    ["viola", "Viola (fragment)", "JB 2:48", "1874, 1883–84"]
  ]],
  ["Chamber works", "cham", "", [
    ["quartet1", "String Quartet No. 1 in E minor (“From My Life”)", "JB 1:105", "1876"],
    ["sq2", "String Quartet No. 2 in D minor", "JB 1:124", "1882–83"],
    ["trio", "Piano Trio in G minor", "Op. 15", "1855, rev. 1857"],
    ["homeland1", "From My Homeland (Z domoviny) No. 1 in A major, for violin and piano", "JB 1:118 No. 1", "1879–80", "", "folk"],
    ["homeland2", "From My Homeland (Z domoviny) No. 2 in G minor, for violin and piano", "JB 1:118 No. 2", "1879–80", "", "folk"],
    ["siljsem", "Fantasy on a Bohemian Song (“Sil jsem proso”) in G minor, for violin and piano", "JB 1:12", "1843", "", "folk"]
  ]],
  ["Orchestral works", "orch", "", [
    ["festsym", "Festive Symphony (Triumph-Symphonie) in E major", "Op. 6", "1853–54, rev. 1881"],
    ["festov", "Festive Overture (Jubel-Ouvertüre) in D major", "JB 1:39", "1848–49"],
    ["faust", "Doctor Faust, Prelude to a Puppet Play by Matěj Kopecký, in C minor", "JB 1:85", "1862", "", "programme"],
    ["oldrich", "Oldřich and Božena, Prelude to a Puppet Play, in C major", "JB 1:88", "1863", "", "programme"],
    ["shakesmarch", "Solemn March for the Shakespeare Celebrations in E major", "Op. 20", "1864"],
    ["fanfares", "Fanfares for Shakespeare’s Richard III, for brass and timpani", "JB 1:92", "1867"],
    ["solprelude", "Solemn Prelude for the Laying of the Foundation Stone of the National Theatre, in C major", "JB 1:95", "1868"],
    ["fisherman", "The Fisherman (Rybář), for harmonium, harp and strings", "JB 1:97", "1869"],
    ["libusejudge", "Libuše’s Judgement (Libušin soud), music for a tableau vivant", "JB 1:98", "1869", "", "programme"],
    ["carnival", "The Prague Carnival (Pražský karneval): Introduction and Polonaise", "JB 1:126", "1882–83", "", "polonaise"],
    ["minuetorch", "Minuet in B♭ major", "JB 1:10", "c. 1842", "", "minuet"],
    ["bayadere", "Bayadere Galop (Galopp bajadérek) in C major", "JB 1:11", "c. 1842", "", "polka"],
    ["ourgirls", "To Our Girls (Našim děvám), polka in D major", "JB 1:86", "1862–63", "", "polka"],
    ["venkovanka", "The Country Woman (Venkovanka), polka in G major (also for piano)", "JB 1:115", "1879", "", "polka"]
  ]],
  ["Czech Dances", "key", "folk", [
    ["czd1n1", "Czech Dances, Book I: Polka No. 1 in F♯ minor", "JB 1:107 No. 1", "1877", "", "polka"],
    ["czd1n2", "Czech Dances, Book I: Polka No. 2 in A minor", "JB 1:107 No. 2", "1877", "", "polka"],
    ["czd1n3", "Czech Dances, Book I: Polka No. 3 in F major", "JB 1:107 No. 3", "1877", "", "polka"],
    ["czd1n4", "Czech Dances, Book I: Polka No. 4 in B♭ major", "JB 1:107 No. 4", "1877", "", "polka"],
    ["czd2n1", "Czech Dances, Book II No. 1: Furiant", "JB 1:114 No. 1", "1879", "", "hungarian"],
    ["czd2n2", "Czech Dances, Book II No. 2: Slepička (The Little Hen)", "JB 1:114 No. 2", "1879", "", "hungarian"],
    ["czd2n3", "Czech Dances, Book II No. 3: Oves (Oats)", "JB 1:114 No. 3", "1879", "", "hungarian"],
    ["czd2n4", "Czech Dances, Book II No. 4: Medvěd (The Bear)", "JB 1:114 No. 4", "1879", "", "hungarian"],
    ["czd2n5", "Czech Dances, Book II No. 5: Cibulička (The Little Onion)", "JB 1:114 No. 5", "1879", "", "hungarian"],
    ["czd2n6", "Czech Dances, Book II No. 6: Dupák", "JB 1:114 No. 6", "1879", "", "hungarian"],
    ["czd2n7", "Czech Dances, Book II No. 7: Hulán (The Lancer)", "JB 1:114 No. 7", "1879", "", "hungarian"],
    ["czd2n8", "Czech Dances, Book II No. 8: Obkročák", "JB 1:114 No. 8", "1879", "", "hungarian"],
    ["czd2n9", "Czech Dances, Book II No. 9: Sousedská", "JB 1:114 No. 9", "1879", "", "hungarian"],
    ["czd2n10", "Czech Dances, Book II No. 10: Skočná", "JB 1:114 No. 10", "1879", "", "hungarian"]
  ]],
  ["Polkas", "key", "polka", [
    ["louisina", "Louisina Polka in D major", "JB 1:1", "1840"],
    ["georgina", "Georgina Polka (Jiřinková polka) in D major", "JB 1:2", "1840"],
    ["studentlife", "From Student Life (Ze studentského života), polka in C major", "JB 1:9", "c. 1842, rev. 1858"],
    ["pilsen", "Souvenir of Pilsen (Vzpomínka na Plzeň), polka in E♭ major", "JB 1:17", "1843–44"],
    ["polkaeb", "Polka in E♭ major", "JB 1:28", "1846"],
    ["salon1", "Salon Polka No. 1 in F♯ major", "Op. 7 No. 1", "1848–54"],
    ["salon2", "Salon Polka No. 2 in F minor", "Op. 7 No. 2", "1848–54"],
    ["salon3", "Salon Polka No. 3 in E major", "Op. 7 No. 3", "1848–54"],
    ["polkas1850s", "Four Polkas from the 1850s (Polky z let padesátých)", "JB 1:55–57, 1:63", "1852–54, completed 1883"],
    ["poetic1", "Poetic Polka No. 1 in E♭ major", "Op. 8 No. 1", "1854"],
    ["poetic2", "Poetic Polka No. 2 in G minor", "Op. 8 No. 2", "1854"],
    ["poetic3", "Poetic Polka No. 3 in A♭ major", "Op. 8 No. 3", "1854"],
    ["ballvision", "Ball-Vision (Vidění na plese), polka-rhapsody in A minor", "JB 1:71", "1858"],
    ["bettina", "Bettina Polka in C major", "JB 1:74", "1859, rev. 1883"],
    ["boheme1n1", "Souvenir de Bohême en forme de polkas I, No. 1 in A minor", "Op. 12 No. 1", "1859–60", "", "folk"],
    ["boheme1n2", "Souvenir de Bohême en forme de polkas I, No. 2 in E minor", "Op. 12 No. 2", "1859–60", "", "folk"],
    ["boheme2n1", "Souvenir de Bohême en forme de polkas II, No. 1 in E minor", "Op. 13 No. 1", "1859–60", "", "folk"],
    ["boheme2n2", "Souvenir de Bohême en forme de polkas II, No. 2 in E♭ major", "Op. 13 No. 2", "1859–60", "", "folk"],
    ["widowspolka", "Polka from The Two Widows (Polka z Dvou vdov) in C major", "", "1874", "", "opera"]
  ]],
  ["Character pieces", "key", "", [
    ["dreams1", "Dreams (Sny) No. 1 in E♭ major (“Faded Happiness”)", "JB 1:103 No. 1", "1874–75"],
    ["dreams2", "Dreams (Sny) No. 2 in F minor (“Consolation”)", "JB 1:103 No. 2", "1874–75"],
    ["dreams3", "Dreams (Sny) No. 3 in A minor (“In Bohemia”)", "JB 1:103 No. 3", "1874–75", "", "folk"],
    ["dreams4", "Dreams (Sny) No. 4 in E major (“In the Salon”)", "JB 1:103 No. 4", "1874–75"],
    ["dreams5", "Dreams (Sny) No. 5 in B minor (“By the Castle”)", "JB 1:103 No. 5", "1874–75"],
    ["dreams6", "Dreams (Sny) No. 6 in G minor (“Czech Peasants’ Festival”)", "JB 1:103 No. 6", "1874–75", "", "folk"],
    ["op1", "Six Characteristic Pieces (Šest charakteristických skladeb)", "Op. 1", "1847–48"],
    ["sketches1n1", "Sketches I (Črty) No. 1 in F♯ minor", "Op. 4 No. 1", "1848–57"],
    ["sketches1n2", "Sketches I (Črty) No. 2 in B major", "Op. 4 No. 2", "1848–57"],
    ["sketches1n3", "Sketches I (Črty) No. 3 in A♭ major", "Op. 4 No. 3", "1848–57"],
    ["sketches1n4", "Sketches I (Črty) No. 4 in G♯ minor", "Op. 4 No. 4", "1848–57"],
    ["sketches2n1", "Sketches II (Črty) No. 1 in F♯ major", "Op. 5 No. 1", "1848–57"],
    ["sketches2n2", "Sketches II (Črty) No. 2 in G♯ minor", "Op. 5 No. 2", "1848–57"],
    ["sketches2n3", "Sketches II (Črty) No. 3 in D♭ major", "Op. 5 No. 3", "1848–57"],
    ["sketches2n4", "Sketches II (Črty) No. 4 in F minor", "Op. 5 No. 4", "1848–57"],
    ["wedding1", "Wedding Scenes (Svatební scény) No. 1 in C major", "JB 1:44 No. 1", "1849", "", "programme"],
    ["wedding2", "Wedding Scenes (Svatební scény) No. 2 in A♭ major", "JB 1:44 No. 2", "1849", "", "programme"],
    ["wedding3", "Wedding Scenes (Svatební scény) No. 3 in A major", "JB 1:44 No. 3", "1849", "", "programme"],
    ["macbeth", "Macbeth and the Witches (Macbeth a čarodějnice) in G minor", "JB 1:75", "1859", "", "programme"],
    ["forest", "Forest Impressions and Emotions (Lesní city a dojmy): Nocturne in F minor", "JB 1:31", "1847, 1855", "", "nature"],
    ["charpiece", "Characteristic Piece in C♭ major", "JB 1:34", "1847–48"],
    ["duo", "Duo without Words (Duo beze slov) in E major", "JB 1:13", "c. 1842"],
    ["rhapsodie", "Untitled Piece (“Rhapsodie”) in A♭ major", "JB 2:10", "1843"],
    ["mazcap", "Untitled Piece (“Mazurka-Capriccio”) in C♯ minor", "JB 1:15", "1843–44", "", "mazurka"],
    ["pensee", "Pensée fugitive in D minor", "JB 1:24", "1845"],
    ["romancebb", "Romance in B♭ major", "JB 1:33", "c. 1847, rev. 1883"],
    ["andanteeb", "Andante in E♭ major", "JB 1:62", "c. 1855"],
    ["andantefm", "Andante in F minor", "JB 1:117", "1880"],
    ["romancegm", "Romance in G minor", "JB 1:121", "1880"],
    ["cid", "Cid (incomplete)", "JB 2:42", "1857–58"],
    ["ballade", "Ballade in E minor (incomplete)", "JB 2:43", "1858"]
  ]],
  ["Études", "key", "virtuoso", [
    ["etudeprelude", "Étude in Prelude Form in C major", "B. A57", "1846"],
    ["etudesong", "Étude in Song Form in A minor", "B. A58", "1846"],
    ["concertetude", "Concert Étude in C major (originally Scherzo-Étude)", "JB 1:73", "1858–59"],
    ["seashore", "On the Seashore (Na břehu mořském), concert étude in G♯ minor", "Op. 17", "1861", "", "nature"]
  ]],
  ["Sonata, fantasies and variations", "key", "", [
    ["sonata", "Piano Sonata in G minor", "JB 3:24", "1846"],
    ["siljsemvar", "Characteristic Variations on the Czech Song “Sil jsem proso” in G major", "B. A60", "1846", "", "variations folk"],
    ["czechfantasy", "Concert Fantasy on Czech Folk Songs in B major", "JB 1:83", "1862", "", "folk"],
    ["daliborfantasy", "Fantasy on Themes from the Opera Dalibor (Z Dalibora)", "T. 100", "1868", "", "opera"],
    ["daliborpotpourri", "Potpourri on Themes from the Opera Dalibor (Motivy z opery Dalibor)", "T. 108", "1873", "", "opera"],
    ["neugierige", "Transcription of Schubert’s Der Neugierige in B major", "Op. 10", "1858"]
  ]],
  ["Impromptus and bagatelles", "key", "", [
    ["impromptuebm", "Impromptu in E♭ minor", "JB 1:4", "1841"],
    ["impromptubm", "Impromptu in B minor", "JB 1:5", "1841"],
    ["impromptuab", "Impromptu in A♭ major", "JB 1:6", "1842"],
    ["bagatelles", "Bagatelles and Impromptus (Bagately a impromptus), eight pieces", "JB 1:19", "1844"],
    ["allegrocap", "Allegro capriccioso in B minor", "JB 1:32", "c. 1847"],
    ["caprice", "Caprice in G minor", "JB 2:17", "1848", "", "virtuoso"]
  ]],
  ["Album leaves and miniatures", "key", "", [
    ["leaves1844", "Six Album Leaves (Šest lístků do památníku)", "JB 1:20–23, 1:25, 1:81", "1844–62"],
    ["leafgm", "Album Leaf in G minor", "JB 1:42", "1848–49"],
    ["leafeb", "Album Leaf in E♭ major", "", "1848–50"],
    ["leaffsm", "Album Leaf in F♯ minor", "", "1848–52"],
    ["leafe", "Album Leaf in E major", "", "1848–52"],
    ["leafgsm", "Album Leaf in G♯ minor", "", "1848–52"],
    ["leafa", "Album Leaf in A major", "JB 1:45", "c. 1849"],
    ["leafbb", "Album Leaf in B♭ major", "JB 1:46", "c. 1849"],
    ["op2", "Six Album Leaves (Šest lístků do památníku)", "Op. 2", "1849–50"],
    ["op3n1", "Album Leaf in E major", "Op. 3 No. 1", "1849–50"],
    ["op3n2", "Album Leaf in A major", "Op. 3 No. 2", "1849–50"],
    ["op3n3", "Album Leaf in F♯ minor", "Op. 3 No. 3", "1849–50"],
    ["leavest30", "Album Leaves (Skladby psané do památníku): six pieces in B minor, B♭ major, G major, B minor, E♭ minor and B♭ minor", "T. 30", "1849–50"],
    ["treasure1n1", "A Treasure of Melodies I (Poklad melodií) No. 1 in C major", "JB 1:48 No. 1", "1849–50"],
    ["treasure1n2", "A Treasure of Melodies I (Poklad melodií) No. 2 in A minor", "JB 1:48 No. 2", "1849–50"],
    ["treasure1n3", "A Treasure of Melodies I (Poklad melodií) No. 3 in G major", "JB 1:48 No. 3", "1849–50"],
    ["treasure2n1", "A Treasure of Melodies II (Poklad melodií) No. 1 in C major", "JB 1:49 No. 1", "1849–50"],
    ["treasure2n2", "A Treasure of Melodies II (Poklad melodií) No. 2 in G major", "JB 1:49 No. 2", "1849–50"],
    ["treasure2n3", "A Treasure of Melodies II (Poklad melodií) No. 3 in D major", "JB 1:49 No. 3", "1849–50"],
    ["treasure2n4", "A Treasure of Melodies II (Poklad melodií) No. 4 in A major", "JB 1:49 No. 4", "1849–50"],
    ["treasure2n5", "A Treasure of Melodies II (Poklad melodií) No. 5 in E major", "JB 1:49 No. 5", "1849–50"]
  ]],
  ["Galops, waltzes, quadrilles and marches", "key", "", [
    ["kvapik", "Galop (Kvapík) in D major", "JB 2:1", "1831–32", "", "polka"],
    ["galopbravoura", "Galopp di bravoura in B♭ major", "JB 1:3", "1840", "", "polka virtuoso"],
    ["waltzes", "Five Waltzes (Valčíky)", "JB 1:18", "1844", "", "waltz"],
    ["quadrillebb", "Quadrille in B♭ major", "JB 1:14", "1843"],
    ["quadrillef", "Quadrille in F major", "JB 1:16", "1843–44"],
    ["soldiers", "March of the Soldiers (Pochod válečníků) in D major", "B. A43", "1845"],
    ["rustic", "Rustic March (Venkovský pochod) in B♭ major", "B. A50", "1845"],
    ["triumphant", "Triumphant March (Triumfální pochod) in E major", "B. A55", "1845"],
    ["legion", "March of the Prague Student Legion (Pochod pražské studentské legie) in F major", "JB 1:36", "1848"],
    ["guard", "National Guard March (Pochod národní gardy) in D major", "JB 1:37", "1848"]
  ]],
  ["Piano duets and works for two pianos", "key", "", [
    ["overturecm", "Overture in C minor, for piano four hands", "JB 1:7", "c. 1842"],
    ["overturea", "Overture in A major, for piano four hands", "JB 1:8", "c. 1842"],
    ["eighthands", "Untitled Piece in G minor, for two pianos, eight hands", "JB 1:26", "1845"],
    ["sonatamvt", "Sonata Movement in E minor, for two pianos, eight hands", "JB 1:47", "1849"],
    ["rondo", "Rondo for the Young (Rondo pro mládež) in C major, for two pianos, eight hands", "JB 1:50", "1850"]
  ]],
  ["Preludes and fugues", "key", "", [
    ["prelude1", "Prelude in C major, for organ", "JB 1:30 No. 1", "1846"],
    ["prelude2", "Prelude in C minor, for organ", "JB 1:30 No. 2", "1846"],
    ["prelude3", "Prelude in G major, for organ", "JB 1:30 No. 3", "1846"],
    ["prelude4", "Prelude in G minor, for organ", "JB 1:30 No. 4", "1846"],
    ["prelude5", "Prelude in D major, for organ", "JB 1:30 No. 5", "1846"],
    ["prelude6", "Prelude in F major, for organ", "JB 1:30 No. 6", "1846"],
    ["doublefugue", "Double Fugue (Dvojitá fuga)", "", "", "", "fugue"],
    ["fugue3", "Three-voice Fugue (Třihlasá fuga)", "", "", "", "fugue"],
    ["fugue4", "Four-voice Fugue (Čtyřhlasá fuga)", "", "", "", "fugue"]
  ]],
  ["Cadenzas", "key", "", [
    ["cadbeethoven3", "Cadenzas to Beethoven’s Piano Concerto No. 3 in C minor", "JB 4:4", "1857, 1872"],
    ["cadmozart20", "Cadenzas to Mozart’s Piano Concerto No. 20 in D minor", "JB 4:1", "1856"],
    ["cadmozart24", "Cadenza to Mozart’s Piano Concerto No. 24 in C minor", "JB 4:2", "c. 1856"],
    ["cadmozart27", "Cadenzas to Mozart’s Piano Concerto No. 27 in B♭ major", "JB 4:3", "c. 1864"]
  ]],
  ["Choruses", "chor", "", [
    ["liberty", "Song of Liberty (Píseň svobody), for male chorus and piano", "JB 1:38", "1848"],
    ["czechsong1860","Czech Song (Píseň česká), for male or mixed chorus", "JB 1:78", "1860"],
    ["riders", "The Three Riders (Tři jezdci), for male chorus", "JB 1:84", "1862"],
    ["renegade", "The Renegade (Odrodilec), for male chorus", "JB 1:89", "1863, rev. 1864"],
    ["farmer", "Farmer’s Song (Rolnická), for male chorus", "JB 1:94", "1868"],
    ["czechsong", "Czech Song (Česká píseň), for chorus and piano or orchestra", "JB 1:96", "1868, rev. 1878"],
    ["festchorus", "Festive Chorus (Slavnostní sbor), for male chorus", "JB 1:99", "1870"],
    ["seasong", "The Song of the Sea (Píseň na moři), for male chorus", "JB 1:106", "1876–77", "", "nature"],
    ["female3", "Three Female Choruses (Tři ženské sbory)", "JB 1:109", "1878"],
    ["dower", "The Dower (Věno), for male chorus", "JB 1:119", "1880"],
    ["prayer", "Prayer (Modlitba), for male chorus", "JB 1:120", "1880"],
    ["slogans", "Two Slogans (Dvě hesla), for male chorus", "JB 1:123", "1882"],
    ["oursong", "Our Song (Naše píseň), for male chorus", "JB 1:125", "1883"]
  ]],
  ["Sacred choral works", "chor", "sacred", [
    ["jesumeine", "Jesu, meine Freude, chorale", "", "1846"],
    ["ichhoffe", "Ich hoffe auf den Herrn, fugue", "", "1846", "", "fugue"],
    ["lobet", "Lobet den Herrn, introduction and fugue", "", "1846", "", "fugue"],
    ["heilig", "Heilig ist der Herr Zebaoth", "", "1846"],
    ["scapulis", "Scapulis suis obumbrabit tibi Dominus, for chorus, horns, strings and organ", "B. A77", "1846"],
    ["meditabitur", "Meditabitur in mandatis tuis, for chorus, horns, strings and organ", "B. A78", "1846"]
  ]],
  ["Songs", "song", "", [
    ["pohled", "Pohled mé dívky", "B. A70", "1846"],
    ["sbohem", "Farewell! (Sbohem!)", "B. A71", "1846"],
    ["bolest", "Bolest odloučení", "JB 1:27", "1846"],
    ["vyzvani", "Vyzvání", "JB 1:29", "1846"],
    ["jarolasky", "Jaro lásky", "JB 1:53", "1853"],
    ["gustave", "O Gustave, můj králi", "JB 1:93", "1867"],
    ["eveningsongs", "Evening Songs (Večerní písně), five songs to words by Vítězslav Hálek", "JB 1:116", "1879"]
  ]]
]);
