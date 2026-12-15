// Percy Grainger: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Percy_Grainger
// Grainger used no opus numbers. Catalogue numbers are his own series numbers as the page gives them: BFMS (British
// Folk-Music Settings), AFMS (American), DFMS (Danish), SDFFI (Settings of Dance-Folksongs from the Faeroe Islands),
// OEPM (Settings from Chappell's Old English Popular Music), SCS (Sea Chanty Settings), KS (Kipling Settings), KJBC
// (Kipling Jungle Book Cycle), RMTB (Room-Music Tit-Bits) and S (Sentimentals). A setting that Grainger published in
// several versions under several numbers is one entry carrying all of them, in the page's order.
// Years are the page's spans from first sketch to final version. Grainger scored most works "elastically" for several
// forces; each entry is filed by its first or best-known scoring (the page's scorings are the guide).
// Lincolnshire Posy and Country Gardens are curated works, filed here by their curated ids.
// Not on the page but added as certain, with catalogue number and year left blank: Bold William Taylor, Six Dukes Went
// Afishin', Died for Love, British Waterside, The Pretty Maid Milkin' Her Cow, Knight and Shepherd's Daughter, Bridal
// Lullaby, the Paraphrase on Tchaikovsky's Flower Waltz and the Fantasy on Porgy and Bess.
// Folded: the Kipling Jungle Book Cycle has no entry of its own (its eleven numbers are listed singly under Kipling settings);
// The Power of Love (DFMS 2) is a movement of the Danish Folk-Music Suite; the wind-ensemble Spoon River (1933) and the
// two-piano Mock Morris ("Always Merry and Bright") are versions of the entries Spoon River and Mock Morris.
// Left out because the page gives the title only, with no scoring: the posthumously published settings Colleen Dhas,
// Creepin' Jane, Early One Morning, Gipsy's Wedding Day, Hard-Hearted Barbara Hellen, In Bristol Town, Lord Maxwell's
// Goodnight, The Maiden and the Frog, Mary Thomson, My Love's in Germany, Near Woodstock Town, The Old Woman at the
// Christening, O Mistress Mine and Rimmer and Goldcastle; the unfinished Kipling sketches The First Chantey, The
// Merchantmen, Merciful Town, Northern Ballad, The Rhyme of the Three Sealers, Ride with an Idle Whip, To Walcott Balestier,
// We Were Dreamers and Young British Soldier; and the juvenilia and sketches Afterword, Afton Water, Agincourt Song,
// Birthday Gift to Mother, The Bridegroom Grat, Bush Music, Death Song for Hjalmar Thuren, Evan Banks, The Hunt is Up,
// The Keel Row, Land o' the Leal, Nornagesti Rima, Norwegian Idyll, Saga of King Olaf, Sailor's Chanty, The Secret of
// the Sea, We Be Three Poor Mariners and You Wild and Mossy Mountains.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "posy") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("grainger", [
  ["Folk-music settings for band, orchestra and instruments", "orch", "folk", [
    ["posy", "Lincolnshire Posy", "BFMS 34, 35", "1905–37"],
    ["gardens", "Country Gardens", "BFMS 22", "1908–36", "key"],
    ["molly", "Molly on the Shore", "BFMS 1, 19, 23", "1907–47", "", "dance"],
    ["irishtune", "Irish Tune from County Derry (“Londonderry Air”)", "BFMS 6, 5, 15, 20, 29", "1902–20"],
    ["shepherdshey", "Shepherd’s Hey", "BFMS 3, 4, 16, 21", "1908–47", "", "dance"],
    ["spoonriver", "Spoon River", "AFMS 1, 3", "1919–33"],
    ["greenbushes", "Green Bushes (passacaglia on an English folksong)", "BFMS 12, 25", "1905–21", "", "variations"],
    ["danishsuite", "Suite on Danish Folksongs (“Danish Folk-Music Suite”)", "DFMS 2, 1, 10, 9", "1926–41"],
    ["lordpeter", "Lord Peter’s Stable-Boy", "DFMS 1", "1922–27"],
    ["scotchstrathspey", "Scotch Strathspey and Reel", "BFMS 28, 37", "1901–39", "", "dance"],
    ["marlborough", "Duke of Marlborough Fanfare, for brass", "BFMS 36", "1905–39"],
    ["lisbon", "Lisbon (“Dublin Bay”), for wind quintet", "BFMS 40", "1931", "cham"],
    ["sussexmummers", "Sussex Mummers’ Christmas Carol", "BFMS 2, 17", "1905–15", "cham"],
    ["lascandinavie", "La Scandinavie (Scandinavian Suite), for cello and piano", "", "1902", "cham"],
    ["jutish", "Jutish Medley", "DFMS 8, 9", "1923–29", "key"],
    ["merryking", "The Merry King", "BFMS 38, 39", "1905–39", "key"],
    ["letsdance", "Let’s Dance Gay in Green Meadow (“Faeroe Island Dance”)", "SDFFI", "1905–54", "key", "dance"],
    ["knightshepherd", "Knight and Shepherd’s Daughter", "", "", "key"],
    ["freshflower", "Beautiful Fresh Flower (Chinese melody)", "", "1935", "key"]
  ]],
  ["Orchestral and band works", "orch", "", [
    ["nutshell", "In a Nutshell, suite", "", "1908–16"],
    ["warriors", "The Warriors: Music to an Imaginary Ballet", "", "1913–16", "", "ballet"],
    ["hillsong1", "Hill Song No. 1", "", "1901–23", "", "nature"],
    ["hillsong2", "Hill Song No. 2", "", "1907–46", "", "nature"],
    ["colonialsong", "Colonial Song", "S 1", "1905–21", "", "folk"],
    ["childrensmarch", "Children’s March: “Over the Hills and Far Away”", "RMTB 4", "1916–18"],
    ["englishdance", "English Dance", "", "1899–1921", "", "dance"],
    ["youthfulsuite", "Youthful Suite", "", "1899–1945"],
    ["nordicprincess", "To a Nordic Princess", "", "1927–28"],
    ["blithebells", "Blithe Bells (free ramble on Bach’s “Sheep May Safely Graze”)", "", "1931"],
    ["immovabledo", "The Immovable Do", "", "1933–42"],
    ["harvesthymn", "Harvest Hymn", "", "1905–38"],
    ["powerofrome", "The Power of Rome and the Christian Heart", "", "1918–43", "", "programme"],
    ["hassan", "Hassan: General Dance (for Delius’s incidental music)", "", "1923", "", "dance"],
    ["trainmusic", "Train Music", "", "1901–57", "", "programme"],
    ["sailorssong", "Sailor’s Song", "", "1900–54"]
  ]],
  ["Chamber music", "cham", "", [
    ["mockmorris", "Mock Morris", "RMTB 1", "1910–14", "", "dance"],
    ["handel", "Handel in the Strand (clog dance)", "RMTB 2", "1911–47", "", "dance"],
    ["walkingtune", "Walking Tune", "RMTB 3", "1900–05"],
    ["arrival", "Arrival Platform Humlet, for viola", "RMTB 7", "1908–12", "inst"],
    ["lonelydesert", "The Lonely Desert-Man Sees the Tents of the Happy Tribes", "RMTB 9", "1911–54", "", "programme"],
    ["youthfulrapture", "Youthful Rapture, for cello and piano", "", "1901–29"],
    ["freemusic", "Free Music", "", "1907–36"],
    ["randomround", "Random Round", "", "1912–43"],
    ["echosong", "Echo-Song Trials", "", "1945"]
  ]],
  ["Piano works", "key", "", [
    ["easternintermezzo", "Eastern Intermezzo", "RMTB 5", "1899–1945"],
    ["englishwaltz", "English Waltz, for two pianos", "", "1899–1947", "", "waltz"],
    ["zanzibar", "Zanzibar Boat Song, for piano six hands", "RMTB 6", "1902"],
    ["dahomey", "In Dahomey (“Cakewalk Smasher”)", "", "1903–09", "", "ragtime"],
    ["wraithodin", "The Wraith of Odin, for two pianos", "", "1903–22"],
    ["worldyoung", "When the World Was Young, for two pianos", "S", "1910–11"],
    ["pritteling", "Pritteling, Pratteling, Pretty Poll Parrot, for two pianos", "", "1911"],
    ["lullabyfoster", "Lullaby from “Tribute to Foster”", "", "1915"],
    ["bridallullaby", "Bridal Lullaby", "", ""],
    ["ramble", "Ramble on the Last Love-Duet in Strauss’s “Der Rosenkavalier”", "", "1927", "", "opera"],
    ["flowerwaltz", "Paraphrase on Tchaikovsky’s Flower Waltz", "", "", "", "ballet waltz"],
    ["porgy", "Fantasy on Gershwin’s “Porgy and Bess”, for two pianos", "", "", "", "opera"]
  ]],
  ["Kipling settings", "chor", "", [
    ["dedication", "Dedication", "KS 1", "1901", "song"],
    ["fedourseas", "We Have Fed Our Seas", "KS 2", "1900–11"],
    ["morningsong", "Morning Song in the Jungle", "KS 3, KJBC 2", "1905", "", "nature"],
    ["tigertiger", "Tiger, Tiger", "KS 4, KJBC 9", "1905"],
    ["inuit", "The Inuit", "KS 5, KJBC 4", "1902"],
    ["anchorsong", "Anchor Song", "KS 6", "1899–1921"],
    ["widowsparty", "The Widow’s Party", "KS 7", "1906–26"],
    ["seonee", "Hunting-Song of the Seonee Pack", "KS 8, KJBC 8", "1899–1922"],
    ["shindand", "The Running of Shindand", "KS 9", "1901–04"],
    ["menofthesea", "The Men of the Sea", "KS 10", "1899", "song"],
    ["hardyal", "The Love Song of Har Dyal", "KS 11", "1901", "song"],
    ["soldier", "Soldier, Soldier", "KS 13", "1899–1908"],
    ["peora", "The Peora Hunt", "KS 14, KJBC 7", "1901–06"],
    ["mowgli", "Mowgli’s Song Against People", "KS 15, KJBC 11", "1903–56"],
    ["fallofstone", "The Fall of the Stone", "KS 16, KJBC 1", "1901–23"],
    ["nightsong", "Night Song in the Jungle", "KS 17, KJBC 3", "1899–1924", "", "nature"],
    ["recessional", "Recessional", "KS 18", "1905–29", "", "sacred"],
    ["reddog", "Red Dog", "KS 19, KJBC 6", "1941"],
    ["lukannon", "The Beaches of Lukannon", "KS 20, KJBC 5", "1898–1941", "", "nature"],
    ["onlyson", "The Only Son", "KS 21, KJBC 10", "1945–47", "song"],
    ["seawife", "The Sea Wife", "KS 22", "1898–1947"],
    ["dannydeever", "Danny Deever", "", "1903–22"],
    ["clampherdown", "Ballad of the Clampherdown (sketch)", "", "1899", "song"],
    ["bolivar", "Ballad of the “Bolivar” (sketch)", "", "1901"],
    ["gangespilot", "Ganges Pilot (sketch)", "", "1899", "song"],
    ["fishers", "Fisher’s Boarding House (sketch)", "", "1899", "orch"],
    ["threefriends", "There Were Three Friends (sketch)", "", "1898–99", "orch"]
  ]],
  ["Choral works", "chor", "", [
    ["tributefoster", "Tribute to Foster", "", "1913–31"],
    ["marchingsong", "Marching Song of Democracy", "", "1901–48"],
    ["merrywedding", "The Merry Wedding (Bridal Dance)", "", "1912–15", "", "folk dance"],
    ["bridestragedy", "The Bride’s Tragedy", "", "1908–13"],
    ["lads", "The Lads of Wamphray", "", "1904–38"],
    ["solomon", "Love Verses from “The Song of Solomon”", "", "1899–1931", "", "sacred"],
    ["attwilight", "At Twilight", "", "1900–09"],
    ["upcountry", "Australian Up-Country Song", "", "1905–28", "", "folk"],
    ["thanksgiving", "Thanksgiving Song", "", "1945"],
    ["thougracious", "Thou Gracious Power", "", "1952", "", "sacred"]
  ]],
  ["Folksong settings for chorus", "chor", "folk", [
    ["briggfair", "Brigg Fair", "BFMS 7", "1906–11"],
    ["seventeen", "I’m Seventeen Come Sunday", "BFMS 8", "1905–12"],
    ["shallowbrown", "Shallow Brown", "SCS 3", "1910–25"],
    ["dollar", "Dollar and a Half a Day", "SCS 2", "1908–09"],
    ["shenandoah", "Shenandoah", "SCS", "1907"],
    ["stormy", "Stormy (pumping chanty)", "", "1907"],
    ["fatherdaughter", "Father and Daughter", "SDFFI 1", "1908–09", "", "dance"],
    ["hunter", "Hunter in His Career", "OEPM 3, 4", "1904–30"],
    ["lostlady", "The Lost Lady Found", "BFMS 33", "1905–10"],
    ["eglamore", "Sir Eglamore", "BFMS 13", "1904–12"],
    ["yebanks", "Ye Banks and Braes o’ Bonnie Doon", "BFMS 31", "1901–32"],
    ["rivalbrothers", "The Rival Brothers (Faeroese ballad)", "", "1905–43"],
    ["builtdeark", "Who Built de Ark? (sketch)", "", "1911", "", "sacred"]
  ]],
  ["Folksong settings for solo voice", "song", "folk", [
    ["sprigofthyme", "The Sprig of Thyme", "BFMS 24", "1907–20"],
    ["willow", "Willow, Willow", "OEPM 1", "1898–1911"],
    ["boldwilliam", "Bold William Taylor", "", ""],
    ["sixdukes", "Six Dukes Went Afishin’", "", ""],
    ["diedforlove", "Died for Love", "", ""],
    ["britishwaterside", "British Waterside", "", ""],
    ["prettymaid", "The Pretty Maid Milkin’ Her Cow", "", ""],
    ["underbridge", "Under a Bridge", "DFMS 12", "1928–46"],
    ["stalt", "Stalt Vesselil (“Proud Vesselil”)", "DFMS", "1951"],
    ["david", "David of the White Rock", "", "1954"],
    ["songsnorth", "Songs of the North (14 Scottish songs, incl. “Skye Boat Song” and “Weaving Song”)", "", "1900–54"]
  ]],
  ["Songs", "song", "", [
    ["songofautumn", "A Song of Autumn", "", "1899", "", "nature"],
    ["tworavens", "The Two Ravens (“The Twa Corbies”)", "", "1903–09"],
    ["reiver", "A Reiver’s Neck-Verse", "", "1908"]
  ]],
  ["Juvenilia and sketches", "key", "", [
    ["pianoconcerto", "Piano Concerto (sketch, in two-piano score)", "", "1896", "conc"],
    ["rondo", "Rondo, for piano four hands", "", "1897"],
    ["themevar", "Theme and Variations, for string quartet", "", "1898", "cham", "variations"],
    ["peace", "Peace", "", "1898"],
    ["saxontwiplay", "Saxon Twi-Play", "", "1898"],
    ["oldenglishdance", "Old Little English Dance", "", "1899", "orch", "dance"],
    ["seasong", "Sea Song (sketch for “beatless music”)", "", "1907–46", "orch", "nature"]
  ]]
]);
