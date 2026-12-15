// Paul Hindemith: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Paul_Hindemith
// Catalogue numbers are Hindemith's opus numbers as the page prints them ("Op. 36/1" is written "Op. 36 No. 1");
// works the page gives without an opus number have none here. Years follow the page; for operas where the page gives
// only a premiere year, that year is used when it is also the year of composition, otherwise the year is left blank.
// String quartets keep the page's numbering 1–7 (the Op. 2 quartet counted as No. 1).
// One entry per work. Sing- und Spielmusiken, Op. 45, is listed as its five pieces (numbered in the page's order).
// Not on the page but added as certain: Der Lindberghflug (with Kurt Weill), the Thirteen Motets and Ludus minor.
// Folded or left out: the page's second "Hin und zurück, Op. 45a" (Vocal) is the opera entry; its "Kleine Klaviermusik"
// (Solo piano) is Op. 45 No. 4; the Tafelmusik, the cantata Mahnung an die Jugend and the recorder trio (Abendkonzert)
// sit under Plöner Musiktag, with only the Morgenmusik listed on its own; the orchestral version of six Marienleben
// songs sits under Das Marienleben. Individual songs, arrangements and juvenilia are not listed.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "mathis") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("hindemith", [
  ["Symphonies", "orch", "", [
    ["mathis", "Mathis der Maler Symphony", "", "1934"],
    ["symeflat", "Symphony in E♭", "", "1940"],
    ["serena", "Symphonia serena", "", "1946"],
    ["harmoniesym", "Die Harmonie der Welt, symphony", "", "1951"],
    ["bandsym", "Symphony in B♭ for concert band", "", "1951"],
    ["pittsburgh", "Pittsburgh Symphony", "", "1958"]
  ]],
  ["Orchestral works", "orch", "", [
    ["metamorphosis", "Symphonic Metamorphosis of Themes by Weber", "", "1943"],
    ["op4", "Lustige Sinfonietta", "Op. 4", "1916"],
    ["ragtime", "Ragtime (wohltemperiert)", "", "1921", "", "ragtime"],
    ["op38", "Concerto for Orchestra", "Op. 38", "1925"],
    ["op41", "Konzertmusik for wind orchestra", "Op. 41", "1926"],
    ["fivepieces", "Five Pieces for string orchestra", "", "1927"],
    ["op50", "Konzertmusik for string orchestra and brass", "Op. 50", "1930"],
    ["philharmonic", "Philharmonic Concerto (Variations for Orchestra)", "", "1932", "", "variations"],
    ["symdances", "Symphonic Dances", "", "1937", "", "dance"],
    ["nobilissimasuite", "Nobilissima Visione, suite from the ballet", "", "1938", "", "ballet"],
    ["amorpsyche", "Amor und Psyche (Cupid and Psyche), ballet overture", "", "1943", "", "ballet"],
    ["sinfoniettae", "Sinfonietta in E", "", "1949"],
    ["schweizerton", "Marsch über den alten “Schweizerton”", "", "1960", "", "folk"]
  ]],
  ["Concertos", "conc", "", [
    ["schwanendreher", "Der Schwanendreher", "", "1935"],
    ["op3", "Cello Concerto", "Op. 3", "1916"],
    ["op29", "Klaviermusik mit Orchester, for piano left hand and orchestra", "Op. 29", "1923"],
    ["op48", "Konzertmusik for viola and large chamber orchestra", "Op. 48", "1930"],
    ["op49", "Konzertmusik for piano, brass and harps", "Op. 49", "1930"],
    ["trautonium", "Concerto for trautonium and string orchestra", "", "1931"],
    ["trauermusik", "Trauermusik for viola and string orchestra", "", "1936", "", "lament"],
    ["vc", "Violin Concerto", "", "1939"],
    ["cc", "Cello Concerto", "", "1940"],
    ["pc", "Piano Concerto", "", "1945"],
    ["clarconc", "Clarinet Concerto", "", "1947"],
    ["hornconc", "Horn Concerto", "", "1949"],
    ["windconc", "Concerto for Flute, Oboe, Clarinet, Bassoon, Harp and Orchestra", "", "1949"],
    ["trpbsnconc", "Concerto for Trumpet, Bassoon and Strings", "", "1949"],
    ["organconc", "Organ Concerto", "", "1962"]
  ]],
  ["Kammermusiken", "conc", "", [
    ["km1", "Kammermusik No. 1 for 12 instruments", "Op. 24 No. 1", "1921", "cham"],
    ["km2", "Kammermusik No. 2 for piano and 12 instruments", "Op. 36 No. 1", "1925"],
    ["km3", "Kammermusik No. 3 for cello and 10 instruments", "Op. 36 No. 2", "1925"],
    ["km4", "Kammermusik No. 4 for violin and large chamber orchestra", "Op. 36 No. 3", "1925"],
    ["km5", "Kammermusik No. 5 for viola and large chamber orchestra", "Op. 36 No. 4", "1927"],
    ["km6", "Kammermusik No. 6 for viola d'amore and 13 instruments", "Op. 46 No. 1", "1927"],
    ["km7", "Kammermusik No. 7 for organ and 15 instruments", "Op. 46 No. 2", "1927"]
  ]],
  ["Operas", "opera", "opera", [
    ["morder", "Mörder, Hoffnung der Frauen (Murderer, the Hope of Women)", "", "1919"],
    ["nuschnuschi", "Das Nusch-Nuschi", "", "1920"],
    ["susanna", "Sancta Susanna", "", "1921"],
    ["tuttifantchen", "Tuttifäntchen, Christmas fairy tale with singing and dancing", "", ""],
    ["cardillac", "Cardillac", "", "1926, rev. 1952"],
    ["hinundzuruck", "Hin und zurück (There and Back)", "Op. 45a", "1927"],
    ["neuesvomtage", "Neues vom Tage (News of the Day)", "", "1929, rev. 1954"],
    ["lehrstuck", "Lehrstück (The Baden-Baden Lesson on Consent)", "", "1929"],
    ["wirbauen", "Wir bauen eine Stadt (Let's Build a Town), opera for children", "", "1930"],
    ["mathisopera", "Mathis der Maler (Mathis the Painter)", "", "1935"],
    ["harmonie", "Die Harmonie der Welt (The Harmony of the World)", "", "1957"],
    ["christmasdinner", "The Long Christmas Dinner", "", ""]
  ]],
  ["Ballets", "orch", "ballet", [
    ["op28", "Der Dämon (The Demon), dance pantomime", "Op. 28", "1922"],
    ["triadisches", "Triadisches Ballett (Triadic Ballet)", "", ""],
    ["nobilissima", "Nobilissima Visione (Saint Francis)", "", "1938"],
    ["temperaments", "The Four Temperaments, for piano and strings", "", "1940", "conc", "variations"],
    ["herodiade", "Hérodiade", "", "1944"]
  ]],
  ["String quartets", "cham", "", [
    ["sq1", "String Quartet No. 1 in C", "Op. 2", "1915"],
    ["sq2", "String Quartet No. 2 in F minor", "Op. 10", "1918"],
    ["sq3", "String Quartet No. 3 in C", "Op. 16", "1920"],
    ["sq4", "String Quartet No. 4", "Op. 22", "1921"],
    ["sq5", "String Quartet No. 5", "Op. 32", "1923"],
    ["sq6", "String Quartet No. 6 in E♭", "", "1943"],
    ["sq7", "String Quartet No. 7 in E♭", "", "1945"]
  ]],
  ["Chamber music", "cham", "", [
    ["kammermusik", "Kleine Kammermusik", "Op. 24 No. 2", "1922"],
    ["op30", "Clarinet Quintet", "Op. 30", "1923, rev. 1954"],
    ["op31n3", "Canonic Sonatina for two flutes", "Op. 31 No. 3", "1923", "", "fugue"],
    ["minimax", "Minimax – Repertorium für Militärmusik, for string quartet", "", "1923"],
    ["op34", "String Trio No. 1", "Op. 34", "1924"],
    ["hollander", "Overture to “Der fliegende Holländer”, parody for string quartet", "", "c. 1925", "", "opera"],
    ["threepieces5", "Three Pieces for clarinet, trumpet, violin, double bass and piano", "", "1925"],
    ["eightpieces", "Eight Pieces for two violins, viola, cello and double bass", "", "1927"],
    ["op47", "Trio for viola, heckelphone (or tenor saxophone) and piano", "Op. 47", "1928"],
    ["jager", "Ein Jäger aus Kurpfalz (A Hunter from the Palatinate)", "Op. 45 No. 3", "1928–29", "", "folk"],
    ["elektro", "Des kleinen Elektromusikers Lieblinge, seven pieces for three trautoniums", "", "1930"],
    ["guitarrondo", "Rondo (Triosatz) for three guitars", "", ""],
    ["plon", "Plöner Musiktag (A Day of Music in Plön)", "", "1932"],
    ["morgenmusik", "Morgenmusik (Morning Music) for brass, from Plöner Musiktag", "", "1932"],
    ["trio2", "String Trio No. 2", "", "1933"],
    ["saxkonzertstuck", "Konzertstück for two alto saxophones", "", "1933"],
    ["duet", "Duet (Scherzo) for viola and cello", "", "1934"],
    ["clarquartet", "Quartet for clarinet, violin, cello and piano", "", "1938"],
    ["bsncello", "Four Pieces for bassoon and cello", "", "1941"],
    ["ludusminor", "Ludus minor for clarinet and cello", "", ""],
    ["septet", "Septet for wind instruments", "", "1948"],
    ["fourhorns", "Sonata for Four Horns", "", "1952"],
    ["octet", "Octet for clarinet, bassoon, horn, violin, two violas, cello and double bass", "", "1958"]
  ]],
  ["Violin sonatas", "cham", "", [
    ["vs1", "Violin Sonata No. 1 in E♭", "Op. 11 No. 1", "1918"],
    ["vs2", "Violin Sonata No. 2 in D", "Op. 11 No. 2", "1918"],
    ["vs3", "Violin Sonata No. 3 in E", "", "1935"],
    ["vs4", "Violin Sonata No. 4 in C", "", "1939"]
  ]],
  ["Viola sonatas", "cham", "", [
    ["vas1", "Viola Sonata No. 1 in F", "Op. 11 No. 4", "1919"],
    ["vas2", "Viola Sonata No. 2", "Op. 25 No. 4", "1922"],
    ["vas3", "Viola Sonata No. 3 in F", "", "1939"],
    ["op25n2", "Kleine Sonate for viola d'amore and piano", "Op. 25 No. 2", "1922"]
  ]],
  ["Cello and double bass works", "cham", "", [
    ["op8", "Three Pieces for cello and piano", "Op. 8", "1917"],
    ["cs1", "Cello Sonata No. 1", "Op. 11 No. 3", "1919"],
    ["easypieces", "Three Easy Pieces for cello and piano", "", "1938"],
    ["frog", "Variations on “A Frog He Went A-Courting” for cello and piano", "", "1941", "", "variations folk"],
    ["kleinecello", "Kleine Sonate for cello and piano", "", "1942"],
    ["cs2", "Cello Sonata No. 2", "", "1948"],
    ["bassonata", "Sonata for Double Bass and Piano", "", "1949"]
  ]],
  ["Wind sonatas", "cham", "", [
    ["flutesonata", "Sonata for Flute and Piano", "", "1936"],
    ["oboesonata", "Sonata for Oboe and Piano", "", "1938"],
    ["bsnsonata", "Sonata for Bassoon and Piano", "", "1938"],
    ["clarsonata", "Sonata for Clarinet and Piano", "", "1939"],
    ["hornsonata", "Sonata for Horn and Piano", "", "1939"],
    ["trpsonata", "Sonata for Trumpet and Piano", "", "1939"],
    ["ehsonata", "Sonata for English Horn and Piano", "", "1941"],
    ["tbnsonata", "Sonata for Trombone and Piano", "", "1941"],
    ["althorn", "Alto Horn Sonata (also for horn or alto saxophone)", "", "1943"],
    ["tubasonata", "Sonata for Tuba and Piano", "", "1955"]
  ]],
  ["Unaccompanied works", "inst", "", [
    ["svs1", "Sonata for Solo Violin No. 1", "Op. 11 No. 6", "1917"],
    ["svs2", "Sonata for Solo Violin No. 2", "Op. 31 No. 1", "1924"],
    ["svs3", "Sonata for Solo Violin No. 3", "Op. 31 No. 2", "1924"],
    ["svas1", "Sonata for Solo Viola No. 1", "Op. 11 No. 5", "1919"],
    ["svas2", "Sonata for Solo Viola No. 2", "Op. 25 No. 1", "1922"],
    ["svas3", "Sonata for Solo Viola No. 3", "Op. 31 No. 4", "1923"],
    ["svas4", "Sonata for Solo Viola No. 4", "", "1937"],
    ["scs", "Sonata for Solo Cello", "Op. 25 No. 3", "1923"],
    ["flutepieces", "Eight Pieces for solo flute", "", "1927"],
    ["basspieces", "Pieces for unaccompanied double bass", "", "1929"],
    ["harpsonata", "Sonata for Harp", "", "1939"]
  ]],
  ["Piano works", "key", "", [
    ["ludus", "Ludus Tonalis", "", "1942"],
    ["op6", "Eight Waltzes for piano four hands", "Op. 6", "1916", "", "waltz"],
    ["op15", "In einer Nacht… (In One Night)", "Op. 15", "1917–19"],
    ["op17", "Piano Sonata", "Op. 17", "1920"],
    ["op19", "Tanzstücke (Dance Pieces)", "Op. 19", "1920", "", "dance"],
    ["op26", "Suite “1922”", "Op. 26", "1922", "", "dance"],
    ["op37n1", "Übung in drei Stücken (Exercise in Three Pieces)", "Op. 37 No. 1", "1924–25"],
    ["op37n2", "Reihe kleiner Stücke (Series of Little Pieces)", "Op. 37 No. 2", "1926"],
    ["op45n4", "Kleine Klaviermusik (Little Piano Music)", "Op. 45 No. 4", "1929"],
    ["wirbauenpiano", "Wir bauen eine Stadt, for piano", "", "1931"],
    ["ps1", "Piano Sonata No. 1", "", "1936"],
    ["ps2", "Piano Sonata No. 2", "", "1936"],
    ["ps3", "Piano Sonata No. 3", "", "1936"],
    ["pianovars", "Variations for piano", "", "1936", "", "variations"],
    ["fourhands", "Sonata for piano four hands", "", "1938"],
    ["twopianos", "Sonata for two pianos", "", "1942"]
  ]],
  ["Organ works", "key", "", [
    ["organpieces", "Two Pieces for organ", "", "1918"],
    ["os1", "Organ Sonata No. 1", "", "1937"],
    ["os2", "Organ Sonata No. 2", "", "1937"],
    ["os3", "Organ Sonata No. 3 (on ancient folk songs)", "", "1940", "", "folk"]
  ]],
  ["Choral works", "chor", "", [
    ["lilacs", "When Lilacs Last in the Dooryard Bloom'd, requiem", "", "1946", "", "lament"],
    ["mass", "Mass for mixed chorus", "", "1963", "", "sacred"],
    ["fraumusica", "Frau Musica, cantata", "Op. 45 No. 1", "1928–29"],
    ["op45n2", "Eight Canons", "Op. 45 No. 2", "1928–29", "", "fugue"],
    ["martinslied", "Martinslied", "Op. 45 No. 5", "1928–29"],
    ["lindbergh", "Der Lindberghflug (with Kurt Weill)", "", "1929"],
    ["unaufhorliche", "Das Unaufhörliche (The Perpetual), oratorio", "", "1931"],
    ["chansons", "Six Chansons for mixed chorus (Rilke)", "", "1939"],
    ["apparebit", "Apparebit repentina dies, cantata for chorus and brass", "", "1947", "", "sacred"],
    ["iteangeli", "Ite, angeli veloces, cantata", "", "1955"],
    ["madrigals", "Twelve Five-Part Madrigals", "", "1958"]
  ]],
  ["Songs", "song", "", [
    ["op5", "Lustige Lieder in Aargauer Mundart (Merry Songs in Aargau Dialect)", "Op. 5", "1914–16"],
    ["op9", "Three Songs for soprano and large orchestra", "Op. 9", "1917"],
    ["op13", "Melancholie, four songs for mezzo-soprano and string quartet", "Op. 13", "1919"],
    ["op14", "Three Hymns by Walt Whitman, for baritone and piano", "Op. 14", "1919"],
    ["op18", "Eight Songs for soprano and piano", "Op. 18", "1920"],
    ["op23a", "Des Todes Tod (Death's Death), three songs for voice, two violas and two cellos", "Op. 23a", "1922"],
    ["op23b", "Die junge Magd (The Young Maid), six Trakl songs for voice, flute, clarinet and string quartet", "Op. 23b", "1922"],
    ["marienleben", "Das Marienleben (The Life of Mary), song cycle (Rilke)", "Op. 27", "1923, rev. 1948", "", "sacred"],
    ["op35", "Die Serenaden, for soprano, oboe, viola and cello", "Op. 35", "1924"],
    ["englishsongs", "Nine English Songs", "", "1942–43"],
    ["motets", "Thirteen Motets for voice and piano", "", "", "", "sacred"],
    ["angelus", "Angelus Domini apparuit, motet for soprano or tenor and piano", "", "1958", "", "sacred"]
  ]],
  ["Film music", "orch", "", [
    ["vormittagsspuk", "Vormittagsspuk (Ghosts Before Breakfast), film score (lost)", "", "1928"]
  ]]
]);
