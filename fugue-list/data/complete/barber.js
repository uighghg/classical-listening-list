// Samuel Barber: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Samuel_Barber
// Opus numbers and years as the page gives them; "rev." marks the page's revision dates.
// The String Quartet in B minor is Op. 11, but its catalogue field is left blank because the curated Adagio for Strings
// carries "Op. 11". The Chorale for Ascension Day, which the page marks "Op. 40 [sic]", has no catalogue number here.
// Song and choral sets whose numbers the page names (Opp. 2, 8, 10, 13, 18, 42, 45, the Three Sketches, Two Poems of
// the Wind, Two Songs of Youth) are listed piece by piece; cycles and sets it does not break down (Reincarnations,
// Mélodies passagères, Hermit Songs, Despite and Still, Excursions, Souvenirs, the two Antony and Cleopatra choruses)
// are one entry each. Serpent Heart (1946) and its revision Cave of the Heart (1947) are one entry.
// Barber's own arrangements that the page lists as separate works (Serenade for string orchestra, the Souvenirs
// ballet, Canzone, the choral versions of songs, the organ Silent Night) have their own entries.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "adagio") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("barber", [
  ["Orchestral works", "orch", "", [
    ["scandal", "Overture to The School for Scandal", "Op. 5", "1931"],
    ["shelley", "Music for a Scene from Shelley", "Op. 7", "1933", "", "programme"],
    ["adagio", "Adagio for Strings", "Op. 11", "1936"],
    ["essay1", "First Essay for Orchestra", "Op. 12", "1938"],
    ["essay2", "Second Essay for Orchestra", "Op. 17", "1942"],
    ["serenadeorch", "Serenade for String Orchestra", "Op. 1", "1944"],
    ["horizon", "Horizon", "", "1945"],
    ["medea", "Medea (ballet suite)", "Op. 23", "1947", "", "ballet"],
    ["vengeance", "Medea's Dance of Vengeance", "Op. 23a", "1955", "", "ballet"],
    ["vanessaint", "Vanessa: Intermezzo", "", "1958", "", "opera"],
    ["dienatali", "Die Natali, Chorale Preludes for Christmas", "Op. 37", "1960", "", "sacred"],
    ["nightflight", "Night Flight", "Op. 19a", "1964", "", "programme"],
    ["fadograph", "A Fadograph of a Yestern Scene", "Op. 44", "1971", "", "programme"],
    ["essay3", "Third Essay for Orchestra", "Op. 47", "1978"]
  ]],
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 (in One Movement)", "Op. 9", "1935–36, rev. 1942–43"],
    ["sym2", "Symphony No. 2", "Op. 19", "1944, rev. 1947"]
  ]],
  ["Concertos", "conc", "", [
    ["vc", "Violin Concerto", "Op. 14", "1939"],
    ["capricorn", "Capricorn Concerto", "Op. 21", "1944"],
    ["cello", "Cello Concerto", "Op. 22", "1945"],
    ["toccata", "Toccata Festiva", "Op. 36", "1960"],
    ["pc", "Piano Concerto", "Op. 38", "1962"],
    ["canzonetta", "Canzonetta for Oboe and Strings (from the unfinished Oboe Concerto)", "Op. 48", "1977–78"]
  ]],
  ["Operas", "opera", "opera", [
    ["vanessa", "Vanessa", "Op. 32", "1956–57, rev. 1964"],
    ["bridge", "A Hand of Bridge", "Op. 35", "1959"],
    ["antony", "Antony and Cleopatra", "Op. 40", "1966, rev. 1975"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["caveheart", "Cave of the Heart (first version: Serpent Heart)", "", "1946, rev. 1947"],
    ["souvenirsballet", "Souvenirs (ballet)", "Op. 28", "1955", "", "dance"]
  ]],
  ["Songs", "song", "", [
    ["sometime", "Sometime", "", "1917"],
    ["firelight", "In the Firelight", "", "1918"],
    ["isabel", "Isabel", "", "1919"],
    ["october", "October-Weather", "", "c. 1920", "", "nature"],
    ["fairyland", "My Fairyland", "", "1924"],
    ["windchildren", "Little Children of the Wind (from Two Poems of the Wind)", "", "1924", "", "nature"],
    ["windlonging", "Longing (from Two Poems of the Wind)", "", "1924", "", "nature"],
    ["madonna", "A Slumber Song of the Madonna", "", "1925", "", "sacred"],
    ["purple", "Fantasy in Purple", "", "1925"],
    ["youthinvocation", "Invocation to Youth (from Two Songs of Youth)", "", "1925"],
    ["youthgo", "I Never Thought That Youth Would Go (from Two Songs of Youth)", "", "1925"],
    ["askme", "Ask Me to Rest", "", "1926"],
    ["man", "Man", "", "1926"],
    ["watchers", "Watchers", "", "1926"],
    ["softvoices", "Music, When Soft Voices Die", "", "c. 1926"],
    ["wheel", "Mother, I Can Not Mind My Wheel", "", "1927"],
    ["thylove", "Thy Love", "", "1927"],
    ["naelark", "There's Nae Lark", "", "1927"],
    ["op2n1", "The Daisies", "Op. 2 No. 1", "1927", "", "nature"],
    ["op2n2", "With Rue My Heart Is Laden", "Op. 2 No. 2", "1928"],
    ["op2n3", "Bessie Bobtail", "Op. 2 No. 3", "1934"],
    ["dover", "Dover Beach", "Op. 3", "1931"],
    ["loveatdoor", "Love at the Door", "", "1934"],
    ["serenader", "Serenader", "", "1934"],
    ["lovescaution", "Love's Caution", "", "1935"],
    ["nightwanderers", "Night Wanderers", "", "1935"],
    ["imprisonment", "Of That So Sweet Imprisonment", "", "1935"],
    ["earthair", "Strings in the Earth and Air", "", "1935"],
    ["beggar", "Beggar's Song", "", "1936"],
    ["op10n1", "Rain Has Fallen", "Op. 10 No. 1", "1936"],
    ["op10n2", "Sleep Now", "Op. 10 No. 2", "1936"],
    ["op10n3", "I Hear an Army", "Op. 10 No. 3", "1936"],
    ["pinewood", "In the Dark Pinewood", "", "1937"],
    ["op13n1", "A Nun Takes the Veil", "Op. 13 No. 1", "1937–40"],
    ["op13n2", "The Secrets of the Old", "Op. 13 No. 2", "1937–40"],
    ["op13n3", "Sure on This Shining Night", "Op. 13 No. 3", "1937–40"],
    ["op13n4", "Nocturne", "Op. 13 No. 4", "1937–40"],
    ["newhouse", "Song for a New House", "", "1940"],
    ["op18n1", "The Queen's Face on the Summery Coin", "Op. 18 No. 1", "1942–43"],
    ["op18n2", "Monks and Raisins", "Op. 18 No. 2", "1942–43"],
    ["knoxville", "Knoxville: Summer of 1915", "Op. 24", "1947"],
    ["nuvoletta", "Nuvoletta", "Op. 25", "1947"],
    ["melodies", "Mélodies passagères", "Op. 27", "1950–51"],
    ["hermit", "Hermit Songs", "Op. 29", "1953", "", "sacred"],
    ["andromache", "Andromache's Farewell", "Op. 39", "1962"],
    ["despite", "Despite and Still", "Op. 41", "1968–69"],
    ["op45n1", "Now Have I Fed and Eaten Up the Rose", "Op. 45 No. 1", "1972"],
    ["op45n2", "A Green Lowland of Pianos", "Op. 45 No. 2", "1972"],
    ["op45n3", "O Boundless, Boundless Evening", "Op. 45 No. 3", "1972"]
  ]],
  ["Choral works", "chor", "", [
    ["job", "Motetto on Words from the Book of Job", "", "1930", "", "sacred"],
    ["op8n1", "The Virgin Martyrs", "Op. 8 No. 1", "1935–36", "", "sacred"],
    ["op8n2", "Let Down the Bars, O Death", "Op. 8 No. 2", "1936"],
    ["heavenhaven", "Heaven-Haven", "", "1937"],
    ["grandeur", "God's Grandeur", "", "1938", "", "sacred"],
    ["surechoral", "Sure on This Shining Night (chorus and piano)", "", "1938"],
    ["reincarnations", "Reincarnations", "Op. 16", "1939–40"],
    ["stopwatch", "A Stopwatch and an Ordnance Map", "Op. 15", "1940"],
    ["monkcat", "The Monk and His Cat (choral version)", "", "1953"],
    ["kierkegaard", "Prayers of Kierkegaard", "Op. 30", "1954", "", "sacred"],
    ["willow", "Under the Willow Tree (from Vanessa)", "", "1957–58", "", "opera"],
    ["ascension", "Chorale for Ascension Day (“Easter Chorale”)", "", "1965", "", "sacred"],
    ["antonychoruses", "Two Choruses from Antony and Cleopatra", "", "1966", "", "opera"],
    ["agnus", "Agnus Dei", "", "1967"],
    ["op42n1", "Twelfth Night", "Op. 42 No. 1", "1968"],
    ["op42n2", "To Be Sung on the Water", "Op. 42 No. 2", "1968"],
    ["lovers", "The Lovers", "Op. 43", "1971"]
  ]],
  ["Piano music", "key", "", [
    ["melodyf", "Melody in F", "", "1917"],
    ["sadness", "Sadness", "", "1917"],
    ["largo", "Largo", "", "1918"],
    ["warsong", "War Song", "", "1918"],
    ["twilight", "At Twilight", "", "1919"],
    ["lullaby", "Lullaby", "", "1919"],
    ["lovesong", "Love Song (from Three Sketches)", "", "1923–24"],
    ["steinway", "To My Steinway (from Three Sketches)", "", "1923–24"],
    ["sketchminuet", "Minuet (from Three Sketches)", "", "1923–24", "", "minuet"],
    ["haydnfantasie", "Fantasie in the Style of Joseph Haydn (two pianos)", "", "1924"],
    ["tragicdrama", "Prelude to a Tragic Drama", "", "1925"],
    ["westchester", "Fresh from West Chester (“Some Jazzing”)", "", "1925–26"],
    ["essay3piano", "Essay III", "", "1926"],
    ["interlude1", "Interlude No. 1 (“Adagio for Jeanne”)", "", "1931"],
    ["interlude2", "Interlude No. 2", "", "1932"],
    ["excursions", "Excursions", "Op. 20", "1944", "", "folk"],
    ["sonata", "Piano Sonata", "Op. 26", "1949"],
    ["souvenirs", "Souvenirs (piano duet; also for piano solo)", "Op. 28", "1952", "", "dance"],
    ["nocturne", "Nocturne (“Homage to John Field”)", "Op. 33", "1959"],
    ["afterconcert", "After the Concert", "", "1960s"],
    ["ballade", "Ballade", "Op. 46", "1977"]
  ]],
  ["Chamber music", "cham", "", [
    ["gypsydance", "Gypsy Dance from The Rose Tree", "", "1922", "", "dance opera"],
    ["serenade", "Serenade for String Quartet", "Op. 1", "1928"],
    ["violinsonata", "Violin Sonata in F minor (lost except the third movement)", "Op. 4", "1928"],
    ["cellosonata", "Cello Sonata", "Op. 6", "1932"],
    ["quartet", "String Quartet in B minor", "", "1936"],
    ["commemorative", "Commemorative March", "", "1941"],
    ["quartete", "String Quartet in E major (unfinished; second movement only)", "", "1947"],
    ["adventure", "Adventure", "", "1954"],
    ["summer", "Summer Music", "Op. 31", "1956", "", "nature"],
    ["cathedral", "Chorale for Washington Cathedral", "", "1960s"],
    ["canzone", "Canzone", "Op. 38a", "1961"],
    ["mutations", "Mutations from Bach", "", "1967"]
  ]],
  ["Organ and carillon music", "key", "", [
    ["longwood", "To Longwood Gardens", "", "1925"],
    ["preludefugue", "Prelude and Fugue in B minor", "", "1927", "", "fugue"],
    ["carillon", "Suite for Carillon", "", "1931"],
    ["neworgan", "Chorale for a New Organ", "", "1936"],
    ["wondrous", "Variations on a Shape-Note Hymn (“Wondrous Love”)", "Op. 34", "1959", "", "variations sacred folk"],
    ["silentnight", "Chorale Prelude on “Silent Night”", "Op. 37", "1960", "", "sacred"]
  ]],
  ["Band music", "orch", "", [
    ["commando", "Commando March", "", "1943"],
    ["funeralmarch", "Funeral March", "", "1943", "", "lament"]
  ]]
]);
