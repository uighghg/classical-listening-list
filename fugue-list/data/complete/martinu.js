// Bohuslav Martinů: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Bohuslav_Martin%C5%AF
// Catalogue numbers are Halbreich (H) numbers, as the page gives them; years are the page's dates of composition.
// One entry per work in the main genres. Songs and part-songs are given as the sets the page names (New Slovak Songs,
// Songs on One Page, Czech Madrigals, Brigand Songs and so on), not one by one.
// The three books of Puppets (Loutky, H 92, H 116, H 137) are one entry.
// Not in the source extract but added as certain: the cantatas The Mount of Three Lights (H 349), Hymn to St James (H 347),
// Mikeš of the Mountains (H 375) and The Prophecy of Isaiah (H 383), and the Double Concerto (H 271, a curated work).
// Left out: lost works (String Quartet H 60, Trio for flute, violin and bassoon H 265, the 1912 symphony movement H 45),
// the orchestral version of the Czech Rhapsody for violin (H 307 A, filed with H 307), and the juvenile Concerto for
// violin and piano (H 13).
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "sym6") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("martinu", [
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1", "H 289", "1942"],
    ["sym2", "Symphony No. 2", "H 295", "1943"],
    ["sym3", "Symphony No. 3", "H 299", "1944"],
    ["sym4", "Symphony No. 4", "H 305", "1945"],
    ["sym5", "Symphony No. 5", "H 310", "1946"],
    ["sym6", "Symphony No. 6 (“Fantaisies symphoniques”)", "H 343", "1953"]
  ]],
  ["Operas", "opera", "opera", [
    ["soldier", "Soldier and Dancer (Voják a tanečnice)", "H 162", "1927"],
    ["larmes", "The Tears of the Knife (Les Larmes du couteau)", "H 169", "1928"],
    ["souhaits", "The Three Wishes (Les Trois Souhaits ou Les vicissitudes de la vie), film-opera", "H 175", "1929"],
    ["jourbonte", "The Day of Kindness (Le jour de bonté)", "H 194", "1931"],
    ["hrymarii", "The Miracles of Mary (Hry o Marii)", "H 236", "1934", "", "sacred folk"],
    ["hlaslesa", "The Voice of the Forest (Hlas lesa), radio opera", "H 243", "1935"],
    ["comedybridge", "Comedy on the Bridge (Veselohra na mostě), radio opera", "H 247", "1935"],
    ["divadlo", "The Theatre Behind the Gate (Divadlo za branou), opera-ballet", "H 251", "1936", "", "ballet"],
    ["julietta", "Julietta (Snář, “The Key to Dreams”)", "H 253", "1937"],
    ["alexandre", "Alexander Bis (Dvakrát Alexandr), opera buffa", "H 255", "1937"],
    ["whatmen", "What Men Live By, opera-pastorale", "H 336", "1952"],
    ["marriage", "The Marriage", "H 341", "1952"],
    ["plainte", "Accusation Against the Unknown (Plainte contre inconnu)", "H 344", "1953"],
    ["mirandolina", "Mirandolina", "H 346", "1953"],
    ["ariane", "Ariane", "H 370", "1958"],
    ["greekpassion", "The Greek Passion", "H 372", "1957, rev. 1959"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["noc", "Night (Noc)", "H 89", "1914"],
    ["veils", "Dances with Veils (Tance se závoji), meloplastic dance scenes", "H 93", "1914"],
    ["stin", "The Shadow (Stín)", "H 102", "1916"],
    ["koleda", "Christmas Carol (Koleda), ballet with singing", "H 112", "1917", "", "folk"],
    ["istar", "Istar", "H 130", "1921"],
    ["mocny", "Who Is the Most Powerful in the World? (Kdo je na světě nejmocnější?)", "H 133", "1922"],
    ["vzpoura", "The Revolt (Vzpoura), ballet sketch", "H 151", "1925"],
    ["butterfly", "The Butterfly that Stamped (Motýl, který dupal)", "H 153", "1926"],
    ["raid", "The Amazing Flight (Le Raid merveilleux), mechanical ballet", "H 159", "1927"],
    ["revue", "La Revue de cuisine (The Kitchen Revue), jazz-ballet", "H 161", "1927"],
    ["ontourne", "On tourne", "H 163", "1927"],
    ["echec", "Check to the King (Échec au roi), jazz-ballet", "H 186", "1930"],
    ["spalicek", "The Chap-Book (Špalíček), ballet with singing", "H 214", "1932", "", "folk"],
    ["paris", "The Judgement of Paris (Le jugement de Paris)", "H 245", "1935"],
    ["strangler", "The Strangler, ballet for three dancers", "H 317", "1948"]
  ]],
  ["Orchestral works", "orch", "", [
    ["halftime", "Half-time, rondo for large orchestra", "H 142", "1924", "", "programme"],
    ["bagarre", "La Bagarre (The Tumult), allegro for large orchestra", "H 155", "1926", "", "programme"],
    ["rhapsody", "Rhapsody (Allegro symphonique) for large orchestra", "H 171", "1928"],
    ["partita", "Partita for string orchestra", "H 212", "1931"],
    ["sinfonia", "Sinfonia concertante for two orchestras", "H 219", "1932"],
    ["inventions", "Inventions, symphonic composition in three movements", "H 234", "1934"],
    ["grosso", "Concerto grosso for chamber orchestra", "H 263", "1937"],
    ["ricercari", "Three Ricercars (Tre ricercari) for chamber orchestra", "H 267", "1938"],
    ["lidice", "Memorial to Lidice", "H 296", "1943", "", "lament"],
    ["thunderbolt", "Thunderbolt P-47, scherzo for orchestra", "H 309", "1945", "", "programme"],
    ["toccata", "Toccata e due canzoni", "H 311", "1946"],
    ["lajolla", "Sinfonietta La Jolla for chamber orchestra with piano", "H 328", "1950"],
    ["intermezzo", "Intermezzo for orchestra", "H 330", "1950"],
    ["overture", "Overture for orchestra", "H 345", "1953"],
    ["frescoes", "The Frescoes of Piero della Francesca", "H 352", "1955"],
    ["rock", "The Rock, symphonic prelude for large orchestra", "H 363", "1957", "", "programme"],
    ["parables", "The Parables", "H 367", "1958", "", "programme"],
    ["estampes", "Estampes", "H 369", "1958"]
  ]],
  ["Piano concertos", "conc", "", [
    ["pc1", "Piano Concerto No. 1 in D major", "H 149", "1925"],
    ["leftdiv", "Divertimento (Concertino) in G major for piano left hand and small orchestra", "H 173", "1926–28"],
    ["pc2", "Piano Concerto No. 2", "H 237", "1934"],
    ["pfconcertino", "Concertino for piano and orchestra", "H 269", "1938"],
    ["giocosa", "Sinfonietta giocosa for piano and small orchestra", "H 282", "1940"],
    ["pc3", "Piano Concerto No. 3", "H 316", "1948"],
    ["pc4", "Piano Concerto No. 4 (“Incantations”)", "H 358", "1956"],
    ["pc5", "Piano Concerto No. 5 in B♭ major (“Fantasia concertante”)", "H 366", "1958"]
  ]],
  ["Violin concertos", "conc", "", [
    ["vnc1", "Violin Concerto No. 1", "H 226", "1933"],
    ["suiteconc", "Suite concertante in D major for violin and orchestra", "H 276", "1939, rev. 1944"],
    ["vncamera", "Concerto da camera for violin and string orchestra with piano and percussion", "H 285", "1941"],
    ["vnc2", "Violin Concerto No. 2", "H 293", "1943"]
  ]],
  ["Cello concertos", "conc", "", [
    ["vcconcertino", "Concertino in C minor for cello, winds, percussion and piano", "H 143", "1924"],
    ["vcc1", "Cello Concerto No. 1 in D major", "H 196", "1930, rev. 1939, 1955"],
    ["vcsonatacamera", "Sonata da camera for cello and small orchestra", "H 283", "1940"],
    ["vcc2", "Cello Concerto No. 2", "H 304", "1945"]
  ]],
  ["Concertos for other instruments", "conc", "", [
    ["hpdconc", "Concerto for harpsichord and small orchestra", "H 246", "1935"],
    ["violarhap", "Rhapsody-Concerto for viola and orchestra", "H 337", "1952"],
    ["oboeconc", "Concerto for oboe and small orchestra", "H 353", "1955"]
  ]],
  ["Concertos for several soloists", "conc", "", [
    ["sqconc", "Concerto for string quartet and orchestra", "H 207", "1931"],
    ["serenade4", "Divertimento (Serenade No. 4) for violin, viola and chamber orchestra", "H 215", "1932"],
    ["trioconcertino", "Concertino for piano trio and string orchestra", "H 232", "1933"],
    ["flvnconc", "Concerto for flute, violin and orchestra", "H 252", "1936"],
    ["duoconc1", "Duo concertante (Concerto No. 1) for two violins and orchestra", "H 264", "1937"],
    ["double", "Double Concerto for Two String Orchestras, Piano and Timpani", "H 271", "1938"],
    ["conc2pf", "Concerto for two pianos and orchestra", "H 292", "1943"],
    ["sinfconc2", "Sinfonia concertante No. 2 in B♭ major for violin, cello, oboe, bassoon and orchestra", "H 322", "1949"],
    ["duoconc2", "Concerto No. 2 in D major for two violins and orchestra", "H 329", "1950"],
    ["vnpfconc", "Concerto for violin, piano and orchestra", "H 342", "1953"]
  ]],
  ["Cantatas, oratorios and masses", "chor", "", [
    ["rapsodie", "Czech Rhapsody (Česká rapsodie), cantata", "H 118", "1918", "", "folk"],
    ["spectre", "The Spectre's Bride (Svatební košile), ballad for soloists, chorus and orchestra", "H 214 I A", "1932", "", "folk"],
    ["kytice", "Bouquet of Flowers (Kytice), cycle on folk texts", "H 260", "1937", "", "folk"],
    ["fieldmass", "Field Mass (Polní mše)", "H 279", "1939", "", "sacred"],
    ["stjames", "Hymn to St James (Hymnus k svatému Jakubu), cantata", "H 347", "1954", "", "sacred"],
    ["threelights", "The Mount of Three Lights (Hora tří světel), cantata", "H 349", "1954", "", "sacred"],
    ["gilgamesh", "The Epic of Gilgamesh (Gilgameš), oratorio", "H 351", "1955"],
    ["studanky", "The Opening of the Wells (Otvírání studánek), cantata", "H 354", "1955", "", "folk"],
    ["legenda", "The Legend of the Smoke from Potato Fires (Legenda z dýmu bramborové nati), cantata", "H 360", "1956", "", "folk"],
    ["pampelisky", "The Romance of the Dandelions (Romance z pampelišek), cantata", "H 364", "1957", "", "folk"],
    ["mikes", "Mikeš of the Mountains (Mikeš z hor), cantata", "H 375", "1959", "", "folk"],
    ["isaiah", "The Prophecy of Isaiah (Proroctví Izaiášovo), cantata", "H 383", "1959", "", "sacred"]
  ]],
  ["Choral works", "chor", "", [
    ["nursery", "Czech Nursery Rhymes, six female choruses", "H 209", "1931", "", "folk"],
    ["songsmary", "Four Songs about Mary (Čtyři písně o Marii)", "H 235", "1934", "", "sacred folk"],
    ["czmadrigals", "Czech Madrigals, eight madrigals", "H 278", "1939", "", "folk"],
    ["czmadrigals5", "Five Czech Madrigals", "H 321", "1948", "", "folk"],
    ["partsongs", "Three Part-Songs", "H 338", "1952"],
    ["brigand", "Brigand Songs, ten male choruses", "H 361", "1957", "", "folk"],
    ["madrigaly", "Madrigals", "H 380", "1959"],
    ["greeting", "Greeting, for children's choir", "H 384", "1959"]
  ]],
  ["Songs", "song", "", [
    ["slovaksongs", "New Slovak Songs, 30 songs in two sets", "H 126", "1920", "", "folk"],
    ["childsongs", "Children's Songs, two sets", "H 146", "1925"],
    ["negrosongs", "Two Songs on Texts of Negro Poetry", "H 232bis", "1932"],
    ["newchapbook", "New Chap-Book (Nový Špalíček), song cycle", "H 288", "1943", "", "folk"],
    ["onepage", "Songs on One Page (Písničky na jednu stránku)", "H 294", "1943", "", "folk"],
    ["twopages", "Songs on Two Pages (Písničky na dvě stránky)", "H 302", "", "", "folk"]
  ]],
  ["String quartets", "cham", "", [
    ["sqriders", "String Quartet (“Three Riders”, Tři jezdci)", "H 1", "1902"],
    ["sqebm", "String Quartet in E♭ minor", "H 103", "1917"],
    ["sq1", "String Quartet No. 1", "H 117", "1918"],
    ["sq2", "String Quartet No. 2", "H 150", "1925"],
    ["sq3", "String Quartet No. 3", "H 183", "1929"],
    ["sq4", "String Quartet No. 4", "H 256", "1937"],
    ["sq5", "String Quartet No. 5", "H 268", "1938"],
    ["sq6", "String Quartet No. 6", "H 312", "1946"],
    ["sq7", "String Quartet No. 7 (“Concerto da camera”)", "H 314", "1947"]
  ]],
  ["Violin and piano", "cham", "", [
    ["vnsonc", "Violin Sonata in C major", "H 120", "1919"],
    ["vnsondm", "Violin Sonata in D minor", "H 152", "1926"],
    ["vnimpromptu", "Impromptu, three pieces for violin and piano", "H 166", "1927"],
    ["vns1", "Violin Sonata No. 1", "H 182", "1929"],
    ["cinqpieces", "Five Short Pieces (Cinq pièces brèves) for violin and piano", "H 184", "1930"],
    ["romance", "Romance for violin and piano", "H 186bis", "1930"],
    ["vns2", "Violin Sonata No. 2", "H 208", "1931"],
    ["etudesryth", "Études rythmiques, seven pieces for violin and piano", "H 202", "1932", "", "virtuoso"],
    ["vnintermezzo", "Intermezzo, four pieces for violin and piano", "H 261", "1937"],
    ["vnsonatina", "Sonatina for violin and piano", "H 262", "1937"],
    ["madrigalstanzas", "Five Madrigal Stanzas for violin and piano", "H 297", "1943"],
    ["vns3", "Violin Sonata No. 3", "H 303", "1944"],
    ["czrhapvn", "Czech Rhapsody for violin and piano", "H 307", "1945", "", "folk"]
  ]],
  ["Cello and piano", "cham", "", [
    ["ariette", "Ariette for cello and piano", "H 188B", "1930"],
    ["nocturnes", "Nocturnes, four études for cello and piano", "H 189", "1931"],
    ["pastorals", "Pastorals, six pieces for cello and piano", "H 190", "1931"],
    ["minisuite", "Miniature Suite, seven easy pieces for cello and piano", "H 192", "1931"],
    ["arabesques", "Seven Arabesques for cello and piano", "H 201", "1931"],
    ["vcs1", "Cello Sonata No. 1", "H 277", "1939"],
    ["vcs2", "Cello Sonata No. 2", "H 286", "1941"],
    ["rossini", "Variations on a Theme of Rossini for cello and piano", "H 290", "1942", "", "variations"],
    ["vcs3", "Cello Sonata No. 3", "H 340", "1952"],
    ["slovakvar", "Variations on a Slovak Folk Song for cello and piano", "H 378", "1959", "", "variations folk"]
  ]],
  ["Other sonatas with piano", "cham", "", [
    ["flscherzo", "Scherzo (Divertimento) for flute and piano", "H 174 A", "1929"],
    ["flsonata", "Flute Sonata", "H 306", "1945"],
    ["vasonata", "Viola Sonata", "H 355", "1955"],
    ["clsonatina", "Clarinet Sonatina", "H 356", "1956"],
    ["tpsonatina", "Trumpet Sonatina", "H 357", "1957"]
  ]],
  ["Duos", "cham", "", [
    ["duovnvc1", "Duo No. 1 (Preludium and Rondo) for violin and cello", "H 157", "1927"],
    ["threemadrigals", "Three Madrigals (Duo No. 1) for violin and viola", "H 313", "1947"],
    ["duovnva2", "Duo No. 2 for violin and viola", "H 331", "1950"],
    ["recorders", "Divertimento for two recorders", "H 365", "1957"],
    ["duovnvc2", "Duo No. 2 in D major for violin and cello", "H 371", "1958"],
    ["twocellos", "Two Pieces for two cellos", "H 377", "1959"]
  ]],
  ["Trios", "cham", "", [
    ["strtrio1", "String Trio No. 1", "H 136", "1923"],
    ["pftrio1", "Piano Trio No. 1", "H 193", "1930"],
    ["sonatina2vn", "Sonatina for two violins and piano", "H 198", "1930"],
    ["sonata2vn", "Sonata for two violins and piano", "H 213", "1932"],
    ["serenade2", "Serenade No. 2 for two violins and viola", "H 216", "1932"],
    ["strtrio2", "String Trio No. 2", "H 238", "1934"],
    ["flvnpfsonata", "Sonata for flute, violin and piano", "H 254", "1937"],
    ["fourmadrigals", "Four Madrigals for oboe, clarinet and bassoon", "H 266", "1938"],
    ["promenades", "Promenades for flute, violin and harpsichord", "H 274", "1939"],
    ["bergerettes", "Bergerettes, five pieces for piano trio", "H 275", "1939"],
    ["madrigalsonata", "Madrigal-Sonata for flute, violin and piano", "H 291", "1942"],
    ["flvcpftrio", "Trio for flute, cello and piano", "H 300", "1944"],
    ["pftrio2", "Piano Trio No. 2 in D minor", "H 327", "1950"],
    ["pftrio3", "Piano Trio No. 3 in C major", "H 332", "1951"]
  ]],
  ["Other quartets", "cham", "", [
    ["clhnquartet", "Quartet in C major for clarinet, horn, cello and side drum", "H 139", "1924"],
    ["pfquartet", "Piano Quartet", "H 287", "1942"],
    ["oboequartet", "Quartet for oboe, violin, cello and piano", "H 315", "1947"],
    ["mazurkanoct", "Mazurka-Nocturne for oboe, two violins and cello", "H 325", "1949", "", "mazurka"]
  ]],
  ["Quintets", "cham", "", [
    ["pfqnt1911", "Piano Quintet", "H 35", "1911"],
    ["strquintet", "String Quintet", "H 164", "1927"],
    ["pfqnt1", "Piano Quintet No. 1", "H 229", "1933"],
    ["pfqnt2", "Piano Quintet No. 2", "H 298", "1944"],
    ["serenadecl", "Serenade for two clarinets and string trio", "H 334", "1951"]
  ]],
  ["Sextets, septets and nonets", "cham", "", [
    ["posviceni", "Posvícení (Der Fasching), octet", "H 2", "1907"],
    ["nonet1", "Nonet No. 1 (fragment)", "H 144", "1925"],
    ["sextet", "Sextet in E♭ major for winds and piano", "H 174", "1929"],
    ["rondes", "Les Rondes, suite of dances for septet", "H 200", "1930", "", "dance"],
    ["serenade1", "Serenade No. 1", "H 217", "1932"],
    ["serenade3", "Serenade No. 3", "H 218", "1932"],
    ["strsextet", "String Sextet", "H 224", "1932"],
    ["theremin", "Fantasia for theremin, oboe, string quartet and piano", "H 301", "1944"],
    ["stowe", "Stowe Pastorals for five recorders, clarinet, two violins and cello", "H 335", "1951"],
    ["nonet2", "Nonet No. 2", "H 374", "1959"],
    ["chambermusic1", "Chamber Music No. 1 (“Les fêtes nocturnes”)", "H 376", "1959"]
  ]],
  ["Piano works", "key", "", [
    ["pfsonata", "Piano Sonata", "H 350", "1954"],
    ["dumka", "Dumka", "H 4", "1909", "", "folk hungarian"],
    ["puppets", "Puppets (Loutky), three books", "H 92, H 116, H 137", "1914–24"],
    ["filmminiature", "Film en miniature", "H 148", "1925"],
    ["czdances3", "Three Czech Dances", "H 154", "1926", "", "folk hungarian"],
    ["borova", "Seven Czech Dances (Borová)", "H 195", "1930", "", "folk hungarian"],
    ["ritournelles", "Les Ritournelles, six pieces", "H 227", "1932"],
    ["dumka1", "Dumka No. 1", "H 249", "1936", "", "folk hungarian"],
    ["dumka2", "Dumka No. 2", "H 250", "1936", "", "folk hungarian"],
    ["crotchets", "Crotchets and Quavers", "H 257", "1937"],
    ["fantoccata", "Fantaisie et Toccata", "H 281", "1940"],
    ["dumka3", "Dumka No. 3", "H 285bis", "1941", "", "folk hungarian"],
    ["etudespolkas", "Études and Polkas, three books", "H 308", "1945", "", "virtuoso polka"],
    ["adagio", "Adagio (“Memories”)", "H 362", "1957"]
  ]],
  ["Works for two pianos", "key", "", [
    ["fantasia2pf", "Fantasia for two pianos", "H 180", "1929"],
    ["czdances2pf", "Three Czech Dances for two pianos", "H 324", "1949", "", "folk hungarian"],
    ["impromptu2pf", "Impromptu for two pianos", "H 359", "1956"]
  ]],
  ["Harpsichord works", "key", "", [
    ["hpdpieces", "Two Pieces for harpsichord (Deux pièces pour clavecin)", "H 244", "1935"],
    ["hpdsonata", "Harpsichord Sonata", "H 368", "1958"],
    ["hpdimpromptus", "Two Impromptus for harpsichord", "H 381", "1959"]
  ]],
  ["Organ works", "key", "", [
    ["vigilie", "Vigil (Vigilie), completed by Bedřich Janáček", "H 382", "1959"]
  ]]
]);
