// Edward Elgar: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Edward_Elgar
// The fetch read the page's opus table verbatim only from Op. 1 to Op. 48; the rest of the table (Op. 49 to Op. 90 and the
// unnumbered works) came from a summary, so those rows are less certain, and the page's juvenilia list was only partly visible.
// Not on the readable part of the page and added from general knowledge, because the fetched page is incomplete: Fantasia and
// Fugue after Bach (Op. 86), Sérénade lyrique, Carissima, Mina, Empire March, Civic Fanfare, Arthur, Beau Brummel, The Fringes
// of the Fleet, Big Steamers, They are at rest, Fear not, O land, I sing the birth, Good morrow, My love dwelt in a Northern land,
// Evening Scene, Weary wind of the West, The Wanderer, Zut! zut! zut!, The Prince of Sleep, and the piano pieces Sonatina,
// May Song, Skizze, In Smyrna, Adieu and Serenade.
// Folded to keep to the scope: the wind-quintet "Shed" music (Op. 6) is one set entry; the Five Partsongs from the Greek
// Anthology (Op. 45), the Pageant of Empire songs and the songs of Sea Pictures and The Fringes of the Fleet stay inside their
// sets; The Spirit of England is one entry for its three parts; the Crown of India suite and the Three Bavarian Dances are not
// split further. Left out: the destroyed String Quartet (Op. 8) and Violin Sonata (Op. 9), and arrangements of other
// composers' music other than Op. 86.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "enigma") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("elgar", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 in A♭", "Op. 55", "1908"],
    ["sym2", "Symphony No. 2 in E♭ major", "Op. 63", "1909–11"],
    ["sym3", "Symphony No. 3 in C minor (sketches, elaborated by Anthony Payne)", "Op. 88", "1932–34"]
  ]],
  ["Oratorios and cantatas", "chor", "", [
    ["gerontius", "The Dream of Gerontius", "Op. 38", "1900"],
    ["apostles", "The Apostles, oratorio", "Op. 49", "1902–03", "", "sacred"],
    ["kingdom", "The Kingdom, oratorio", "Op. 51", "1901–06", "", "sacred"],
    ["lightoflife", "The Light of Life (Lux Christi), oratorio", "Op. 29", "1896", "", "sacred"],
    ["blackknight", "The Black Knight, symphony for chorus and orchestra", "Op. 25", "1889–93"],
    ["kingolaf", "Scenes from the Saga of King Olaf, cantata", "Op. 30", "1896"],
    ["banner", "The Banner of St George, ballad for chorus and orchestra", "Op. 33", "1897"],
    ["caractacus", "Caractacus, cantata", "Op. 35", "1897–98"],
    ["coronationode", "Coronation Ode", "Op. 44", "1902"],
    ["musicmakers", "The Music Makers, ode", "Op. 69", "1912"],
    ["spiritofengland", "The Spirit of England", "Op. 80", "1915–17", "", "lament"]
  ]],
  ["Concertos", "conc", "", [
    ["vc", "Violin Concerto in B minor", "Op. 61", "1910"],
    ["cello", "Cello Concerto in E minor", "Op. 85", "1919"],
    ["bsnromance", "Romance for bassoon and orchestra", "Op. 62", "1910"],
    ["pianoconc", "Piano Concerto (unfinished)", "Op. 90", "1909–25"]
  ]],
  ["Orchestral works", "orch", "", [
    ["enigma", "Enigma Variations", "Op. 36", "1899"],
    ["froissart", "Froissart, concert overture", "Op. 19", "1890", "", "programme"],
    ["cockaigne", "Cockaigne (In London Town), concert overture", "Op. 40", "1900–01", "", "programme"],
    ["inthesouth", "In the South (Alassio), concert overture", "Op. 50", "1903–04", "", "programme nature"],
    ["falstaff", "Falstaff, symphonic study in C minor", "Op. 68", "1913", "", "programme"],
    ["polonia", "Polonia, symphonic prelude", "Op. 76", "1915", "", "folk"],
    ["sursum", "Sursum corda (Élévation)", "Op. 11", "1894"],
    ["bachfugue", "Fantasia and Fugue in C minor (after Bach)", "Op. 86", "1921–22", "", "fugue"]
  ]],
  ["Works for string orchestra", "orch", "", [
    ["serenade", "Serenade for Strings in E minor", "Op. 20", "1892"],
    ["intro", "Introduction and Allegro for strings", "Op. 47", "1905"],
    ["elegy", "Elegy for strings", "Op. 58", "1909", "", "lament"],
    ["sospiri", "Sospiri", "Op. 70", "1914"]
  ]],
  ["Marches", "orch", "", [
    ["pomp", "Pomp and Circumstance March No. 1", "Op. 39", "1901"],
    ["pomp2", "Pomp and Circumstance March No. 2 in A minor", "Op. 39 No. 2", "1901"],
    ["pomp3", "Pomp and Circumstance March No. 3 in C minor", "Op. 39 No. 3", "1904"],
    ["pomp4", "Pomp and Circumstance March No. 4 in G major", "Op. 39 No. 4", "1907"],
    ["pomp5", "Pomp and Circumstance March No. 5 in C major", "Op. 39 No. 5", "1930"],
    ["pomp6", "Pomp and Circumstance March No. 6 in G minor (sketches, elaborated by Anthony Payne)", "Op. 39 No. 6", "1930"],
    ["imperial", "Imperial March", "Op. 32", "1897"],
    ["coronationmarch", "Coronation March", "Op. 65", "1911"],
    ["empiremarch", "Empire March", "", "1924"],
    ["civicfanfare", "Civic Fanfare", "", "1927"]
  ]],
  ["Suites and light orchestral pieces", "orch", "", [
    ["wand1", "The Wand of Youth, Suite No. 1", "Op. 1a", "1907", "", "programme"],
    ["wand2", "The Wand of Youth, Suite No. 2", "Op. 1b", "1908", "", "programme"],
    ["sevillana", "Sevillana", "Op. 7", "1884", "", "spanish"],
    ["op10n1", "Mazurka", "Op. 10 No. 1", "1899", "", "mazurka"],
    ["op10n2", "Sérénade mauresque", "Op. 10 No. 2", "1899"],
    ["op10n3", "Contrasts: The Gavotte A.D. 1700 and 1900", "Op. 10 No. 3", "1899", "", "dance"],
    ["minuet21", "Minuet", "Op. 21", "1897–99", "", "minuet"],
    ["bavarian", "Three Bavarian Dances", "Op. 27", "", "", "dance folk"],
    ["dreamchildren", "Dream Children, two pieces for small orchestra", "Op. 43", "1902", "", "programme"],
    ["serlyrique", "Sérénade lyrique", "", "1899"],
    ["carissima", "Carissima", "", "1913"],
    ["nursery", "Nursery Suite", "", "1930–31", "", "programme"],
    ["severn", "Severn Suite", "Op. 87", "1930", "", "programme"],
    ["mina", "Mina", "", "1933"],
    ["powick", "Powick Asylum Music (quadrilles, lancers and polkas)", "", "1879–84", "", "dance polka"]
  ]],
  ["Songs", "song", "", [
    ["seapictures", "Sea Pictures", "Op. 37", "1899"],
    ["flowers", "The Language of Flowers", "", "1872", "", "nature"],
    ["selfbanished", "The Self-Banished", "", "1875"],
    ["warsong", "A War Song", "Op. 5", "1884"],
    ["op16n1", "The Shepherd's Song", "Op. 16 No. 1", "1892"],
    ["op16n2", "Through the Long Days", "Op. 16 No. 2", "1885"],
    ["op16n3", "Rondel", "Op. 16 No. 3", "1894"],
    ["passingfair", "Is she not passing fair?", "", "1886"],
    ["thynkynge", "As I laye a-thynkynge", "", "1888"],
    ["windatdawn", "The Wind at Dawn", "", "1888", "", "nature"],
    ["queenmary", "Queen Mary's Song", "", "1889"],
    ["damaskrose", "Like to the Damask Rose", "", "1892"],
    ["songofautumn", "A Song of Autumn", "", "1892", "", "nature"],
    ["poetslife", "The Poet's Life", "", "1892"],
    ["dryfair", "Dry those fair, those crystal eyes", "", "1899"],
    ["op31n1", "After", "Op. 31 No. 1", "1900"],
    ["op31n2", "A Song of Flight", "Op. 31 No. 2", "1900"],
    ["op41n1", "In the Dawn", "Op. 41 No. 1", "1901"],
    ["op41n2", "Speak, Music!", "Op. 41 No. 2", "1901"],
    ["always", "Always and Everywhere", "", "1901"],
    ["gentlenight", "Come, Gentle Night!", "", "1901"],
    ["seventhread", "There are seven that pull the thread (from Grania and Diarmid)", "", "1901"],
    ["inmoonlight", "In Moonlight (from In the South)", "", "1904"],
    ["followcolours", "Follow the Colours (Marching Song)", "", "1907"],
    ["pleading", "Pleading", "Op. 48", "1908"],
    ["childasleep", "A Child Asleep", "", "1909"],
    ["op59n3", "Oh, soft was the song", "Op. 59 No. 3", "1910"],
    ["op59n5", "Was it some Golden Star?", "Op. 59 No. 5", "1910"],
    ["op59n6", "Twilight", "Op. 59 No. 6", "1910"],
    ["op60n1", "The Torch", "Op. 60 No. 1", "1909–10", "", "folk"],
    ["op60n2", "The River", "Op. 60 No. 2", "1909–10", "", "folk"],
    ["chariots", "The Chariots of the Lord", "", "1914"],
    ["fightforright", "Fight for Right", "", "1916"],
    ["fringes", "The Fringes of the Fleet, four songs for baritone and orchestra", "", "1917"],
    ["insidethebar", "Inside the Bar", "", "1917"],
    ["bigsteamers", "Big Steamers", "", "1918"],
    ["smoking", "The Smoking Cantata", "Op. 1001", "1919"],
    ["pageant", "Pageant of Empire, songs (including “The Blue Mountains” and “The Immortal Legions”)", "", "1924"]
  ]],
  ["Chamber music", "cham", "", [
    ["violinsonata", "Violin Sonata in E minor", "Op. 82", "1918"],
    ["quartet", "String Quartet in E minor", "Op. 83", "1918"],
    ["quintet", "Piano Quintet in A minor", "Op. 84", "1918–19"],
    ["salut", "Salut d'amour", "Op. 12", "1888"],
    ["romance1", "Romance for violin and piano", "Op. 1", "1878"],
    ["op4n1", "Idylle", "Op. 4 No. 1", "1883"],
    ["op4n2", "Pastourelle", "Op. 4 No. 2", "1883"],
    ["op4n3", "Virelai", "Op. 4 No. 3", "1883"],
    ["shedmusic", "Music for wind quintet (“Shed” music: Harmony Music, Promenades, Intermezzos, Dances)", "Op. 6", "1878–81"],
    ["duett", "Duett for trombone and double bass", "", "1887"],
    ["op13n1", "Mot d'amour", "Op. 13 No. 1", "1889–90"],
    ["op13n2", "Bizarrerie", "Op. 13 No. 2", "1889–90"],
    ["op15n1", "Chanson de nuit", "Op. 15 No. 1", "1897"],
    ["op15n2", "Chanson de matin", "Op. 15 No. 2", "1899"],
    ["capricieuse", "La Capricieuse", "Op. 17", "1891", "", "virtuoso"],
    ["exercises", "Very Easy Melodious Exercises in the First Position", "Op. 22", "1892"],
    ["etudes", "Études caractéristiques for solo violin", "Op. 24", "1892", "inst", "virtuoso"]
  ]],
  ["Stage works", "orch", "", [
    ["crownofindia", "The Crown of India, imperial masque", "Op. 66", "1911–12", "opera"],
    ["starlight", "The Starlight Express, incidental music", "Op. 78", "1915–16"],
    ["sanguine", "The Sanguine Fan, ballet", "Op. 81", "1917", "", "ballet"],
    ["grania", "Grania and Diarmid, incidental music and Funeral March", "Op. 42", "1901", "", "lament"],
    ["arthur", "Arthur, incidental music", "", "1923"],
    ["beaubrummel", "Beau Brummel, incidental music (Minuet)", "", "1928", "", "minuet"],
    ["spanishlady", "The Spanish Lady, opera (unfinished)", "Op. 89", "1933", "opera", "opera"]
  ]],
  ["Recitations with orchestra", "orch", "", [
    ["carillon", "Carillon", "Op. 75", "1914"],
    ["voixdesert", "Une voix dans le désert", "Op. 77", "1915"],
    ["drapeau", "Le drapeau belge", "Op. 79", "1917"]
  ]],
  ["Church music", "chor", "sacred", [
    ["op2n1", "Ave verum corpus", "Op. 2 No. 1", "1887"],
    ["op2n2", "Ave Maria", "Op. 2 No. 2", "1887"],
    ["op2n3", "Ave maris stella", "Op. 2 No. 3", "1887"],
    ["tedeum", "Te Deum and Benedictus", "Op. 34", "1897"],
    ["theyareatrest", "They are at rest", "", "1909", "", "lament"],
    ["hearken", "O hearken thou (Coronation Offertorium)", "Op. 64", "1911"],
    ["greatlord", "Great is the Lord (Psalm 48)", "Op. 67", "1912"],
    ["giveunto", "Give unto the Lord (Psalm 29)", "Op. 74", "1914"],
    ["fearnot", "Fear not, O land", "", "1914"],
    ["isingthebirth", "I sing the birth", "", "1928"],
    ["goodmorrow", "Good morrow, a carol", "", "1929"]
  ]],
  ["Part-songs", "chor", "", [
    ["op18n1", "O happy eyes", "Op. 18 No. 1", "1889"],
    ["northernland", "My love dwelt in a Northern land", "", "1889"],
    ["spanishserenade", "Spanish Serenade (“Stars of the Summer Night”)", "Op. 23", "1892"],
    ["op26n1", "The Snow", "Op. 26 No. 1", "1894", "", "nature"],
    ["op26n2", "Fly, Singing Bird", "Op. 26 No. 2", "1894", "", "nature"],
    ["op27n1", "From the Bavarian Highlands: The Dance (Sonnenbichl)", "Op. 27 No. 1", "1895–96", "", "folk"],
    ["op27n2", "From the Bavarian Highlands: False Love (Wamberg)", "Op. 27 No. 2", "1895–96", "", "folk"],
    ["op27n3", "From the Bavarian Highlands: Lullaby (In Hammersbach)", "Op. 27 No. 3", "1895–96", "", "folk"],
    ["op27n4", "From the Bavarian Highlands: Aspiration (Bei Sankt Anton)", "Op. 27 No. 4", "1895–96", "", "folk"],
    ["op27n5", "From the Bavarian Highlands: On the Alm (Hoch Alp)", "Op. 27 No. 5", "1895–96", "", "folk"],
    ["op27n6", "From the Bavarian Highlands: The Marksmen (Bei Murnau)", "Op. 27 No. 6", "1895–96", "", "folk"],
    ["greek", "Five Partsongs from the Greek Anthology", "Op. 45", "1902"],
    ["weary", "Weary wind of the West", "", "1902", "", "nature"],
    ["eveningscene", "Evening Scene", "", "1906", "", "nature"],
    ["christmasgreeting", "A Christmas Greeting", "Op. 52", "1907"],
    ["op53n1", "There is sweet music", "Op. 53 No. 1", "1907"],
    ["op53n2", "Deep in my soul", "Op. 53 No. 2", "1907"],
    ["op53n3", "O wild West Wind", "Op. 53 No. 3", "1907", "", "nature"],
    ["op53n4", "Owls (An Epitaph)", "Op. 53 No. 4", "1907", "", "nature lament"],
    ["reveille", "The Reveille", "Op. 54", "1907"],
    ["angelus", "Angelus (Tuscany)", "Op. 56", "1909"],
    ["gosong", "Go, Song of Mine", "Op. 57", "1909"],
    ["op71n1", "The Shower", "Op. 71 No. 1", "1914", "", "nature"],
    ["op71n2", "The Fountain", "Op. 71 No. 2", "1914", "", "nature"],
    ["deathhills", "Death on the Hills", "Op. 72", "1914"],
    ["op73n1", "Love's Tempest", "Op. 73 No. 1", "1914"],
    ["op73n2", "Serenade", "Op. 73 No. 2", "1914"],
    ["wanderer", "The Wanderer", "", "1923"],
    ["zut", "Zut! zut! zut!", "", "1923"],
    ["princesleep", "The Prince of Sleep", "", "1925"],
    ["queenalexandra", "So many true princesses who have gone (Queen Alexandra Memorial Ode)", "", "1932", "", "lament"]
  ]],
  ["Piano music", "key", "", [
    ["concertallegro", "Concert Allegro", "Op. 46", "1901"],
    ["sonatina", "Sonatina", "", "1889"],
    ["maysong", "May Song", "", "1901"],
    ["skizze", "Skizze", "", "1903"],
    ["insmyrna", "In Smyrna", "", "1905"],
    ["adieu", "Adieu", "", "1932"],
    ["pianoserenade", "Serenade", "", "1932"]
  ]],
  ["Organ music", "key", "", [
    ["organsonata1", "Organ Sonata No. 1 in G major", "Op. 28", "1895"],
    ["organsonata2", "Organ Sonata No. 2 (arranged by Ivor Atkins from the Severn Suite)", "Op. 87a", "1933"],
    ["vesper", "Vesper Voluntaries", "Op. 14", "1890", "", "sacred"],
    ["cantique", "Cantique", "Op. 3", "1912"]
  ]]
]);
