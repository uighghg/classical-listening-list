// Leoš Janáček: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Leo%C5%A1_Jan%C3%A1%C4%8Dek
// Catalogue numbers are the JW numbers (Simeone, Tyrrell and Němcová, 1997) as the page gives them, with Janáček's own
// opus number where the page has one (Op. 1–3). One entry per JW number; sets of folk-song arrangements and choruses
// that share one number (and On an Overgrown Path, In the Mists) are one entry each, as the page lists them.
// Works the page lists twice (St Wenceslas JW 2/11, The Diary of One Who Disappeared JW 5/12, Nursery Rhymes JW 5/16 and
// 5/17, the piano folk-song arrangements JW 8/23–25) appear once. The page gives JW 3/1 to both Our Song (with orchestra)
// and The Grey Falcon Flew; both are kept with that number.
// Folded or left out: the Funeral March (the orchestral epilogue of Amarus, JW 3/6) is filed with Amarus; the piano-duet
// transcription of Jealousy (JW 8/16) is left out as the composer's own reduction; the two parts of The Excursions of
// Mr. Brouček (JW 1/6 and 1/7) are one entry; JW 8/12 and 8/18, published together as Three Moravian Dances, stay separate.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "jenufa") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("janacek", [
  ["Operas", "opera", "opera", [
    ["sarka", "Šárka", "JW 1/1", "1887–88, rev. 1919"],
    ["pocatek", "The Beginning of a Romance (Počátek románu)", "JW 1/3", "1891", "", "folk"],
    ["jenufa", "Jenůfa (Její pastorkyňa)", "JW 1/4", "1894–1903, rev. 1908, 1915"],
    ["osud", "Destiny (Osud)", "JW 1/5", "1903–05, rev. 1906–07"],
    ["broucek", "The Excursions of Mr. Brouček (Výlety páně Broučkovy)", "JW 1/6–7", "1908–17"],
    ["katya", "Káťa Kabanová", "JW 1/8", "1919–21"],
    ["vixen", "The Cunning Little Vixen (Příhody lišky Bystroušky)", "JW 1/9", "1921–23"],
    ["makropulos", "The Makropulos Affair (Věc Makropulos)", "JW 1/10", "1923–25"],
    ["housedead", "From the House of the Dead (Z mrtvého domu)", "JW 1/11", "1927–28"]
  ]],
  ["Orchestral works", "orch", "", [
    ["sinfonietta", "Sinfonietta", "JW 6/18", "1926"],
    ["taras", "Taras Bulba, rhapsody for orchestra", "JW 6/15", "1915–18", "", "programme"],
    ["fiddler", "The Fiddler's Child (Šumařovo dítě), ballad for orchestra", "JW 6/14", "1912", "", "programme"],
    ["blanik", "The Ballad of Blaník (Balada blanická), symphonic poem", "JW 6/16", "1920", "", "programme"],
    ["danube", "The Danube (Dunaj), symphonic fragment", "JW 9/7", "1923–28", "", "programme nature"],
    ["lachian", "Lachian Dances (Lašské tance)", "JW 6/17", "1924", "", "folk hungarian"],
    ["valachian", "Valachian Dances (Valašské tance)", "Op. 2, JW 6/4", "1889–91", "", "folk hungarian"],
    ["moravdances", "Moravian Dances (Moravské tance)", "JW 6/7", "1888", "", "folk hungarian"],
    ["hanakian", "Hanakian Dances (Hanácké tance)", "JW 6/8", "1890", "", "folk hungarian"],
    ["czechdances", "Czech Dances, Suite I (České tance)", "JW 6/9", "1893", "", "folk hungarian"],
    ["pozehnany", "Požehnaný (Lachian Dance)", "JW 6/11", "1899", "", "folk hungarian"],
    ["kozacek", "Kozáček (Russian Dance)", "JW 6/12", "1899", "", "folk hungarian"],
    ["srbskekolo", "Serbian Kolo (Srbské kolo)", "JW 6/13", "c. 1899", "", "folk hungarian"],
    ["jealousy", "Jealousy (Žárlivost), overture", "JW 6/10", "1894", "", "opera"],
    ["serenade", "Suite (“Serenade”) for orchestra", "Op. 3, JW 6/6", "c. 1891"],
    ["adagio", "Adagio for orchestra", "JW 6/5", "1890"],
    ["idyll", "Idyll for string orchestra (Idyla)", "JW 6/3", "1878"],
    ["suitestrings", "Suite for string orchestra (Suita)", "JW 6/2", "1877"],
    ["zvuky", "Sounds in Memory of Förchtgott-Tovačovský (Zvuky ku památce Förchtgotta-Tovačovského) for string orchestra", "JW 6/1", "1875", "", "lament"],
    ["trunda", "Trunda and Lajda (Trunda a Lajda), incidental music to Hauptmann's Schluck und Jau", "JW 9/11", "1928"]
  ]],
  ["Masses and cantatas", "chor", "", [
    ["glagolitic", "Glagolitic Mass (Glagolská mše)", "JW 3/9", "1926–27"],
    ["eternal", "The Eternal Gospel (Věčné evangelium), cantata", "JW 3/8", "1914", "", "sacred"],
    ["amarus", "Amarus, cantata", "JW 3/6", "1897, rev. 1901, 1906"],
    ["otcenas", "Our Father (Otče náš), cantata", "JW 4/29", "1901, 1906", "", "sacred"],
    ["hospodine", "Hear Me, O Lord! (Hospodine!), cantata", "JW 3/5", "1896", "", "sacred"],
    ["elegy", "Elegy on the Death of My Daughter Olga (Elegie na smrt dcery Olgy)", "JW 4/30", "1903, 1904", "", "lament"],
    ["solan", "Na Soláni čarták, cantata", "JW 3/7", "1911"]
  ]],
  ["Chamber music", "cham", "", [
    ["quartet1", "String Quartet No. 1 (“Kreutzer Sonata”)", "JW 7/8", "1923"],
    ["quartet2", "String Quartet No. 2 (“Intimate Letters”)", "JW 7/13", "1928"],
    ["mladi", "Youth (Mládí), suite for wind sextet", "JW 7/10", "1924"],
    ["violinsonata", "Violin Sonata (Houslová sonáta)", "JW 7/7", "1914, rev. 1921"],
    ["pohadka", "Fairy Tale (Pohádka) for cello and piano", "JW 7/5", "1910, rev. 1912, 1923", "", "programme"],
    ["presto", "Presto for cello and piano", "JW 7/6", "1910"],
    ["blueboys", "March of the Blue Boys (Pochod modráčků) for piccolo and piano", "JW 7/9", "1924"],
    ["dumka", "Dumka for violin and piano", "JW 7/4", "1880", "", "folk hungarian"],
    ["romanceviolin", "Romance for violin and piano", "JW 7/3", "1879"],
    ["sonnet1", "Sonnet I (Znělka I) for four violins", "JW 7/1", "1875"],
    ["sonnet2", "Sonnet II (Znělka II) for four violins (incomplete)", "JW 7/2", "1875"]
  ]],
  ["Piano works", "key", "", [
    ["path", "On an Overgrown Path (Po zarostlém chodníčku)", "JW 8/17", "1901–08"],
    ["mists", "In the Mists (V mlhách)", "JW 8/22", "1912"],
    ["sonata", "Piano Sonata in E♭ minor (“1. X. 1905, From the Street”)", "JW 8/19", "1905"],
    ["zdenka", "Theme and Variations in B♭ major (“Zdenka Variations”)", "Op. 1, JW 8/6", "1880", "", "variations"],
    ["vzpominka", "A Recollection (Vzpomínka)", "JW 8/32", "1928"],
    ["andante", "Andante", "JW 8/31", "1927"],
    ["untitled1926", "Untitled Piece (Skladba bez názvu)", "JW 8/29", "c. 1926"],
    ["mrstik", "To the Mrštík Brothers (Bratřím Mrštíkům)", "JW 8/28", "1925"],
    ["untitled1924", "Untitled Piece (Skladba bez názvu)", "JW 8/27", "1924"],
    ["conmoto", "Con moto", "JW 8/26", "1923"],
    ["moderato", "Moderato", "JW 8/21", "1911"],
    ["napamatku", "In Remembrance (Na památku)", "JW 8/9", "c. 1887"],
    ["kuzely", "Music for Club-swinging Exercises (Hudba ke kroužení kužely)", "JW 8/13", "1893"],
    ["stosslova", "Pieces in the Kamila Stösslová Album (Skladby v památníku Kamily Stösslové), 13 pieces for piano and harmonium", "JW 8/33", ""],
    ["narodnitance", "Folk Dances of Moravia (Národní tance na Moravě), 21 dances for piano two or four hands", "JW 8/10", "1888–89", "", "folk hungarian"],
    ["moravdances2", "Two Moravian Dances (Moravské tance)", "JW 8/18", "c. 1904", "", "folk hungarian"],
    ["ejdanaj", "Hey, Come On! (Ej, danaj!)", "JW 8/12", "1893", "", "folk hungarian"],
    ["dymak", "Dymák", "JW 8/8", "1885", "", "folk hungarian"],
    ["srnatko", "Srňátko", "JW 8/11", "1888", "", "folk hungarian"],
    ["reznicek", "Řezníček", "JW 8/14", "c. 1893", "", "folk hungarian"],
    ["zezulenka", "Zezulenka", "JW 8/15", "c. 1893", "", "folk hungarian"],
    ["hukvaldycastle", "In the Old Castle at Hukvaldy (Na starém hradě hukvalském)", "JW 8/30", "c. 1926", "", "folk hungarian"],
    ["moravfolksongs", "Moravian Folk Songs (Moravské lidové písně), 15 arrangements for piano with voice ad libitum", "JW 8/23", "1922", "", "folk"],
    ["ejduby", "Ej, duby, duby, folk song for piano with voice ad libitum", "JW 8/24", "1911", "", "folk"],
    ["budem", "Budem tady stat, folk song for piano with voice ad libitum", "JW 8/25", "c. 1922–23", "", "folk"],
    ["narodilse", "Christ the Lord Is Born (Narodil se Kristus Pán), Czech Christmas song for piano with voice ad libitum", "JW 8/20", "1909", "", "folk sacred"]
  ]],
  ["Concertos and concertante works", "conc", "", [
    ["violinconc", "Violin Concerto (“The Wandering of a Little Soul”)", "JW 9/10", "1926", "", "programme"],
    ["concertino", "Concertino for piano and chamber ensemble", "JW 7/11", "1925", "cham"],
    ["capriccio", "Capriccio (“Defiance”) for piano left hand and chamber ensemble", "JW 7/12", "1926", "cham"]
  ]],
  ["Songs", "song", "", [
    ["diary", "The Diary of One Who Disappeared (Zápisník zmizelého)", "JW 5/12", "1917–19, rev. 1920"],
    ["nursery1", "Nursery Rhymes (Říkadla), first version: eight songs for voices, clarinet and piano", "JW 5/16", "1924"],
    ["jarni", "Spring Song (Jarní píseň)", "JW 5/3", "1897–98, rev. 1905", "", "nature"],
    ["kdyzmenechces", "If You Don't Love Me, What Do I Care? (Když mě nechceš, což je víc?)", "JW 5/1", "c. 1871–75"]
  ]],
  ["Folk-song arrangements", "song", "folk", [
    ["mlp", "Moravian Folk Poetry in Songs (Moravská lidová poesie v písních), 53 arrangements", "JW 5/2", "1892–1901"],
    ["ukvalska", "Hukvaldy Folk Poetry in Songs (Ukvalská lidová poezie v písních), 13 arrangements", "JW 5/4", "1898"],
    ["folknocturnes", "Folk Nocturnes (Lidová nokturna), seven songs for two female voices and piano", "JW 4/32", "1906"],
    ["petmoravskych", "Five Moravian Dances (Pět moravských tanců)", "JW 5/6", "1908–12", "", "hungarian"],
    ["ctyribalady", "Four Ballads (Čtyři balady)", "JW 5/7", "1908–12"],
    ["dvebalady", "Two Ballads (Dvě balady)", "JW 5/8", "1908–12"],
    ["evagabel", "Six Folk Songs Sung by Eva Gabel (Šest národních písní, jež zpívala Gabel Eva)", "JW 5/9", "1909"],
    ["podme", "Podme, milá, podme!", "JW 5/10", "1911"],
    ["detva", "Detva Songs, Robber Ballads (Písně detvanské, zbojnické balady)", "JW 5/11", "1916"],
    ["silesian", "Silesian Songs (Slezské písně) from the collection of Helena Salichová", "JW 5/13", "1918"],
    ["lullaby", "Lullaby (Ukolébavka)", "JW 5/14", "1920"],
    ["smolik", "Folk-song arrangements in the article “Starosta Smolík”", "JW 5/15", "1923"]
  ]],
  ["Male choruses", "chor", "", [
    ["seventy", "Seventy Thousand (Sedmdesát tisíc)", "JW 4/36", "1909, rev. 1912"],
    ["marycka1", "Maryčka Magdónova, first version", "JW 4/34", "1906"],
    ["marycka2", "Maryčka Magdónova, second version", "JW 4/35", "1907"],
    ["halfar", "Kantor Halfar", "JW 4/33", "1906"],
    ["madman", "The Wandering Madman (Potulný šílenec)", "JW 4/43", "1922"],
    ["ctvero", "Four Moravian Male Choruses (Čtvero mužských sborů moravských)", "JW 4/28", "1900, 1906"],
    ["fivefolk", "Five Folk Songs (Pět národních písní) for tenor, male chorus and piano", "JW 4/37", "c. 1912, 1916–17", "", "folk"],
    ["vinek", "Vínek", "JW 4/31", "1904–06", "", "folk"],
    ["perina", "The Featherbed (Perina)", "JW 4/38", "1914"],
    ["legie", "The Czech Legion (Česká legie)", "JW 4/42", "1918"],
    ["vlajka", "Our Flag (Naše vlajka)", "JW 4/44", "1925–26"],
    ["masaryk", "Chorus for the Laying of the Foundation Stone of Masaryk University in Brno", "JW 4/45", "1928"],
    ["odpocin", "Get Some Rest (Odpočiň si), funeral chorus", "JW 4/24", "c. 1894", "", "lament"],
    ["svatojosef", "Festival Chorus for the Consecration of St Joseph's Banner (Slavnostní sbor k svěcení praporu Svatojosefské jednoty)", "JW 4/25", "1897–98"],
    ["briza", "Our Birch Tree (Což ta naše bříza)", "JW 4/22", "1893"],
    ["trisbory", "Three Male Choruses (Tři sbory mužské)", "JW 4/19", "1888"],
    ["ctverice", "Four Male Choruses (Čtveřice mužských sborů)", "JW 4/17", "1885"],
    ["prievoze", "At the Ferry (Na prievoze)", "JW 4/15", "1880–85"],
    ["slavnostni1878", "Ceremonial Chorus for the Consecration of the New Building of the Slavic Teachers' Institute in Brno", "JW 4/13", "c. 1878"],
    ["slavnostni1877", "Festival Chorus for the Foundation of the Teachers' Institute (Slavnostní sbor)", "JW 4/12", "1877"],
    ["holubi", "Two Pigeons Sitting in a Fir Tree (Na košatej jedli dva holubi seďá)", "JW 4/11", "c. 1876"],
    ["zpevnaduma", "Zpěvná duma", "JW 4/10", "1876"],
    ["osudu", "You Will Not Escape Fate (Osudu neujdeš)", "JW 4/9", "1876"],
    ["laska", "True Love (Láska opravdivá)", "JW 4/8", "1876"],
    ["osamela2", "Forsaken (Osamělá bez těchy), second version", "JW 4/26", "1898"],
    ["osamela1", "Forsaken (Osamělá bez těchy), first version", "JW 4/7", "1874"],
    ["vinekstonuly", "Vínek stonulý", "JW 4/6", "1873–76"],
    ["divim", "How Strange My Lover Is (Divím se milému)", "JW 4/5", "1873–76"],
    ["nestalost", "Inconsistency in Love (Nestálost lásky)", "JW 4/4", "1873"],
    ["valecna2", "War Song (Válečná), second setting, with trumpet, three trombones and piano", "JW 4/3", "1873"],
    ["valecna1", "War Song (Válečná), first setting", "JW 4/2", "1873"],
    ["orani", "Ploughing (Orání)", "JW 4/1", "1873"]
  ]],
  ["Mixed and female choruses", "chor", "", [
    ["nursery2", "Nursery Rhymes (Říkadla), second version: introduction and 18 songs for chamber choir and ensemble", "JW 5/17", "1926"],
    ["hradcany", "Songs of Hradčany (Hradčanské písničky)", "JW 4/40", "1916"],
    ["kaspar", "Kašpar Rucký", "JW 4/41", "1916"],
    ["vlci", "Wolf Tracks (Vlčí stopa)", "JW 4/39", "1916"],
    ["hukvaldysongs", "Hukvaldy Songs (Ukvalské písně), six folk-song arrangements", "JW 4/27", "1899", "", "folk"],
    ["slunko", "Už je slúnko z téj hory ven", "JW 4/23", "1894"],
    ["nasepisen2", "Our Song (Naše píseň) for chorus", "JW 4/21", "1890"],
    ["kralovnicky", "Královničky (Old Ceremonial Folk Dances with Songs)", "JW 4/20", "c. 1889", "", "folk hungarian"],
    ["kacena", "The Wild Duck (Kačena divoká)", "JW 4/18", "1885"],
    ["autumn", "Autumn Song (Píseň v jeseni)", "JW 4/14", "1880", "", "nature"]
  ]],
  ["Choruses with orchestra", "chor", "", [
    ["nasepisen1", "Our Song (Naše píseň) for chorus and orchestra", "JW 3/1", "1890"],
    ["falcon", "The Grey Falcon Flew (Sivý sokol zaletěl)", "JW 3/1", "1890"],
    ["komari", "The Mosquitoes Got Married (Komáři se ženili)", "JW 3/2", "1891", "", "folk"],
    ["zelene", "Zelené sem seła", "JW 3/3", "1892", "", "folk"],
    ["hody", "When We Went to the Feast (Keď zme šli na hody)", "JW 3/4", "1893", "", "folk"]
  ]],
  ["Sacred choral works", "chor", "sacred", [
    ["zdravas", "Ave Maria (Zdrávas Maria) for tenor, chorus, violin and organ", "JW 2/14", "1904"],
    ["venisancte", "Veni Sancte Spiritus", "JW 2/13", "1903"],
    ["constitues", "Constitues", "JW 2/12", "1903"],
    ["wenceslas", "Saint Wenceslas (Svatý Václave), old Czech hymn for chorus and organ", "JW 2/11", "c. 1902"],
    ["avemaria", "Ave Maria for male chorus", "JW 4/16", "1883"],
    ["lehner", "Czech Church Hymns (České církevní zpěvy z Lehnerova mešního kancionálu)", "JW 2/10", "1881"],
    ["suscepimus", "Graduale in festo purificationis BVM “Suscepimus”", "JW 2/9", "c. 1875–79"],
    ["exsurge", "Exsurge Domine", "JW 2/8", "1875–79"],
    ["regnum", "Regnum mundi", "JW 2/7", "1875–78"],
    ["fidelis", "Communio “Fidelis servus”", "JW 2/6", "1875"],
    ["benedictus", "Benedictus", "JW 2/5", "1875"],
    ["exaudi2", "Exaudi Deus, second setting", "JW 2/4", "1875"],
    ["exaudi1", "Exaudi Deus, first setting", "JW 2/3", "1875"],
    ["introitus", "Introitus in festo Ss. Nominis Jesu", "JW 2/2", "1875"],
    ["speciosus", "Graduale “Speciosus forma”", "JW 2/1", "1874"]
  ]],
  ["Organ works", "key", "", [
    ["choralfantasie", "Chorale Fantasia (Chorální fantasie)", "JW 8/4", "1875", "", "sacred"],
    ["predehra", "Overture (Předehra) for organ", "JW 8/2", "1875"],
    ["varyto", "Lyre (Varyto) for organ", "JW 8/3", "1875"],
    ["organ2", "Two Pieces for Organ (Dvě skladby pro varhany)", "JW 8/7", "1884"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["rakos", "Rákós Rákóczy", "JW 1/2", "1891", "", "folk"]
  ]]
]);
