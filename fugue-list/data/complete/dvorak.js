// Antonín Dvořák: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Anton%C3%ADn_Dvo%C5%99%C3%A1k
// The fetched source covered only the first 50 rows of the page's catalogue table (B. 1 to B. 44); works after 1874 are limited to well-documented ones.
// Complete by genre for the symphonies, concertos, string quartets and other chamber music, operas, large choral works and named orchestral and piano works.
// Songs and vocal duets are one entry per set, plus “Songs My Mother Taught Me”; the 16 Slavonic Dances are listed one by one beside the curated set.
// Catalogue: the opus number where it is standard and unique in this list, otherwise the Burghauser (B.) number.
// Left out: lost works (Mass B. 2, early orchestral dances B. 4–6, Clarinet Quintet B. 14, Cello Sonata B. 20, Piano Trios B. 25–26,
// Violin Sonata B. 33, Romeo and Juliet overture B. 35, Octet B. 36), arrangements of other composers, small occasional pieces, most part-songs and sacred miniatures.
// Folded: the early piano polkas and the two King and Charcoal Burner potpourris are one entry each; the violin-and-piano version of the Romance Op. 11
// and the cello-and-piano versions of Silent Woods and the Rondo Op. 94 are filed with their orchestral versions.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sym9") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("dvorak", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in C minor (“The Bells of Zlonice”)", "B. 9", "1865"],
    ["sym2", "Symphony No. 2 in B♭ major", "Op. 4", "1865"],
    ["sym3", "Symphony No. 3 in E♭ major", "Op. 10", "1873"],
    ["sym4", "Symphony No. 4 in D minor", "Op. 13", "1874"],
    ["sym5", "Symphony No. 5 in F major", "Op. 76", "1875"],
    ["sym6", "Symphony No. 6 in D major", "Op. 60", "1880"],
    ["sym7", "Symphony No. 7 in D minor", "Op. 70", "1885"],
    ["sym8", "Symphony No. 8 in G", "Op. 88", "1889"],
    ["sym9", "Symphony No. 9 in E minor (“From the New World”)", "Op. 95", "1893"]
  ]],
  ["Concertos and concertante works", "conc", "", [
    ["cello", "Cello Concerto in B minor", "Op. 104", "1895"],
    ["cellob10", "Cello Concerto in A major (orchestrated by Jarmil Burghauser)", "B. 10", "1865"],
    ["vc", "Violin Concerto in A minor", "Op. 53", "1880"],
    ["pianoconc", "Piano Concerto in G minor", "Op. 33", "1876"],
    ["romance", "Romance in F minor for violin and orchestra", "Op. 11", "1873"],
    ["mazurek", "Mazurek in E minor for violin and orchestra", "Op. 49", "1879", "", "mazurka folk"],
    ["silentwoods", "Silent Woods (Klid) for cello and orchestra", "Op. 68 No. 5", "1893", "", "nature"],
    ["rondo", "Rondo in G minor for cello and orchestra", "Op. 94", "1893"]
  ]],
  ["String quartets", "cham", "", [
    ["sq1", "String Quartet No. 1 in A major", "Op. 2", "1862"],
    ["sq2", "String Quartet No. 2 in B♭ major", "B. 17", "1869"],
    ["sq3", "String Quartet No. 3 in D major", "B. 18", "1869"],
    ["sq4", "String Quartet No. 4 in E minor", "B. 19", "1870"],
    ["sq5", "String Quartet No. 5 in F minor", "Op. 9", "1873"],
    ["sq6", "String Quartet No. 6 in A minor", "Op. 12", "1873"],
    ["andanteapp", "Andante appassionato in F major (original slow movement of String Quartet No. 6)", "B. 40a", "1873"],
    ["sq7", "String Quartet No. 7 in A minor", "Op. 16", "1874"],
    ["sq8", "String Quartet No. 8 in E major", "Op. 80", "1876"],
    ["sq9", "String Quartet No. 9 in D minor", "Op. 34", "1877"],
    ["sq10", "String Quartet No. 10 in E♭ major (“Slavonic”)", "Op. 51", "1878–79", "", "folk"],
    ["sq11", "String Quartet No. 11 in C major", "Op. 61", "1881"],
    ["quartetmvt", "String Quartet Movement in F major", "B. 120", "1881"],
    ["cypressesq", "Cypresses (Echo of Songs), 12 pieces for string quartet", "B. 152", "1887"],
    ["american", "String Quartet No. 12 in F (“American”)", "Op. 96", "1893"],
    ["sq13", "String Quartet No. 13 in G major", "Op. 106", "1895"],
    ["sq14", "String Quartet No. 14 in A♭ major", "Op. 105", "1895"]
  ]],
  ["Other chamber music", "cham", "", [
    ["strqnt1", "String Quintet No. 1 in A minor", "Op. 1", "1861"],
    ["strqnt2", "String Quintet No. 2 in G major (with double bass)", "Op. 77", "1875"],
    ["strqnt3", "String Quintet No. 3 in E♭ major", "Op. 97", "1893"],
    ["sextet", "String Sextet in A major", "Op. 48", "1878"],
    ["pianoqnt1", "Piano Quintet No. 1 in A major", "Op. 5", "1872"],
    ["quintet2", "Piano Quintet No. 2 in A", "Op. 81", "1887"],
    ["pnq1", "Piano Quartet No. 1 in D major", "Op. 23", "1875"],
    ["pnq2", "Piano Quartet No. 2 in E♭ major", "Op. 87", "1889"],
    ["pt1", "Piano Trio No. 1 in B♭ major", "Op. 21", "1875"],
    ["pt2", "Piano Trio No. 2 in G minor", "Op. 26", "1876"],
    ["pt3", "Piano Trio No. 3 in F minor", "Op. 65", "1883"],
    ["dumky", "Piano Trio No. 4 (“Dumky”)", "Op. 90", "1891"],
    ["terzetto", "Terzetto in C major for two violins and viola", "Op. 74", "1887"],
    ["miniatures", "Drobnosti (Miniatures) for two violins and viola", "Op. 75a", "1887"],
    ["bagatelles", "Bagatelles for two violins, cello and harmonium", "Op. 47", "1878"],
    ["vsonata", "Violin Sonata in F major", "Op. 57", "1880"],
    ["sonatina", "Sonatina in G major for violin and piano", "Op. 100", "1893"],
    ["romanticpcs", "Romantic Pieces for violin and piano", "Op. 75", "1887"],
    ["ballade", "Ballade in D minor for violin and piano", "Op. 15 No. 1", "1884"],
    ["polonaisevc", "Polonaise in A major for cello and piano", "B. 94", "1879", "", "polonaise"],
    ["serenadeb15", "Serenade for flute, violin, viola and triangle", "B. 15bis", "1867"]
  ]],
  ["Symphonic poems", "orch", "programme", [
    ["rhapsodyam", "Symphonic Poem (Rhapsody) in A minor", "Op. 14 (B. 44)", "1874"],
    ["watergoblin", "The Water Goblin (Vodník)", "Op. 107", "1896"],
    ["noonwitch", "The Noon Witch (Polednice)", "Op. 108", "1896"],
    ["spinningwheel", "The Golden Spinning Wheel (Zlatý kolovrat)", "Op. 109", "1896"],
    ["wilddove", "The Wild Dove (Holoubek)", "Op. 110", "1896"],
    ["heroicsong", "A Hero's Song (Píseň bohatýrská)", "Op. 111", "1897"]
  ]],
  ["Overtures and rhapsodies", "orch", "", [
    ["tragicov", "Tragic (Dramatic) Overture in B♭ minor (overture to “Alfred”)", "B. 16a", "1870", "", "opera"],
    ["concertov", "Concert Overture in F major (overture to “King and Charcoal Burner”)", "B. 21a", "1871", "", "opera"],
    ["slavrhap1", "Slavonic Rhapsody No. 1 in D major", "Op. 45 No. 1", "1878", "", "folk"],
    ["slavrhap2", "Slavonic Rhapsody No. 2 in G minor", "Op. 45 No. 2", "1878", "", "folk"],
    ["slavrhap3", "Slavonic Rhapsody No. 3 in A♭ major", "Op. 45 No. 3", "1878", "", "folk"],
    ["myhome", "My Home (Domov můj), overture from the incidental music to “Josef Kajetán Tyl”", "Op. 62", "1882", "", "folk"],
    ["hussite", "Hussite Overture (Husitská)", "Op. 67", "1883", "", "programme"],
    ["innature", "In Nature's Realm (V přírodě), concert overture", "Op. 91", "1891", "", "programme nature"],
    ["carnival", "Carnival (Karneval), concert overture", "Op. 92", "1891", "", "programme"],
    ["othello", "Othello, concert overture", "Op. 93", "1891–92", "", "programme"]
  ]],
  ["Serenades, suites and other orchestral works", "orch", "", [
    ["serenade", "Serenade for Strings in E", "Op. 22", "1875"],
    ["windserenade", "Serenade for Wind Instruments in D minor", "Op. 44", "1878", "cham"],
    ["interludes", "7 Interludes", "B. 15", "1867"],
    ["nocturnesb31", "3 Nocturnes (partly lost)", "B. 31", "1872"],
    ["nocturne", "Nocturne in B major for strings", "Op. 40", "1875"],
    ["symvar", "Symphonic Variations", "Op. 78", "1877", "", "variations"],
    ["czechsuite", "Czech Suite in D major", "Op. 39", "1879", "", "folk"],
    ["praguewaltzes", "Prague Waltzes", "B. 99", "1879", "", "waltz"],
    ["legends", "Legends, 10 pieces (also for piano duet)", "Op. 59", "1880–81"],
    ["scherzocap", "Scherzo capriccioso", "Op. 66", "1883"],
    ["americansuite", "American Suite in A major (orchestral version)", "Op. 98b", "1895"]
  ]],
  ["Slavonic Dances", "orch", "folk hungarian", [
    ["slavonic", "Slavonic Dances", "Opp. 46 & 72", "1878/1886"],
    ["sd46n1", "Slavonic Dance in C major", "Op. 46 No. 1", "1878"],
    ["sd46n2", "Slavonic Dance in E minor", "Op. 46 No. 2", "1878"],
    ["sd46n3", "Slavonic Dance in A♭ major", "Op. 46 No. 3", "1878"],
    ["sd46n4", "Slavonic Dance in F major", "Op. 46 No. 4", "1878"],
    ["sd46n5", "Slavonic Dance in A major", "Op. 46 No. 5", "1878"],
    ["sd46n6", "Slavonic Dance in D major", "Op. 46 No. 6", "1878"],
    ["sd46n7", "Slavonic Dance in C minor", "Op. 46 No. 7", "1878"],
    ["sd46n8", "Slavonic Dance in G minor", "Op. 46 No. 8", "1878"],
    ["sd72n1", "Slavonic Dance in B major", "Op. 72 No. 1", "1886"],
    ["sd72n2", "Slavonic Dance in E minor", "Op. 72 No. 2", "1886"],
    ["sd72n3", "Slavonic Dance in F major", "Op. 72 No. 3", "1886"],
    ["sd72n4", "Slavonic Dance in D♭ major", "Op. 72 No. 4", "1886"],
    ["sd72n5", "Slavonic Dance in B♭ minor", "Op. 72 No. 5", "1886"],
    ["sd72n6", "Slavonic Dance in B♭ major", "Op. 72 No. 6", "1886"],
    ["sd72n7", "Slavonic Dance in C major", "Op. 72 No. 7", "1886"],
    ["sd72n8", "Slavonic Dance in A♭ major", "Op. 72 No. 8", "1886"]
  ]],
  ["Operas", "opera", "opera", [
    ["alfred", "Alfred", "B. 16", "1870"],
    ["kingcharcoal1", "King and Charcoal Burner (Král a uhlíř), first version", "B. 21", "1871"],
    ["kingcharcoal2", "King and Charcoal Burner (Král a uhlíř), second version", "Op. 14 (B. 42)", "1874"],
    ["stubborn", "The Stubborn Lovers (Tvrdé palice)", "Op. 17", "1874"],
    ["vanda", "Vanda", "Op. 25", "1875"],
    ["cunning", "The Cunning Peasant (Šelma sedlák)", "Op. 37", "1877"],
    ["dimitrij", "Dimitrij", "Op. 64", "1881–82"],
    ["jacobin", "The Jacobin (Jakobín)", "Op. 84", "1887–88"],
    ["devilkate", "The Devil and Kate (Čert a Káča)", "Op. 112", "1898–99"],
    ["rusalka", "Rusalka", "Op. 114", "1901"],
    ["songtomoon", "Song to the Moon (Měsíčku na nebi hlubokém), from “Rusalka”", "", "1900", "song", "nature"],
    ["armida", "Armida", "Op. 115", "1902–03"]
  ]],
  ["Choral works", "chor", "", [
    ["heirs", "Hymnus: The Heirs of the White Mountain (Dědicové bílé hory)", "Op. 30", "1872"],
    ["stabat", "Stabat Mater", "Op. 58", "1877"],
    ["psalm149", "Psalm 149", "Op. 79", "1879", "", "sacred"],
    ["amidnature", "Amid Nature (V přírodě), 5 choruses", "Op. 63", "1882", "", "nature"],
    ["spectre", "The Spectre's Bride (Svatební košile)", "Op. 69", "1884"],
    ["ludmila", "Saint Ludmila", "Op. 71", "1885–86", "", "sacred"],
    ["massd", "Mass in D major", "Op. 86", "1887", "", "sacred"],
    ["requiem", "Requiem", "Op. 89", "1890"],
    ["tedeum", "Te Deum", "Op. 103", "1892", "", "sacred"],
    ["americanflag", "The American Flag", "Op. 102", "1892–93"],
    ["festivalsong", "Festival Song (Slavnostní zpěv)", "Op. 113", "1900"]
  ]],
  ["Songs and vocal duets", "song", "", [
    ["cypresses", "Cypresses, 18 songs", "B. 11", "1865"],
    ["songsb13", "2 Songs for baritone and piano", "B. 13", "1865"],
    ["krasnohorska", "Songs on Words by Eliška Krásnohorská, 5 songs", "B. 23", "1871"],
    ["orphan", "The Orphan (Sirotek)", "B. 24", "1871"],
    ["rosmarine", "Rosmarine (Rozmarýna)", "B. 24bis", "1871"],
    ["serbian", "4 Songs on Serbian Folk Poems", "Op. 6", "1872", "", "folk"],
    ["dvurkralove", "Songs from the Dvůr Králové Manuscript, 6 songs", "Op. 7", "1872"],
    ["moravian", "Moravian Duets", "Opp. 20, 32 & 38", "1875–77", "", "folk"],
    ["eveningsongs", "Evening Songs", "Op. 31", "1876"],
    ["greekpoems", "3 Modern Greek Poems", "Op. 50", "1878"],
    ["gypsy", "Gypsy Songs, 7 songs", "Op. 55", "1880", "", "folk"],
    ["songsmother", "Songs My Mother Taught Me (Když mne stará matka)", "Op. 55 No. 4", "1880", "", "folk"],
    ["folktone", "In Folk Tone (V národním tónu)", "Op. 73", "1886", "", "folk"],
    ["lovesongs", "Love Songs, 8 songs", "Op. 83", "1888"],
    ["biblical", "Biblical Songs, 10 songs", "Op. 99", "1894", "", "sacred"]
  ]],
  ["Piano music", "key", "", [
    ["earlypolkas", "Early polkas: Forget-me-not Polka in C major, Polka per pedes, Polka in E major", "B. 1, 2bis, 3", "1854–60", "", "polka"],
    ["potpourris", "2 Potpourris on “King and Charcoal Burner”", "B. 22, 43", "1871–75", "", "opera"],
    ["silhouettes", "Silhouettes, 12 pieces", "Op. 8", ""],
    ["dumka35", "Dumka in D minor", "Op. 35", "1876", "", "folk hungarian"],
    ["variations36", "Theme with Variations in A♭ major", "Op. 36", "1876", "", "variations"],
    ["scottish", "Scottish Dances (Écossaises)", "Op. 41", "1877", "", "dance"],
    ["furiants", "2 Furiants", "Op. 42", "1878", "", "folk hungarian"],
    ["waltzes", "8 Waltzes", "Op. 54", "1879–80", "", "waltz"],
    ["mazurkas", "6 Mazurkas", "Op. 56", "1880", "", "mazurka"],
    ["bohemianforest", "From the Bohemian Forest (Ze Šumavy), 6 pieces for piano duet", "Op. 68", "1883–84", "", "nature programme"],
    ["poetic", "Poetic Tone Pictures (Poetické nálady), 13 pieces", "Op. 85", "1889", "", "programme"],
    ["suitea", "Suite in A major (“American”)", "Op. 98", "1894"],
    ["humoresques", "Humoresques, 8 pieces", "Op. 101", "1894"],
    ["humoresque", "Humoresque in G♭", "Op. 101 No. 7", "1894"]
  ]]
]);
