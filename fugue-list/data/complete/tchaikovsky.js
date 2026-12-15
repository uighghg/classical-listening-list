// Pyotr Ilyich Tchaikovsky: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Pyotr_Ilyich_Tchaikovsky
// Complete by genre for the symphonies, concertos, operas, ballets, orchestral works, chamber music, choral works and piano works with opus numbers;
// songs are one entry per opus, plus the best-known single songs. The small piano sets Opp. 1, 2, 9, 10, 19 and 51 and The Seasons are listed piece by piece;
// Album for the Young (Op. 39), 12 Morceaux (Op. 40) and 18 Morceaux (Op. 72) are one entry each.
// Left out: arrangements of other composers' works, the conjectural Cello Concerto reconstruction, songs without opus number and small occasional pieces.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sym4") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("tchaikovsky", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in G minor (“Winter Daydreams”)", "Op. 13", "1866", "", "nature"],
    ["sym2", "Symphony No. 2 in C minor (“Little Russian”)", "Op. 17", "1872", "", "folk"],
    ["sym3", "Symphony No. 3 in D major (“Polish”)", "Op. 29", "1875"],
    ["sym4", "Symphony No. 4 in F minor", "Op. 36", "1877–78"],
    ["manfred", "Manfred Symphony in B minor", "Op. 58", "1885"],
    ["sym5", "Symphony No. 5 in E minor", "Op. 64", "1888"],
    ["sym6", "Symphony No. 6 in B minor (“Pathétique”)", "Op. 74", "1893"],
    ["symeb", "Symphony in E♭ major (unfinished; later reconstructed as “Symphony No. 7”)", "", "1892"]
  ]],
  ["Concertos and concertante works", "conc", "", [
    ["pc1", "Piano Concerto No. 1 in B♭ minor", "Op. 23", "1874–75"],
    ["pc2", "Piano Concerto No. 2 in G major", "Op. 44", "1879–80"],
    ["pc3", "Piano Concerto No. 3 in E♭ major", "Op. 75", "1893"],
    ["fantasia", "Concert Fantasia in G major for piano and orchestra", "Op. 56", "1884"],
    ["andantefinale", "Andante and Finale for piano and orchestra (completed by Taneyev)", "Op. 79", "1893"],
    ["vc", "Violin Concerto in D major", "Op. 35", "1878"],
    ["melancolique", "Sérénade mélancolique in B♭ minor for violin and orchestra", "Op. 26", "1875"],
    ["op34", "Valse-Scherzo in C major for violin and orchestra", "Op. 34", "1877", "", "waltz virtuoso"],
    ["rococo", "Variations on a Rococo Theme for cello and orchestra", "Op. 33", "1876–77"],
    ["pezzo", "Pezzo capriccioso in B minor for cello and orchestra", "Op. 62", "1887", "", "virtuoso"],
    ["flute", "Concertstück for flute and strings", "TH 247", "1893"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["swan", "Swan Lake", "Op. 20", "1875–76"],
    ["sleeping", "The Sleeping Beauty", "Op. 66", "1889"],
    ["nutcracker", "The Nutcracker", "Op. 71", "1892"],
    ["nutsuite", "The Nutcracker Suite", "Op. 71a", "1892"]
  ]],
  ["Operas", "opera", "opera", [
    ["voyevoda", "The Voyevoda", "Op. 3", "1867–68"],
    ["undina", "Undina (unfinished)", "TH 2", "1869"],
    ["oprichnik", "The Oprichnik", "TH 3", "1870–72"],
    ["vakula", "Vakula the Smith", "Op. 14", "1874"],
    ["onegin", "Eugene Onegin", "Op. 24", "1877–78"],
    ["maid", "The Maid of Orleans", "TH 6", "1878–79"],
    ["mazeppa", "Mazeppa", "TH 7", "1881–83"],
    ["cherevichki", "Cherevichki (revision of “Vakula the Smith”)", "TH 8", "1885"],
    ["enchantress", "The Enchantress", "TH 9", "1885–87"],
    ["spades", "The Queen of Spades", "Op. 68", "1890"],
    ["iolanta", "Iolanta", "Op. 69", "1891"]
  ]],
  ["Symphonic poems and fantasias", "orch", "programme", [
    ["storm", "The Storm, overture in E minor (after Ostrovsky)", "Op. 76", "1864"],
    ["fatum", "Fatum, symphonic poem in C minor", "Op. 77", "1868"],
    ["romeo", "Romeo and Juliet (Fantasy-Overture)", "", "1870, rev. 1880"],
    ["tempest", "The Tempest, symphonic fantasia in F minor", "Op. 18", "1873", "", "nature"],
    ["francesca", "Francesca da Rimini, symphonic fantasia in E minor", "Op. 32", "1876"],
    ["hamlet", "Hamlet, fantasy overture in F minor", "Op. 67a", ""],
    ["voyevodaballad", "The Voyevoda, symphonic ballad in A minor", "Op. 78", "1891"]
  ]],
  ["Overtures and marches", "orch", "", [
    ["ovf", "Overture in F major", "", ""],
    ["ovcm", "Overture in C minor", "", ""],
    ["danish", "Festival Overture on the Danish National Anthem in D major", "Op. 15", "1866"],
    ["marcheslave", "Marche slave in B♭ minor", "Op. 31", "1876", "", "folk"],
    ["1812", "1812 Overture", "Op. 49", "1880"],
    ["capriccio", "Capriccio italien in A major", "Op. 45", "1880"],
    ["coronation", "Festival Coronation March", "", "1883"]
  ]],
  ["Orchestral suites and serenades", "orch", "", [
    ["suite1", "Suite No. 1 in D minor", "Op. 43", "1878–79"],
    ["suite2", "Suite No. 2 in C major (“Caractéristique”)", "Op. 53", "1883"],
    ["suite3", "Suite No. 3 in G major", "Op. 55", "1884"],
    ["mozartiana", "Suite No. 4 in G major (“Mozartiana”)", "Op. 61", "1887"],
    ["serenade", "Serenade for Strings in C major", "Op. 48", "1880"],
    ["elegy", "Elegy in G major for string orchestra", "", "1884", "", "lament"]
  ]],
  ["Incidental music", "orch", "", [
    ["dmitri", "Dmitri the Pretender and Vasily Shuisky (incidental music)", "", "1867"],
    ["snowmaiden", "The Snow Maiden (incidental music)", "Op. 12", "1873", "", "folk"],
    ["montenegrins", "Montenegrins Receiving News of Russia's Declaration of War on Turkey (music for a tableau)", "", "1880"],
    ["domovoy", "The Voyevoda: Domovoy scene (incidental music for Ostrovsky's “A Dream on the Volga”)", "", "1886"],
    ["hamletmusic", "Hamlet (incidental music)", "Op. 67b", "1891"]
  ]],
  ["String quartets", "cham", "", [
    ["quartetbb", "String Quartet in B♭ major (single movement)", "", "1865"],
    ["quartet1", "String Quartet No. 1 in D major", "Op. 11", "1871"],
    ["quartet2", "String Quartet No. 2 in F major", "Op. 22", "1874"],
    ["quartet3", "String Quartet No. 3 in E♭ minor", "Op. 30", "1876", "", "lament"]
  ]],
  ["Other chamber music", "cham", "", [
    ["adagioharp", "Adagio molto in E♭ major for string quartet and harp", "", "1863–64"],
    ["op42n1", "Méditation in D minor (from “Souvenir d'un lieu cher”)", "Op. 42 No. 1", "1878"],
    ["op42n2", "Scherzo in C minor (from “Souvenir d'un lieu cher”)", "Op. 42 No. 2", "1878"],
    ["op42n3", "Mélodie in E♭ major (from “Souvenir d'un lieu cher”)", "Op. 42 No. 3", "1878"],
    ["trio", "Piano Trio in A minor", "Op. 50", "1882"],
    ["florence", "String Sextet in D minor (“Souvenir de Florence”)", "Op. 70", "1890"]
  ]],
  ["Sacred choral works", "chor", "sacred", [
    ["trinity", "A Hymn to the Trinity", "", "1877"],
    ["liturgy", "Liturgy of St John Chrysostom", "Op. 41", "1878"],
    ["vigil", "All-Night Vigil", "Op. 52", "1882"],
    ["sacred9", "Nine Sacred Pieces", "", "1884–85"]
  ]],
  ["Cantatas and secular choral works", "chor", "", [
    ["ode", "Ode to Joy (Schiller), cantata for soloists, chorus and orchestra", "", "1865"],
    ["petrov", "Cantata for the jubilee of Osip Petrov", "", "1875"],
    ["moscow", "Moscow, coronation cantata", "", "1883"],
    ["legendchor", "Legend, for unaccompanied chorus (arrangement of the song Op. 54 No. 5)", "", "1889", "", "sacred"]
  ]],
  ["Piano sonatas", "key", "", [
    ["sonatacs", "Piano Sonata in C♯ minor", "Op. 80", "1865"],
    ["sonatag", "Grand Sonata in G major", "Op. 37", "1878"]
  ]],
  ["The Seasons", "key", "programme nature", [
    ["seasons", "The Seasons", "Op. 37a", "1876"],
    ["op37an1", "January: At the Fireside (from “The Seasons”)", "Op. 37a No. 1", "1876"],
    ["op37an2", "February: Carnival (from “The Seasons”)", "Op. 37a No. 2", "1876"],
    ["op37an3", "March: Song of the Lark (from “The Seasons”)", "Op. 37a No. 3", "1876"],
    ["op37an4", "April: Snowdrop (from “The Seasons”)", "Op. 37a No. 4", "1876"],
    ["op37an5", "May: White Nights (from “The Seasons”)", "Op. 37a No. 5", "1876"],
    ["op37an6", "June: Barcarolle in G minor (from “The Seasons”)", "Op. 37a No. 6", "1876"],
    ["op37an7", "July: Song of the Reaper (from “The Seasons”)", "Op. 37a No. 7", "1876"],
    ["op37an8", "August: Harvest (from “The Seasons”)", "Op. 37a No. 8", "1876"],
    ["op37an9", "September: The Hunt (from “The Seasons”)", "Op. 37a No. 9", "1876"],
    ["op37an10", "October: Autumn Song (from “The Seasons”)", "Op. 37a No. 10", "1876"],
    ["op37an11", "November: Troika (from “The Seasons”)", "Op. 37a No. 11", "1876"],
    ["op37an12", "December: Christmas (from “The Seasons”)", "Op. 37a No. 12", "1876"]
  ]],
  ["Piano pieces", "key", "", [
    ["op1n1", "Scherzo à la russe in B♭ major", "Op. 1 No. 1", "1867", "", "folk"],
    ["op1n2", "Impromptu in E♭ minor", "Op. 1 No. 2", "1867"],
    ["op2n1", "Ruines d'un château (from “Souvenir de Hapsal”)", "Op. 2 No. 1", "1867"],
    ["op2n2", "Scherzo (from “Souvenir de Hapsal”)", "Op. 2 No. 2", "1867"],
    ["op2n3", "Chant sans paroles in F major (from “Souvenir de Hapsal”)", "Op. 2 No. 3", "1867"],
    ["op4", "Valse-caprice in D major", "Op. 4", "1868", "", "waltz"],
    ["op5", "Romance in F minor", "Op. 5", "1868"],
    ["op7", "Valse-scherzo in A major", "Op. 7", "1870", "", "waltz"],
    ["op8", "Capriccio in G♭ major", "Op. 8", "1870"],
    ["op9n1", "Rêverie", "Op. 9 No. 1", "1870"],
    ["op9n2", "Polka de salon", "Op. 9 No. 2", "1870", "", "polka"],
    ["op9n3", "Mazurka de salon", "Op. 9 No. 3", "1870", "", "mazurka"],
    ["op10n1", "Nocturne in F major", "Op. 10 No. 1", "1871"],
    ["op10n2", "Humoresque in G major", "Op. 10 No. 2", "1871"],
    ["op19n1", "Rêverie du soir", "Op. 19 No. 1", "1873"],
    ["op19n2", "Scherzo humoristique", "Op. 19 No. 2", "1873"],
    ["op19n3", "Feuillet d'album", "Op. 19 No. 3", "1873"],
    ["op19n4", "Nocturne in C♯ minor", "Op. 19 No. 4", "1873"],
    ["op19n5", "Capriccioso", "Op. 19 No. 5", "1873"],
    ["op19n6", "Thème original et variations in F major", "Op. 19 No. 6", "1873", "", "variations"],
    ["op21", "Six Pieces on a Single Theme", "Op. 21", "1873"],
    ["fleetmarch", "Volunteer Fleet March in C major", "TH 140", "1878"],
    ["op39", "Album for the Young (“Album pour enfants”), 24 pieces", "Op. 39", "1878"],
    ["op40", "Twelve Pieces of Medium Difficulty (“12 Morceaux”)", "Op. 40", "1878"],
    ["op40n2", "Chanson triste in G minor", "Op. 40 No. 2", "1878"],
    ["op51n1", "Valse de salon", "Op. 51 No. 1", "1882", "", "waltz"],
    ["op51n2", "Polka peu dansante", "Op. 51 No. 2", "1882", "", "polka"],
    ["op51n3", "Menuetto scherzoso", "Op. 51 No. 3", "1882", "", "minuet"],
    ["op51n4", "Natha-Valse", "Op. 51 No. 4", "1882", "", "waltz"],
    ["op51n5", "Romance in F major", "Op. 51 No. 5", "1882"],
    ["op51n6", "Valse sentimentale in F minor", "Op. 51 No. 6", "1882", "", "waltz"],
    ["op59", "Dumka in C minor (“Russian rustic scene”)", "Op. 59", "1886", "", "folk hungarian"],
    ["op72", "Eighteen Pieces (“18 Morceaux”)", "Op. 72", "1893"]
  ]],
  ["Songs", "song", "", [
    ["op6", "Six Romances", "Op. 6", "1869"],
    ["op6n6", "None but the Lonely Heart", "Op. 6 No. 6", "1869"],
    ["op16", "Six Songs", "Op. 16", "1872"],
    ["op16n1", "Cradle Song", "Op. 16 No. 1", "1872"],
    ["op25", "Six Songs", "Op. 25", "1874"],
    ["op27", "Six Songs", "Op. 27", "1875"],
    ["op28", "Six Songs", "Op. 28", "1875"],
    ["op38", "Six Songs", "Op. 38", "1878"],
    ["op38n1", "Don Juan's Serenade", "Op. 38 No. 1", "1878"],
    ["op38n3", "Amid the Din of the Ball", "Op. 38 No. 3", "1878"],
    ["op46", "Six Vocal Duets", "Op. 46", "1880"],
    ["op47", "Seven Songs", "Op. 47", "1880"],
    ["op47n6", "Does the Day Reign?", "Op. 47 No. 6", "1880"],
    ["op47n7", "Was I Not a Little Blade of Grass?", "Op. 47 No. 7", "1880"],
    ["op54", "Sixteen Songs for Children", "Op. 54", "1883"],
    ["op54n5", "Legend (“The Christ-child had a garden”)", "Op. 54 No. 5", "1883", "", "sacred"],
    ["op57", "Six Songs", "Op. 57", "1884"],
    ["op60", "Twelve Songs", "Op. 60", "1886"],
    ["op63", "Six Romances on words by Konstantin Romanov", "Op. 63", "1887"],
    ["op65", "Six Songs on French texts", "Op. 65", "1888"],
    ["op73", "Six Romances (words by Daniil Rathaus)", "Op. 73", "1893"],
    ["op73n6", "Again, as Before, Alone", "Op. 73 No. 6", "1893"]
  ]]
]);
