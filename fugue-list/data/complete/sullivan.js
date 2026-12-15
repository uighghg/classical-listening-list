// Arthur Sullivan: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Arthur_Sullivan
// The page gives no catalogue numbers, so that field is blank throughout. For hymns, carols, part-songs, songs and
// parlour ballads, and chamber and piano music the page only links out to gsarchive.net, and those pages were not read;
// those genres here hold only well-known pieces, added from general knowledge with the year left blank where not certain:
// Orpheus with His Lute, Let Me Dream Again, Sweethearts, Thou'rt Passing Hence, O Mistress Mine, O Hush Thee, My Babie,
// the hymn tunes St Kevin and Lux Eoi, the Romance for string quartet, the Duo concertante, Day Dreams and Twilight.
// Years not on the page: The Lost Chord (1877), Onward, Christian Soldiers (1871), the Romance (1859). The page dates the
// Boer War Te Deum to its 1902 performance and The Emerald Isle to its 1901 premiere; the years below are composition years.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "mikado") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("sullivan", [
  ["Operas", "opera", "opera", [
    ["sapphire", "The Sapphire Necklace (unperformed)", "", "c. 1863"],
    ["coxandbox", "Cox and Box", "", "1866"],
    ["contrabandista", "The Contrabandista", "", "1867"],
    ["thespis", "Thespis (music mostly lost)", "", "1871"],
    ["trialbyjury", "Trial by Jury", "", "1875"],
    ["thezoo", "The Zoo", "", "1875"],
    ["sorcerer", "The Sorcerer", "", "1877, rev. 1884"],
    ["pinafore", "H.M.S. Pinafore", "", "1878"],
    ["pirates", "The Pirates of Penzance", "", "1879"],
    ["patience", "Patience", "", "1881"],
    ["iolanthe", "Iolanthe", "", "1882"],
    ["princessida", "Princess Ida", "", "1884"],
    ["mikado", "The Mikado", "", "1885"],
    ["ruddigore", "Ruddigore", "", "1887"],
    ["yeomen", "The Yeomen of the Guard", "", "1888"],
    ["gondoliers", "The Gondoliers", "", "1889"],
    ["ivanhoe", "Ivanhoe", "", "1891"],
    ["haddonhall", "Haddon Hall", "", "1892"],
    ["utopia", "Utopia, Limited", "", "1893"],
    ["chieftain", "The Chieftain", "", "1894"],
    ["grandduke", "The Grand Duke", "", "1896"],
    ["beautystone", "The Beauty Stone", "", "1898"],
    ["roseofpersia", "The Rose of Persia", "", "1899"],
    ["emeraldisle", "The Emerald Isle (completed by Edward German)", "", "1900–01"]
  ]],
  ["Oratorios, cantatas and odes", "chor", "", [
    ["kenilworth", "The Masque at Kenilworth", "", "1864"],
    ["prodigalson", "The Prodigal Son, oratorio", "", "1869", "", "sacred"],
    ["onshoreandsea", "On Shore and Sea, dramatic cantata", "", "1871"],
    ["festivaltedeum", "Festival Te Deum", "", "1872", "", "sacred"],
    ["lightoftheworld", "The Light of the World, oratorio", "", "1873", "", "sacred"],
    ["martyrofantioch", "The Martyr of Antioch", "", "1880", "", "sacred"],
    ["colonialode", "Ode for the Opening of the Colonial and Indian Exhibition", "", "1886"],
    ["goldenlegend", "The Golden Legend, cantata", "", "1886"],
    ["imperialode", "Ode for the Laying of the Foundation Stone of the Imperial Institute", "", "1887"],
    ["boerwartedeum", "Te Deum Laudamus (first performed 1902)", "", "1900", "", "sacred"]
  ]],
  ["Symphonies", "orch", "", [
    ["irishsym", "Symphony in E (“Irish”)", "", "1866"]
  ]],
  ["Concertos", "conc", "", [
    ["cellocon", "Cello Concerto in D major (reconstructed by Charles Mackerras and David Mackie)", "", "1866"]
  ]],
  ["Overtures", "orch", "", [
    ["overtured", "Overture in D (lost)", "", "1858"],
    ["feastofroses", "The Feast of Roses, overture (lost)", "", "1860"],
    ["inmemoriam", "In Memoriam, overture in C", "", "1866", "", "lament"],
    ["marmion", "Marmion, overture", "", "1867", "", "programme"],
    ["diballo", "Overture di Ballo", "", "1870"]
  ]],
  ["Incidental music", "orch", "", [
    ["tempestmusic", "The Tempest, incidental music to Shakespeare's play", "", "1861"],
    ["merchantmusic", "The Merchant of Venice, incidental music to Shakespeare's play", "", "1871"],
    ["merrywives", "The Merry Wives of Windsor, incidental music to Shakespeare's play", "", "1874"],
    ["henryviii", "Henry VIII, incidental music to Shakespeare's play", "", "1877"],
    ["macbethmusic", "Macbeth, incidental music to Shakespeare's play", "", "1888"],
    ["foresters", "The Foresters, incidental music to Tennyson's play", "", "1892"],
    ["kingarthur", "King Arthur, incidental music to J. Comyns Carr's play", "", "1895"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["ileenchantee", "L'Île enchantée", "", "1864"],
    ["victoriamerrie", "Victoria and Merrie England", "", "1897"]
  ]],
  ["Marches", "orch", "", [
    ["processionmarch", "Procession March", "", "1863"],
    ["princessmarch", "Princess of Wales's March", "", "1863"],
    ["imperialmarch", "Imperial March", "", "1893"],
    ["beggarmarch", "The Absent-Minded Beggar March", "", "1899"]
  ]],
  ["Songs", "song", "", [
    ["thewindow", "The Window; or, The Song of the Wrens, song cycle (Tennyson)", "", "1871"],
    ["lostchord", "The Lost Chord", "", "1877"],
    ["orpheuslute", "Orpheus with His Lute", "", ""],
    ["omistress", "O Mistress Mine", "", ""],
    ["letmedream", "Let Me Dream Again", "", ""],
    ["sweethearts", "Sweethearts", "", ""],
    ["passinghence", "Thou'rt Passing Hence", "", ""],
    ["beggarsong", "The Absent-Minded Beggar (Kipling)", "", "1899"]
  ]],
  ["Part-songs", "chor", "", [
    ["longdaycloses", "The Long Day Closes", "", ""],
    ["ohushthee", "O Hush Thee, My Babie", "", ""]
  ]],
  ["Church music", "chor", "sacred", [
    ["watersofbabylon", "By the Waters of Babylon, anthem (unpublished)", "", "c. 1850"],
    ["singuntothelord", "Sing unto the Lord (unpublished)", "", "1855"],
    ["psalm103", "Psalm 103 (unpublished)", "", "1856"],
    ["weheard", "We Have Heard with Our Ears, anthem", "", "1860, rev. 1865"],
    ["olovethelord", "O Love the Lord, anthem", "", "1864"],
    ["serviceind","Te Deum, Jubilate and Kyrie in D major", "", "1866"],
    ["ogodworthy", "O God, Thou Art Worthy, wedding anthem", "", "1867"],
    ["otasteandsee", "O Taste and See, anthem", "", "1867"],
    ["rejoiceinlord", "Rejoice in the Lord, wedding anthem", "", "1868"],
    ["laymedown", "I Will Lay Me Down in Peace, anthem", "", "1868"],
    ["singoheavens", "Sing, O Heavens, anthem", "", "1869"],
    ["iwillworship", "I Will Worship, anthem", "", "1871"],
    ["russianchoruses", "Two Choruses adapted from Russian Church Music (Turn Thee Again; Mercy and Truth)", "", "1874"],
    ["lovingkindness", "I Will Mention the Loving-kindnesses, Easter anthem", "", "1875"],
    ["thypower", "I Will Sing of Thy Power, anthem", "", "1877"],
    ["hearkenunto", "Hearken unto Me, My People, anthem", "", "1877"],
    ["turnthyface", "Turn Thy Face, anthem", "", "1878"],
    ["wholike", "Who Is Like unto Thee, anthem", "", "1883"],
    ["christisrisen", "Christ Is Risen! Christ Is Risen!", "", ""]
  ]],
  ["Hymn tunes", "chor", "sacred", [
    ["stgertrude", "Onward, Christian Soldiers (hymn tune “St Gertrude”)", "", "1871"],
    ["propiordeo", "Nearer, My God, to Thee (hymn tune “Propior Deo”)", "", ""],
    ["stkevin", "Come, Ye Faithful, Raise the Strain (hymn tune “St Kevin”)", "", ""],
    ["luxeoi", "Alleluia! Alleluia! Hearts to Heaven and Voices Raise (hymn tune “Lux Eoi”)", "", ""]
  ]],
  ["Chamber music", "cham", "", [
    ["quartetromance", "Romance in G minor for string quartet", "", "1859"],
    ["duoconcertante", "Duo concertante for cello and piano", "", ""]
  ]],
  ["Piano works", "key", "", [
    ["daydreams", "Day Dreams, piano pieces", "", ""],
    ["twilightpiano", "Twilight", "", ""]
  ]]
]);
