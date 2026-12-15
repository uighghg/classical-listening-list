// Darius Milhaud: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Darius_Milhaud
// Catalogue numbers are Milhaud's opus numbers as the page gives them; years are composition years from the page.
// Milhaud wrote 443 opus numbers, so to stay near 200 entries the operas, symphonies, numbered concertos, string quartets,
// sonatas and most of the ballets and chamber music are listed in full, while the occasional orchestral pieces, piano
// miniatures, choral works, songs and incidental music are given as their best-known works only.
// Folded: Milhaud's own reductions and re-scorings of works already listed (Le bœuf sur le toit for two pianos Op. 58a and
// the Cinéma-fantaisie for violin and piano; La création du monde for piano quintet Op. 81b; Scaramouche for saxophone or
// clarinet and orchestra Op. 165c/d; Suite française for orchestra Op. 254; Moyen âge fleuri Op. 152d and Opus Americanum
// No. 2 Op. 219b, the ballet and concert forms of Suite provençale and Moïse; Jeux de printemps Op. 243b; Les songes for
// two pianos Op. 237; the orchestral Saudades do Brasil Op. 67b and Rag-Caprices; the orchestral or piano twins of
// La muse ménagère, Le globe-trotter, Les charmes de la vie, La couronne de Marguerite, Kentuckiana, Le bal martiniquais,
// Paris, La libertadora and Six danses; Suite concertante Op. 278a after the marimba concerto; Musique de théâtre Op. 334b
// after Saül; Protée Op. 17, represented by its Suite symphonique No. 2).
// Left out to keep to the cap: arrangements of other composers (Trois caprices de Paganini Op. 97, Dixième sonate de
// Baptiste Anet Op. 144, Introduction et allegro after Couperin Op. 220, Suite d'après Corrette Op. 161b, the Ondes Martenot
// suite, La bien-aimée Op. 101); the smaller ballet contributions (L'éventail de Jeanne, La cueillette des citrons Op. 298b);
// the occasional orchestral pieces (L'oiseau Op. 181, Aspen Sérénade Op. 361, Symphoniette Op. 363, Pensée amicale Op. 342,
// Aubade Op. 387, Ouverture philharmonique Op. 397, Promenade concert Op. 424, Suite en G Op. 431, Musique pour Prague,
// l'Indiana, Lisbonne, la Nouvelle-Orléans, Graz, Ars Nova and San Francisco Opp. 415–436, Ode pour Jérusalem Op. 440,
// West Point Suite Op. 313, 2 Hymnes, fanfares and marches); Air for viola Op. 242 and Stanford Sérénade Op. 430; the
// Impromptu Op. 91, La reine de Saba Op. 207 and Hommage à Igor Stravinsky Op. 435; Quatre esquisses Op. 227, L'album de
// Madame Bovary, Trois valses, the children's pieces and the smaller piano and organ pieces; most of the choral works,
// songs and incidental music; and all the film, radio and electroacoustic scores.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "creation") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("milhaud", [
  ["Operas", "opera", "opera", [
    ["brebis", "La brebis égarée", "Op. 4", "1910–14"],
    ["eumenides", "Les Euménides (L'Orestie III)", "Op. 41", "1917–23"],
    ["orphee", "Les malheurs d'Orphée", "Op. 85", "1924"],
    ["esther", "Esther de Carpentras (opera buffa)", "Op. 89", "1925–26"],
    ["matelot", "Le pauvre matelot", "Op. 92", "1926"],
    ["europe", "L'enlèvement d'Europe (opéra-minute)", "Op. 94", "1927"],
    ["ariane", "L'abandon d'Ariane (opéra-minute)", "Op. 98", "1927"],
    ["thesee", "La délivrance de Thésée (opéra-minute)", "Op. 99", "1927"],
    ["colomb", "Christophe Colomb", "Op. 102", "1928"],
    ["maximilien", "Maximilien", "Op. 110", "1930"],
    ["gueux", "L'opéra du gueux (ballad opera after Gay)", "Op. 171", "1937"],
    ["medee", "Médée", "Op. 191", "1938"],
    ["bolivar", "Bolivar", "Op. 236", "1943"],
    ["david", "David", "Op. 320", "1952–53"],
    ["fiesta", "Fiesta", "Op. 370", "1958"],
    ["merecoupable", "La mère coupable", "Op. 412", "1964–65"],
    ["saintlouis", "Saint-Louis, roi de France (opera-oratorio)", "Op. 434", "1970", "", "sacred"]
  ]],
  ["Incidental music", "chor", "", [
    ["agamemnon", "Agamemnon (L'Orestie I)", "Op. 14", "1913–14"],
    ["choephores", "Les Choéphores (L'Orestie II)", "Op. 24", "1915"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["creation", "La création du monde", "Op. 81", "1923"],
    ["boeuf", "Le bœuf sur le toit", "Op. 58", "1920"],
    ["homme", "L'homme et son désir", "Op. 48", "1918"],
    ["maries", "Les mariés de la tour Eiffel (Marche nuptiale; Fugue du massacre)", "Op. 70", "1921"],
    ["salade", "Salade (ballet chanté)", "Op. 83", "1924"],
    ["trainbleu", "Le train bleu (opérette dansée)", "Op. 84", "1924"],
    ["songes", "Les songes", "Op. 124", "1933"],
    ["moise", "Moïse", "Op. 219", "1940"],
    ["jeuxprintemps", "Jeux de printemps", "Op. 243", "1944", "", "nature"],
    ["cloches", "Les cloches (after Poe)", "Op. 259", "1946"],
    ["adame", "'Adame Miroir", "Op. 283", "1948"],
    ["vendanges", "Vendanges", "Op. 317", "1952"],
    ["rosevents", "La rose des vents", "Op. 367", "1957"],
    ["branche", "La branche des oiseaux", "Op. 374", "1958–59"]
  ]],
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1", "Op. 210", "1939"],
    ["sym2", "Symphony No. 2", "Op. 247", "1944"],
    ["sym3", "Symphony No. 3 (“Te Deum”, with chorus)", "Op. 271", "1946", "chor", "sacred"],
    ["sym4", "Symphony No. 4 (for the centenary of the 1848 Revolution)", "Op. 281", "1947", "", "programme"],
    ["sym5", "Symphony No. 5", "Op. 322", "1953"],
    ["sym6", "Symphony No. 6", "Op. 343", "1955"],
    ["sym7", "Symphony No. 7", "Op. 344", "1955"],
    ["sym8", "Symphony No. 8 (“Rhodanienne”)", "Op. 362", "1957", "", "nature"],
    ["sym9", "Symphony No. 9", "Op. 380", "1959"],
    ["sym10", "Symphony No. 10", "Op. 382", "1960"],
    ["sym11", "Symphony No. 11 (“Romantique”)", "Op. 384", "1960"],
    ["sym12", "Symphony No. 12 (“Rurale”)", "Op. 390", "1961"]
  ]],
  ["Little symphonies", "orch", "", [
    ["ls1", "Little Symphony No. 1 (“Le printemps”)", "Op. 43", "1917", "", "nature"],
    ["ls2", "Little Symphony No. 2 (“Pastorale”)", "Op. 49", "1918", "", "nature"],
    ["ls3", "Little Symphony No. 3 (“Sérénade”)", "Op. 71", "1921"],
    ["ls4", "Little Symphony No. 4 (“Dixtuor à cordes”)", "Op. 74", "1921"],
    ["ls5", "Little Symphony No. 5 (“Dixtuor d'instruments à vent”)", "Op. 75", "1922"],
    ["ls6", "Little Symphony No. 6", "Op. 79", "1923"]
  ]],
  ["Orchestral works", "orch", "", [
    ["suitesym1", "Suite symphonique No. 1 (after La brebis égarée)", "Op. 12", "1913–14"],
    ["suitesym2", "Suite symphonique No. 2 (after Protée)", "Op. 57", "1919"],
    ["serenade3", "Sérénade en trois parties", "Op. 62", "1920–21"],
    ["suiteprov", "Suite provençale", "Op. 152c", "1936", "", "folk"],
    ["carnlondres", "Le carnaval de Londres", "Op. 172", "1937"],
    ["cortege", "Cortège funèbre (from the film L'espoir)", "Op. 202", "1939", "", "lament"],
    ["danspal", "Sept danses sur des airs palestiniens", "Op. 267", "1946–47", "", "folk dance"],
    ["kentuckiana", "Kentuckiana (divertissement on Kentucky airs)", "Op. 287", "1948", "", "folk"],
    ["campagnarde", "Suite campagnarde", "Op. 329", "1953"],
    ["mediterr", "Ouverture méditerranéenne", "Op. 330", "1953"],
    ["charmes", "Les charmes de la vie (Hommage à Watteau)", "Op. 360", "1957", "", "programme"],
    ["phocion", "Les funérailles de Phocion (Hommage à Poussin)", "Op. 385", "1960", "", "programme lament"],
    ["frenchman", "A Frenchman in New York", "Op. 399", "1962", "", "programme"],
    ["meurtre", "Meurtre d'un grand chef d'état (in memory of John F. Kennedy)", "Op. 405", "1963", "", "lament"],
    ["odemorts", "Ode pour les morts des guerres", "Op. 406", "1963", "", "lament"],
    ["claudel", "Symphonie pour l'univers claudélien", "Op. 427", "1968"],
    ["suitefr", "Suite française (for band)", "Op. 248", "1944", "", "folk"]
  ]],
  ["Piano concertos", "conc", "", [
    ["pc1", "Piano Concerto No. 1", "Op. 127", "1933"],
    ["pc2", "Piano Concerto No. 2", "Op. 225", "1941"],
    ["pc3", "Piano Concerto No. 3", "Op. 270", "1946"],
    ["pc4", "Piano Concerto No. 4", "Op. 295", "1949"],
    ["pc5", "Piano Concerto No. 5", "Op. 346", "1955"],
    ["twopc1", "Concerto No. 1 for two pianos and orchestra", "Op. 228", "1941"],
    ["twopc2", "Concerto No. 2 for two pianos and four percussionists", "Op. 394", "1961"],
    ["camargue", "Poème sur un cantique de Camargue (piano and orchestra)", "Op. 13", "1913"],
    ["ballade", "Ballade for piano and orchestra", "Op. 61", "1920"],
    ["etudes5", "Cinq études for piano and orchestra", "Op. 63", "1920", "", "virtuoso"],
    ["carnavalaix", "Le carnaval d'Aix (fantasy for piano and orchestra)", "Op. 83b", "1926", "", "programme"],
    ["fantpast", "Fantaisie pastorale (piano and orchestra)", "Op. 188", "1938"],
    ["suite2p", "Suite for two pianos and orchestra", "Op. 300", "1950"],
    ["concautomne", "Concertino d'automne (two pianos and eight instruments)", "Op. 309", "1951", "", "nature"],
    ["concchambre", "Concert de chambre (piano, wind quintet and string quintet)", "Op. 389", "1961"]
  ]],
  ["Violin concertos", "conc", "", [
    ["vc1", "Violin Concerto No. 1", "Op. 93", "1927"],
    ["vc2", "Violin Concerto No. 2", "Op. 263", "1946"],
    ["vc3", "Violin Concerto No. 3 (“Concert royal”)", "Op. 373", "1958"],
    ["cinema", "Cinéma-fantaisie sur Le bœuf sur le toit (violin and orchestra)", "Op. 58b", "1919", "", "virtuoso"],
    ["concprintemps", "Concertino de printemps (violin and chamber orchestra)", "Op. 135", "1934", "", "nature"],
    ["musboston", "Music for Boston (violin and chamber orchestra)", "Op. 414", "1965"]
  ]],
  ["Viola and cello concertos", "conc", "", [
    ["vac1", "Viola Concerto No. 1", "Op. 108", "1929"],
    ["vac2", "Viola Concerto No. 2", "Op. 340", "1954–55"],
    ["concete", "Concertino d'été (viola and chamber orchestra)", "Op. 311", "1951", "", "nature"],
    ["cc1", "Cello Concerto No. 1", "Op. 136", "1934"],
    ["cc2", "Cello Concerto No. 2", "Op. 255", "1945"],
    ["cisalpine", "Suite cisalpine (cello and orchestra)", "Op. 332", "1954"]
  ]],
  ["Other concertos", "conc", "", [
    ["percconc", "Concerto for percussion and small orchestra", "Op. 109", "1929–30"],
    ["flvnconc", "Concerto for flute, violin and orchestra", "Op. 197", "1938–39"],
    ["clconc", "Clarinet Concerto", "Op. 230", "1941"],
    ["anglaise", "Suite anglaise (harmonica or violin and orchestra)", "Op. 234", "1942"],
    ["marimba", "Concerto for marimba, vibraphone and orchestra", "Op. 278", "1947"],
    ["moliere", "L'apothéose de Molière (harpsichord, winds and strings)", "Op. 286", "1948"],
    ["harpconc", "Harp Concerto", "Op. 323", "1953"],
    ["conchiver", "Concertino d'hiver (trombone and string orchestra)", "Op. 327", "1953", "", "nature"],
    ["obconc", "Oboe Concerto", "Op. 365", "1957"],
    ["symconc", "Symphonie concertante (bassoon, horn, trumpet, double bass and orchestra)", "Op. 376", "1959"],
    ["hpsdconc", "Harpsichord Concerto", "Op. 407", "1964"]
  ]],
  ["String quartets", "cham", "", [
    ["sq1", "String Quartet No. 1", "Op. 5", "1912"],
    ["sq2", "String Quartet No. 2", "Op. 16", "1914–15"],
    ["sq3", "String Quartet No. 3 (with voice)", "Op. 32", "1916"],
    ["sq4", "String Quartet No. 4", "Op. 46", "1918"],
    ["sq5", "String Quartet No. 5", "Op. 64", "1920"],
    ["sq6", "String Quartet No. 6", "Op. 77", "1922"],
    ["sq7", "String Quartet No. 7", "Op. 87", "1925"],
    ["sq8", "String Quartet No. 8", "Op. 121", "1932"],
    ["sq9", "String Quartet No. 9", "Op. 140", "1935"],
    ["sq10", "String Quartet No. 10 (“Birthday Quartet”)", "Op. 218", "1940"],
    ["sq11", "String Quartet No. 11", "Op. 232", "1942"],
    ["sq12", "String Quartet No. 12", "Op. 252", "1945"],
    ["sq13", "String Quartet No. 13", "Op. 268", "1946"],
    ["sq14", "String Quartet No. 14", "Op. 291 No. 1", "1948–49"],
    ["sq15", "String Quartet No. 15 (playable with No. 14 as an octet)", "Op. 291 No. 2", "1948–49"],
    ["sq16", "String Quartet No. 16", "Op. 303", "1950"],
    ["sq17", "String Quartet No. 17", "Op. 307", "1950"],
    ["sq18", "String Quartet No. 18", "Op. 308", "1950"]
  ]],
  ["Sonatas and sonatinas", "cham", "", [
    ["vns1", "Violin Sonata No. 1", "Op. 3", "1911"],
    ["vns2", "Violin Sonata No. 2", "Op. 40", "1917"],
    ["vnhpsd", "Sonata for violin and harpsichord", "Op. 257", "1945"],
    ["vas1", "Viola Sonata No. 1", "Op. 240", "1944"],
    ["vas2", "Viola Sonata No. 2", "Op. 244", "1944"],
    ["vcs", "Cello Sonata", "Op. 377", "1959"],
    ["harpsonata", "Sonata for harp", "Op. 437", "1971", "inst"],
    ["fls", "Sonatina for flute and piano", "Op. 76", "1922"],
    ["cls", "Sonatina for clarinet and piano", "Op. 100", "1927"],
    ["obs", "Sonatina for oboe and piano", "Op. 337", "1954"],
    ["sonvnvn", "Sonatina for two violins", "Op. 221", "1940"],
    ["sonvnva", "Sonatina for violin and viola", "Op. 226", "1941"],
    ["sonvnvc", "Sonatina for violin and cello", "Op. 324", "1953"],
    ["sonvavc", "Sonatina for viola and cello", "Op. 378", "1959"],
    ["sonpast", "Sonatina pastorale for solo violin", "Op. 383", "1960", "inst"],
    ["son2vnpf", "Sonata for two violins and piano", "Op. 15", "1914"],
    ["sonflobcl", "Sonata for flute, oboe, clarinet and piano", "Op. 47", "1918"]
  ]],
  ["Duos and solo pieces", "cham", "", [
    ["printempsvn", "Le printemps (violin and piano)", "Op. 18", "1914", "", "nature"],
    ["jacaremirim", "Danses de Jacaremirim (violin and piano)", "Op. 256", "1945", "", "latin"],
    ["duovn", "Duo for two violins", "Op. 258", "1945"],
    ["farandoleurs", "Farandoleurs (violin and piano)", "Op. 262", "1946", "", "folk dance"],
    ["visages", "Quatre visages (viola and piano)", "Op. 238", "1943"],
    ["elegie", "Élégie (viola or cello and piano)", "Op. 251", "1945", "", "lament"],
    ["elegiepierre", "Élégie pour Pierre (viola, timpani and two percussionists)", "Op. 416", "1965", "", "lament"],
    ["segoviana", "Segoviana (guitar)", "Op. 366", "1957", "inst"],
    ["cde", "Caprice, Danse, Églogue (clarinet and piano)", "Op. 335", "1954"],
    ["duoconc", "Duo concertant (clarinet and piano)", "Op. 351", "1956"]
  ]],
  ["Trios", "cham", "", [
    ["pastoralewind", "Pastorale (oboe, clarinet and bassoon)", "Op. 147", "1935"],
    ["suite157", "Suite for violin, clarinet and piano", "Op. 157b", "1936"],
    ["sonatine3", "Sonatine à trois (string trio)", "Op. 221b", "1940"],
    ["strtrio", "String Trio", "Op. 274", "1947"],
    ["pftrio", "Piano Trio", "Op. 428", "1968"]
  ]],
  ["Quartets, quintets and larger ensembles", "cham", "", [
    ["pfq", "Piano Quartet", "Op. 417", "1966"],
    ["comtat", "Trois études sur des thèmes du Comtat Venaissin (string quartet)", "Op. 442", "1973", "", "folk"],
    ["cheminee", "La cheminée du roi René (wind quintet)", "Op. 205", "1939", "", "programme"],
    ["revesjacob", "Les rêves de Jacob (dance suite for oboe and string quartet)", "Op. 294", "1949", "", "programme"],
    ["divertissement", "Divertissement (wind quintet)", "Op. 299b", "1958"],
    ["qnt1", "Quintet No. 1 (piano and string quartet)", "Op. 312", "1950"],
    ["qnt2", "Quintet No. 2 (string quartet and double bass)", "Op. 316", "1952"],
    ["qnt3", "Quintet No. 3 (two violins, two violas and cello)", "Op. 325", "1953–54"],
    ["qnt4", "Quintet No. 4 (two violins, viola and two cellos)", "Op. 350", "1956"],
    ["windq", "Wind Quintet", "Op. 443", "1973"],
    ["sextet", "String Sextet", "Op. 368", "1958"],
    ["septet", "String Septet", "Op. 408", "1964"]
  ]],
  ["Piano works", "key", "", [
    ["saudades", "Saudades do Brasil", "Op. 67", "1920–21", "", "latin"],
    ["printemps1", "Printemps, Book I", "Op. 25", "1915–19", "", "nature"],
    ["printemps2", "Printemps, Book II", "Op. 66", "1919–20", "", "nature"],
    ["ps1", "Piano Sonata No. 1", "Op. 33", "1916"],
    ["ps2", "Piano Sonata No. 2", "Op. 293", "1949"],
    ["pfsonatina", "Piano Sonatina", "Op. 354", "1956"],
    ["suite8", "Suite for piano", "Op. 8", "1913"],
    ["cliquet", "Variations sur un thème de Cliquet", "Op. 23", "1915", "", "variations"],
    ["ragcaprices", "Trois rag-caprices", "Op. 78", "1922", "", "ragtime"],
    ["automne", "L'automne", "Op. 115", "1932", "", "nature"],
    ["romances", "Quatre romances sans paroles", "Op. 129", "1933"],
    ["muse", "La muse ménagère", "Op. 245", "1944"],
    ["candelabre", "Le candélabre à sept branches", "Op. 315", "1951"],
    ["couronne", "La couronne de Marguerite (valse)", "Op. 353", "1956", "", "waltz"],
    ["globetrotter", "Le globe-trotter", "Op. 358", "1956"]
  ]],
  ["Works for two and four pianos", "key", "", [
    ["scaramouche", "Scaramouche", "Op. 165b", "1937"],
    ["libertadora", "La libertadora", "Op. 236a", "1943"],
    ["balmart", "Le bal martiniquais", "Op. 249", "1944", "", "folk"],
    ["carnavalnola", "Carnaval à la Nouvelle-Orléans", "Op. 275", "1947"],
    ["paris", "Paris (four pianos)", "Op. 284", "1948", "", "programme"],
    ["sixdanses", "Six danses en trois mouvements", "Op. 433", "1969–70", "", "dance"]
  ]],
  ["Organ works", "key", "", [
    ["orgsonata", "Organ Sonata", "Op. 112", "1931"],
    ["preludes9", "Neuf préludes for organ","Op. 231b", "1942"],
    ["petitesuite", "Petite suite for organ", "Op. 348", "1955"]
  ]],
  ["Choral works", "chor", "", [
    ["louer", "Cantate pour louer le Seigneur", "Op. 103", "1928", "", "sacred"],
    ["morttyran", "La mort du tyran", "Op. 116", "1932"],
    ["pansyrinx", "Pan et la Syrinx (cantata)", "Op. 130", "1934"],
    ["paix", "Cantate de la paix", "Op. 166", "1937"],
    ["provence4", "Quatre chants populaires de Provence", "Op. 194", "1938", "", "folk"],
    ["kaddish", "Kaddish", "Op. 250", "1945", "", "sacred"],
    ["servicesacre", "Service sacré pour le samedi matin", "Op. 279", "1947", "", "sacred"],
    ["miracles", "Les miracles de la foi (cantata)", "Op. 314", "1951", "", "sacred"],
    ["pacem", "Pacem in terris (choral symphony)", "Op. 404", "1963", "", "sacred"],
    ["job", "Cantate de Job", "Op. 413", "1965", "", "sacred"],
    ["animaamin", "Ani maamin", "Op. 441", "1972", "", "sacred"]
  ]],
  ["Songs and works for voice", "song", "", [
    ["alissa", "Alissa (song cycle)", "Op. 9", "1913"],
    ["poemesjuifs", "Poèmes juifs", "Op. 34", "1916"],
    ["retour", "Le retour de l'enfant prodigue (cantata for five voices and ensemble)", "Op. 42", "1917"],
    ["machines", "Machines agricoles", "Op. 56", "1919"],
    ["catulle", "Quatre poèmes de Catulle (voice and violin)", "Op. 80", "1923"],
    ["chantshebr", "Six chants populaires hébraïques", "Op. 86", "1925", "", "folk"],
    ["elements", "Les quatre éléments (soprano and orchestra)", "Op. 189", "1938", "", "nature"],
    ["ronsard", "Quatre chansons de Ronsard", "Op. 223", "1940"]
  ]]
]);
