// Max Reger: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Max_Reger
// Catalogue numbers are Reger's opus numbers as the page prints them ("Op. 54/1" is written "Op. 54 No. 1"), otherwise the
// page's WoO numbers; works the page lists without either have none here. Years follow the page ("1897/98" is written "1897–98").
// Reger wrote no symphony, opera or mass. The page's table was read verbatim, but its "Details of sets" section was not, so
// sets are one entry each. Single pieces named from within a set are standard catalogue numbers, not from the page: the
// chorale fantasias Op. 40 No. 2 and Op. 52 Nos. 1–3, the Benedictus Op. 59 No. 9, the Aria Op. 103a No. 3, the motets
// Op. 110 Nos. 1–3, the Chaconne Op. 117 No. 4, the choruses Op. 138 Nos. 1, 3 and 4, and the songs Op. 76 Nos. 3 and 52.
// Keys not on the page, added as certain: Op. 42 Nos. 1–4, Op. 49 Nos. 1–2, Op. 57 and Op. 73.
// Folded: Op. 61a–g is one entry; the chorale cantatas WoO V/4 Nos. 1–5 are one entry; the four sets of selected folk songs
// for choir (WoO VI/6, 7, 10, 11) are one entry; Op. 111b and 111c are one entry; the song sets Opp. 4, 8 and 12, Opp. 88 and
// 97, the duets Opp. 14 and 111a and the sacred songs Opp. 19 and 105 are one entry each; the piano pieces WoO III/6, 7, 9, 18
// and 23 are one entry, as are WoO III/20–21; the Heroide and the Symphonic Movement of 1889–90 are one entry, as are the
// two early scherzos WoO II/1 and II/6. The umbrella opus numbers Op. 79, Op. 103 and Op. 144 are listed through their parts.
// Left out: the two-piano versions of Opp. 90 and 132 and the 1915 orchestration of Op. 86 (noted in its title); Op. 14b;
// Op. 79f and 79g; the songs without opus number (WoO VII) and the three sacred songs of 1900/1903; the smaller sacred choral
// pieces WoO VI/2, 3, 12, 16, 17, 18, 19, 20, 24, 27 and VII/30, An Zeppelin; the six chorale preludes without opus number
// (1893–1908); the Four pieces and Two pieces for piano (1901/1906) and the Marsch der Stiftsdamen; the arrangements (Fünf
// Spezialstudien after Chopin, violin parts for Clementi's Op. 36 sonatinas).
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "op132") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("reger", [
  ["Orchestral works", "orch", "", [
    ["op132", "Variations and Fugue on a Theme of Mozart", "Op. 132", "1914"],
    ["op100", "Variations and Fugue on a Theme of Hiller", "Op. 100", "1907"],
    ["op128", "Four Tone Poems after Arnold Böcklin", "Op. 128", "1913", "", "programme"],
    ["op125", "A Romantic Suite (after Eichendorff)", "Op. 125", "1912", "", "programme"],
    ["op90", "Sinfonietta in A major", "Op. 90", "1904–05"],
    ["op95", "Serenade in G major", "Op. 95", "1905–06"],
    ["op108", "Symphonic Prologue to a Tragedy", "Op. 108", "1908"],
    ["op120", "Comedy Overture (Eine Lustspielouvertüre)", "Op. 120", "1911"],
    ["op123", "Concerto in the Old Style in F major", "Op. 123", "1912"],
    ["op130", "Ballet Suite in D major", "Op. 130", "1913", "", "ballet"],
    ["op140", "A Patriotic Overture (Eine vaterländische Ouvertüre)", "Op. 140", "1915", "", "folk"],
    ["heroide", "Heroide and Symphonic Movement in D minor (early orchestral pieces)", "", "1889–90"],
    ["castravetera", "Castra vetera (incidental music)", "", "1889–90"]
  ]],
  ["Concertos", "conc", "", [
    ["op114", "Piano Concerto in F minor", "Op. 114", "1910"],
    ["op101", "Violin Concerto in A major", "Op. 101", "1907–08"],
    ["op50", "Two Romances for violin and small orchestra", "Op. 50", "1900"],
    ["op147", "Andante and Rondo for violin and orchestra", "Op. 147", "1916"],
    ["scherzino", "Scherzino in C major for horn and strings", "WoO I/6", "1899"]
  ]],
  ["Organ fantasias, fugues and sonatas", "key", "", [
    ["op46", "Fantasia and Fugue on B-A-C-H", "Op. 46", "1900"],
    ["op127", "Introduction, Passacaglia and Fugue in E minor", "Op. 127", "1913"],
    ["op57", "Symphonic Fantasia and Fugue in D minor", "Op. 57", "1901", "", "fugue"],
    ["op73", "Variations and Fugue on an Original Theme in F♯ minor", "Op. 73", "1903", "", "variations fugue"],
    ["op29", "Fantasia and Fugue in C minor", "Op. 29", "1898", "", "fugue"],
    ["op135b", "Fantasia and Fugue in D minor", "Op. 135b", "1916", "", "fugue"],
    ["op33", "Organ Sonata No. 1 in F♯ minor", "Op. 33", "1899"],
    ["op60", "Organ Sonata No. 2 in D minor", "Op. 60", "1901"],
    ["op16", "Organ Suite No. 1 in E minor", "Op. 16", "1894–95"],
    ["op92", "Organ Suite No. 2 in G minor", "Op. 92", "1905"],
    ["op56", "Five Easy Preludes and Fugues", "Op. 56", "1901", "", "fugue"],
    ["op85", "Four Preludes and Fugues", "Op. 85", "1905", "", "fugue"],
    ["passacagliadm", "Introduction and Passacaglia in D minor", "", "1899", "", "variations"],
    ["heilvar", "Variations and Fugue on “Heil unserm König, Heil”", "", "1901", "", "variations fugue"],
    ["pfdm", "Prelude and Fugue in D minor", "", "1902", "", "fugue"],
    ["pfgsm", "Prelude and Fugue in G♯ minor", "", "1906", "", "fugue"],
    ["pffsm", "Prelude and Fugue in F♯ minor", "", "1912", "", "fugue"]
  ]],
  ["Organ chorale fantasias and chorale preludes", "key", "sacred", [
    ["op27", "Chorale Fantasia “Ein feste Burg ist unser Gott”", "Op. 27", "1898", "", "fugue"],
    ["op30", "Chorale Fantasia “Freu dich sehr, o meine Seele”", "Op. 30", "1898", "", "fugue"],
    ["op40", "Chorale Fantasia “Wie schön leuchtet der Morgenstern”", "Op. 40 No. 1", "1899"],
    ["op40n2", "Chorale Fantasia “Straf mich nicht in deinem Zorn”", "Op. 40 No. 2", "1899", "", "fugue"],
    ["op52n1", "Chorale Fantasia “Alle Menschen müssen sterben”", "Op. 52 No. 1", "1900", "", "fugue"],
    ["op52n2", "Chorale Fantasia “Wachet auf, ruft uns die Stimme”", "Op. 52 No. 2", "1900", "", "fugue"],
    ["op52n3", "Chorale Fantasia “Halleluja! Gott zu loben, bleibe meine Seelenfreud”", "Op. 52 No. 3", "1900", "", "fugue"],
    ["op67", "52 Chorale Preludes", "Op. 67", "1902"],
    ["op79b", "Chorale Preludes", "Op. 79b", "1900–04"],
    ["op135a", "Thirty Little Chorale Preludes", "Op. 135a", "1914"]
  ]],
  ["Organ pieces", "key", "", [
    ["op7", "Three Organ Pieces", "Op. 7", "1892"],
    ["op47", "Six Trios", "Op. 47", "1900"],
    ["op59", "Twelve Pieces", "Op. 59", "1901"],
    ["benedictus", "Benedictus", "Op. 59 No. 9", "1901", "", "sacred"],
    ["op63", "Monologues (twelve pieces)", "Op. 63", "1902"],
    ["op65", "Twelve Pieces", "Op. 65", "1902"],
    ["op69", "Ten Pieces", "Op. 69", "1902"],
    ["op80", "Twelve Pieces", "Op. 80", "1904"],
    ["op129", "Nine Pieces", "Op. 129", "1913"],
    ["op145", "Seven Pieces", "Op. 145", "1915–16", "", "sacred"],
    ["preludecm", "Prelude in C minor", "", "1900"],
    ["romanzeam", "Romanze in A minor for harmonium", "", "1904"]
  ]],
  ["Piano works", "key", "", [
    ["op81", "Variations and Fugue on a Theme of J.S. Bach", "Op. 81", "1904"],
    ["op134", "Variations and Fugue on a Theme of Telemann", "Op. 134", "1914"],
    ["op11", "Seven Waltzes", "Op. 11", "1893", "", "waltz"],
    ["op13", "Lose Blätter (Loose Leaves)", "Op. 13", "1894"],
    ["op17", "Aus der Jugendzeit (From Youth)", "Op. 17", "1895"],
    ["op18", "Eight Improvisations", "Op. 18", "1896"],
    ["op20", "Five Humoresques", "Op. 20", "1898"],
    ["op24", "Six Morceaux", "Op. 24", "1898"],
    ["op25", "Aquarellen (Watercolours)", "Op. 25", "1897–98"],
    ["op26", "Seven Fantasy Pieces", "Op. 26", "1898"],
    ["op32", "Seven Character Pieces", "Op. 32", "1899"],
    ["op36", "Bunte Blätter (Coloured Leaves)", "Op. 36", "1899"],
    ["op44", "Ten Little Recital Pieces", "Op. 44", "1900"],
    ["op45", "Six Intermezzi", "Op. 45", "1900"],
    ["op53", "Silhouettes", "Op. 53", "1900"],
    ["op79a", "Ten Pieces", "Op. 79a", "1900–04"],
    ["op82", "Aus meinem Tagebuche (From My Diary), four volumes", "Op. 82", "1904–12"],
    ["op89", "Four Sonatinas", "Op. 89", "1905–08"],
    ["op99", "Six Preludes and Fugues", "Op. 99", "1907", "", "fugue"],
    ["op115", "Eight Episodes", "Op. 115", "1910"],
    ["op143", "Träume am Kamin (Dreams by the Fireside)", "Op. 143", "1915"]
  ]],
  ["Piano pieces without opus number", "key", "", [
    ["canons", "Canons in all major and minor keys", "WoO III/4", "1895", "", "fugue"],
    ["donau", "Improvisation on the Waltz “An der schönen blauen Donau”", "WoO III/11", "1898", "", "waltz"],
    ["blaetter", "Blätter und Blüten (Leaves and Blossoms)", "WoO III/12", "1900–02"],
    ["lefthand", "Four Special Studies for the Left Hand", "WoO III/13", "1901", "", "virtuoso"],
    ["perpetuum", "Perpetuum mobile in C♯ minor", "WoO III/19", "1905", "", "virtuoso"],
    ["scherzocaprice", "Scherzo and Caprice in F♯ minor", "WoO III/20–21", "1906", "", "virtuoso"],
    ["fughetta", "Fughetta on the “Deutschlandlied”", "WoO III/24", "1916", "", "fugue"],
    ["smallpieces", "Five small pieces: Grüße an die Jugend, Liebestraum, Miniature Gavotte, In der Nacht, Ewig Dein!", "WoO III/6, 7, 9, 18, 23", "1898–1907"],
    ["grandevalse", "Grande Valse de Concert (“Op. 378”)", "", "1891", "", "waltz"],
    ["etude", "Étude brillante in C minor", "", "1896", "", "virtuoso"],
    ["albumleaves", "Three Album Leaves", "", "1898–99"]
  ]],
  ["Piano duets and two pianos", "key", "", [
    ["op96", "Introduction, Passacaglia and Fugue in B minor for two pianos", "Op. 96", "1906", "", "variations fugue"],
    ["op86", "Variations and Fugue on a Theme of Beethoven, for two pianos (orchestrated 1915)", "Op. 86", "1904", "", "variations fugue"],
    ["op9", "Twelve Waltz-Caprices for piano duet", "Op. 9", "1892", "", "waltz"],
    ["op10", "Twenty German Dances for piano duet", "Op. 10", "1892", "", "landler"],
    ["op22", "Six Waltzes for piano duet", "Op. 22", "1898", "", "waltz"],
    ["op34", "Cinq Pièces pittoresques for piano duet", "Op. 34", "1899"],
    ["op58", "Six Burlesques for piano duet", "Op. 58", "1900"],
    ["op94", "Six Pieces for piano duet", "Op. 94", "1906"]
  ]],
  ["String quartets", "cham", "", [
    ["sq0", "String Quartet in D minor (early)", "WoO II/2", "1888–89"],
    ["sq1", "String Quartet No. 1 in G minor", "Op. 54 No. 1", "1901"],
    ["sq2", "String Quartet No. 2 in A major", "Op. 54 No. 2", "1901"],
    ["sq3", "String Quartet No. 3 in D minor", "Op. 74", "1903–04"],
    ["sq4", "String Quartet No. 4 in E♭ major", "Op. 109", "1909"],
    ["sq5", "String Quartet No. 5 in F♯ minor", "Op. 121", "1911"]
  ]],
  ["Violin sonatas", "cham", "", [
    ["vs1", "Violin Sonata No. 1 in D minor", "Op. 1", "1890"],
    ["vs2", "Violin Sonata No. 2 in D major", "Op. 3", "1891"],
    ["vs3", "Violin Sonata No. 3 in A major", "Op. 41", "1899"],
    ["vs4", "Violin Sonata No. 4 in C major", "Op. 72", "1903"],
    ["vs5", "Violin Sonata No. 5 in F♯ minor", "Op. 84", "1905"],
    ["vs6", "Violin Sonata No. 6 in D minor", "Op. 103b No. 1", "1909"],
    ["vs7", "Violin Sonata No. 7 in A major", "Op. 103b No. 2", "1909"],
    ["vs8", "Violin Sonata No. 8 in E minor", "Op. 122", "1911"],
    ["vs9", "Violin Sonata No. 9 in C minor", "Op. 139", "1915"]
  ]],
  ["Cello and clarinet sonatas", "cham", "", [
    ["cs1", "Cello Sonata No. 1 in F minor", "Op. 5", "1892"],
    ["cs2", "Cello Sonata No. 2 in G minor", "Op. 28", "1898"],
    ["cs3", "Cello Sonata No. 3 in F major", "Op. 78", "1904"],
    ["cs4", "Cello Sonata No. 4 in A minor", "Op. 116", "1910"],
    ["cls1", "Clarinet Sonata No. 1 in A♭ major (also for viola)", "Op. 49 No. 1", "1900"],
    ["cls2", "Clarinet Sonata No. 2 in F♯ minor (also for viola)", "Op. 49 No. 2", "1900"],
    ["cls3", "Clarinet Sonata No. 3 in B♭ major (also for viola)", "Op. 107", "1908–09"]
  ]],
  ["Piano trios, quartets and quintets", "cham", "", [
    ["ptrio1", "Piano Trio No. 1 in B minor for violin, viola and piano", "Op. 2", "1891"],
    ["ptrio2", "Piano Trio No. 2 in E minor", "Op. 102", "1907–08"],
    ["pq1", "Piano Quartet No. 1 in D minor", "Op. 113", "1910"],
    ["pq2", "Piano Quartet No. 2 in A minor", "Op. 133", "1914"],
    ["pquintet1", "Piano Quintet No. 1 in C minor", "WoO II/9", "1897–98"],
    ["pquintet2", "Piano Quintet No. 2 in C minor", "Op. 64", "1901–02"]
  ]],
  ["Trios, serenades and other chamber works", "cham", "", [
    ["op146", "Clarinet Quintet in A major", "Op. 146", "1915–16"],
    ["op118", "String Sextet in F major", "Op. 118", "1910"],
    ["op77b", "String Trio No. 1 in A minor", "Op. 77b", "1904"],
    ["op141b", "String Trio No. 2 in D minor", "Op. 141b", "1915"],
    ["op77a", "Serenade No. 1 in D major for flute, violin and viola", "Op. 77a", "1904"],
    ["op141a", "Serenade No. 2 in G major for flute, violin and viola", "Op. 141a", "1915"],
    ["windserenade", "Serenade in B♭ major for winds (first movement)", "WoO I/9", "1904"],
    ["op131b", "Three Duos (Canons and Fugues) for two violins", "Op. 131b", "1914", "", "fugue"],
    ["allegro2v", "Allegro in A major for two violins", "WoO II/18", "c. 1907"],
    ["scherzos", "Two early Scherzos in G minor (for flute and string quartet; for two string quartets)", "WoO II/1, II/6", "1888–92"]
  ]],
  ["Pieces for instrument and piano", "cham", "", [
    ["op93", "Suite in the Old Style in F major for violin and piano", "Op. 93", "1906"],
    ["op103a", "Suite in A minor for violin and piano", "Op. 103a", "1908"],
    ["aria", "Aria (from the Suite in A minor)", "Op. 103a No. 3", "1908"],
    ["op103c", "Twelve Little Pieces after his own songs, for violin and piano", "Op. 103c", "1909"],
    ["op79d", "Suite for violin and piano", "Op. 79d", "1902–04"],
    ["op87", "Two Pieces for violin and piano", "Op. 87", "1905"],
    ["op79e", "Two Pieces for cello and piano", "Op. 79e", "1902–04"],
    ["romanzeg", "Romanze in G major for violin and piano", "WoO II/10", "1901"],
    ["petitecaprice", "Petite Caprice in G minor for violin and piano", "WoO II/11", "1901", "", "virtuoso"],
    ["tarantella", "Tarantella in G minor for clarinet (or violin) and piano", "WoO II/12", "1901–02", "", "tarantella"],
    ["albumblatt", "Albumblatt in E♭ major for clarinet (or violin) and piano", "WoO II/13", "1902"],
    ["allegretto", "Allegretto grazioso in A major for flute and piano", "WoO II/14", "1902"],
    ["caprice", "Caprice in A minor for cello and piano", "WoO II/15", "1902", "", "virtuoso"]
  ]],
  ["Works for solo strings", "inst", "", [
    ["op131c", "Suites for solo cello", "Op. 131c", "1915"],
    ["op131d", "Three Suites for solo viola", "Op. 131d", "1915"],
    ["op42n1", "Sonata No. 1 in D minor for solo violin", "Op. 42 No. 1", "1900"],
    ["op42n2", "Sonata No. 2 in A major for solo violin", "Op. 42 No. 2", "1900"],
    ["op42n3", "Sonata No. 3 in B minor for solo violin", "Op. 42 No. 3", "1900"],
    ["op42n4", "Sonata No. 4 in G minor for solo violin", "Op. 42 No. 4", "1900"],
    ["op91", "Seven Sonatas for solo violin", "Op. 91", "1905"],
    ["op117", "Preludes and Fugues for solo violin", "Op. 117", "1909–12", "", "fugue"],
    ["chaconne", "Chaconne in G minor for solo violin", "Op. 117 No. 4", "1909–12", "", "variations"],
    ["op131a", "Six Preludes and Fugues for solo violin", "Op. 131a", "1914", "", "fugue"],
    ["woo2n16", "Prelude and Fugue in A minor for solo violin", "WoO II/16", "1902", "", "fugue"],
    ["woo2n19", "Prelude in E minor for solo violin", "WoO II/19", "1915"]
  ]],
  ["Choral works with orchestra", "chor", "", [
    ["op144b", "Requiem (Hebbel)", "Op. 144b", "1915", "", "lament sacred"],
    ["op106", "Psalm 100 in D major", "Op. 106", "1908–09", "", "sacred"],
    ["op112", "Die Nonnen (The Nuns)", "Op. 112", "1909"],
    ["op119", "Die Weihe der Nacht (The Consecration of Night)", "Op. 119", "1911", "", "nature"],
    ["op71", "Gesang der Verklärten (Song of the Transfigured)", "Op. 71", "1903"],
    ["op21", "Hymne an den Gesang (Hymn to Song)", "Op. 21", "1898"],
    ["op126", "Römischer Triumphgesang (Roman Song of Triumph)", "Op. 126", "1912"],
    ["op144a", "Der Einsiedler (The Hermit)", "Op. 144a", "1915"],
    ["op145a", "Latin Requiem in D minor (fragment)", "Op. 145a", "1914", "", "lament sacred"]
  ]],
  ["Motets and sacred choral works", "chor", "sacred", [
    ["op110n1", "Motet “Mein Odem ist schwach”", "Op. 110 No. 1", "1909–12"],
    ["op110n2", "Motet “Ach, Herr, strafe mich nicht”", "Op. 110 No. 2", "1909–12"],
    ["op110n3", "Motet “O Tod, wie bitter bist du”", "Op. 110 No. 3", "1909–12", "", "lament"],
    ["op138", "Eight Sacred Songs for choir", "Op. 138", "1914"],
    ["op138n1", "Der Mensch lebt und bestehet", "Op. 138 No. 1", "1914"],
    ["op138n3", "Nachtlied (“Die Nacht ist kommen”)", "Op. 138 No. 3", "1914"],
    ["op138n4", "Unser lieben Frauen Traum", "Op. 138 No. 4", "1914"],
    ["vaterunser", "Vater unser for twelve-part choir (completed by Hasse)", "", "1909"],
    ["kantaten", "Chorale Cantatas (Vom Himmel hoch, da komm ich her; O wie selig seid ihr doch, ihr Frommen; O Haupt voll Blut und Wunden; Meinem Jesum lass ich nicht; Auferstanden, auferstanden)", "WoO V/4 Nos. 1–5", "1903–06"],
    ["op61", "Easy Compositions for Church Use (Tantum ergo settings, Marienlieder, Four Funeral Songs)", "Op. 61a–g", "1901"],
    ["responsories", "Twenty Responsories", "", "1911"],
    ["woo6n13", "Twelve German Sacred Songs", "WoO VI/13", "1900"],
    ["woo6n14", "Seven Sacred Folk Songs", "WoO VI/14", "1900", "", "folk"]
  ]],
  ["Secular choral works", "chor", "", [
    ["op6", "Three Choruses with piano", "Op. 6", "1892"],
    ["op38", "Seven Male Choruses", "Op. 38", "1899"],
    ["op39", "Three Choruses for six-part choir", "Op. 39", "1899"],
    ["op83", "Ten Songs for male choir", "Op. 83", "1904–12"],
    ["op111b", "Three Songs for female choir (two sets, for four and for three parts)", "Op. 111b–c", "1909"],
    ["volkslieder", "Selected Folk Songs for choir (four sets, of 5, 9, 6 and 8 songs)", "WoO VI/6, 7, 10, 11", "1898–99", "", "folk"],
    ["weihegesang", "Weihegesang in A major for choir and winds", "WoO V/6", "1908"],
    ["sylvester", "Sylvester-Kanons", "WoO VIII/13", "1913", "", "fugue"]
  ]],
  ["Songs", "song", "", [
    ["op76", "Schlichte Weisen (Simple Songs)", "Op. 76", "1903–12"],
    ["wiegenlied", "Mariä Wiegenlied", "Op. 76 No. 52", "1903–12", "", "sacred"],
    ["waldeinsamkeit", "Waldeinsamkeit", "Op. 76 No. 3", "1903–12", "", "nature"],
    ["op124", "An die Hoffnung for alto and orchestra", "Op. 124", "1912"],
    ["op136", "Hymnus der Liebe for baritone (or alto) and orchestra", "Op. 136", "1914"],
    ["op137", "Twelve Sacred Songs", "Op. 137", "1914", "", "sacred"],
    ["sacredsongs", "Two Sacred Songs for voice and organ (two sets)", "Opp. 19, 105", "1898, 1907", "", "sacred"],
    ["songs1891", "Early songs (Six Songs; Five Songs; Five Songs)", "Opp. 4, 8, 12", "1891–93"],
    ["op15", "Ten Songs", "Op. 15", "1894"],
    ["duets", "Duets for soprano, alto and piano (sets of five and three)", "Opp. 14, 111a", "1894, 1909"],
    ["op23", "Four Songs", "Op. 23", "1898"],
    ["op31", "Six Poems by Anna Ritter", "Op. 31", "1898"],
    ["op35", "Six Songs", "Op. 35", "1899"],
    ["op37", "Five Songs", "Op. 37", "1899"],
    ["op43", "Eight Songs", "Op. 43", "1900"],
    ["op48", "Seven Songs", "Op. 48", "1900"],
    ["op51", "Twelve Songs", "Op. 51", "1900"],
    ["op55", "Fifteen Songs", "Op. 55", "1901"],
    ["op62", "Sixteen Songs", "Op. 62", "1901"],
    ["op66", "Twelve Songs", "Op. 66", "1902"],
    ["op68", "Six Songs", "Op. 68", "1902"],
    ["op70", "Seventeen Songs", "Op. 70", "1902"],
    ["op75", "Eighteen Songs", "Op. 75", "1904"],
    ["op79c", "Eight Songs", "Op. 79c", "1900–04"],
    ["op8897", "Four Songs (two sets)", "Opp. 88, 97", "1905–06"],
    ["op98", "Five Songs", "Op. 98", "1906"],
    ["op104", "Six Songs", "Op. 104", "1907"],
    ["op142", "Five New Children’s Songs", "Op. 142", "1915"]
  ]]
]);
