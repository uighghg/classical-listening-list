// George Gershwin: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_George_Gershwin
// The page gives no catalogue numbers, so every catalogue field is blank. Years are the page's own; for shows and films
// they are the production or release year. Where the page gives only a publication year (Impromptu in Two Keys, Two
// Waltzes in C) or no year at all, the year is left blank.
// One entry per work. Songs written for Gershwin's own shows and films are filed under the show or film, as arias are
// under their operas; songs he placed in other composers' shows, and his separate songs, have their own entries.
// The Three Preludes are listed one by one (the keys are added as certain; the page names only the set). The Song-Book
// (18 songs) and the Piano Transcriptions of Eight Songs stay single entries, because the page does not name their pieces.
// Folded or left out: the page's duplicate rows (the Strike Up the Band and Of Thee I Sing overtures, the two-piano French
// Ballet Class, the piano copy of Mischa, Yascha, Toscha, Sascha, the Swanee Rose / Dixie Rose song, the Shall We Dance
// film score) are entered once; 135th Street is Grofé's 1925 reorchestration of Blue Monday; The Shocking Miss Pilgrim
// (1947) and Kiss Me, Stupid (1964) are posthumous adaptations by others; the posthumous stage shows and the films that
// reuse existing songs are not new works; the unnamed songs for Piccadilly to Broadway, Blue Eyes and Selwyn's Snapshots
// of 1921, and the Dere Mabel song whose title the page cuts short, are left out.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "rhapsody") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("gershwin", [
  ["Piano and orchestra", "conc", "", [
    ["rhapsody", "Rhapsody in Blue", "", "1924"],
    ["concerto", "Piano Concerto in F", "", "1925"],
    ["secondrhapsody", "Second Rhapsody (“Rhapsody in Rivets”)", "", "1931"],
    ["igotrhythm", "Variations on “I Got Rhythm”", "", "1934", "", "variations"]
  ]],
  ["Orchestral works", "orch", "", [
    ["paris", "An American in Paris", "", "1928"],
    ["strikeupmarch", "March from Strike Up the Band", "", "1927"],
    ["dreamsequence", "Dream Sequence (“The Melting Pot”) for chorus and orchestra", "", "1931", "chor"],
    ["cuban", "Cuban Overture (originally “Rumba”)", "", "1932", "", "programme folk latin"],
    ["catfishrow", "Catfish Row (suite from Porgy and Bess)", "", "1936", "", "opera folk"]
  ]],
  ["Operas", "opera", "opera", [
    ["porgy", "Porgy and Bess", "", "1935"],
    ["bluemonday", "Blue Monday", "", "1922"]
  ]],
  ["Musicals", "opera", "", [
    ["lalalucille", "La-La-Lucille!", "", "1919"],
    ["midnightwhirl", "Morris Gest's Midnight Whirl", "", "1919"],
    ["scandals1920", "George White's Scandals of 1920", "", "1920"],
    ["dangerousmaid", "A Dangerous Maid", "", "1921"],
    ["broadwaywhirl", "The Broadway Whirl (with Harry Tierney)", "", "1921"],
    ["scandals1921", "George White's Scandals of 1921", "", "1921"],
    ["scandals1922", "George White's Scandals of 1922", "", "1922"],
    ["ournell", "Our Nell (with William Daly)", "", "1922"],
    ["rainbow", "The Rainbow", "", "1923"],
    ["scandals1923", "George White's Scandals of 1923", "", "1923"],
    ["sweetlittledevil", "Sweet Little Devil", "", "1924"],
    ["scandals1924", "George White's Scandals of 1924", "", "1924"],
    ["primrose", "Primrose", "", "1924"],
    ["ladybegood", "Lady, Be Good!", "", "1924"],
    ["tellmemore", "Tell Me More", "", "1925"],
    ["tiptoes", "Tip-Toes", "", "1925"],
    ["songoftheflame", "Song of the Flame (operetta, with Herbert Stothart)", "", "1925", "", "opera"],
    ["ohkay", "Oh, Kay!", "", "1926"],
    ["strikeup", "Strike Up the Band", "", "1927, rev. 1930"],
    ["funnyface", "Funny Face", "", "1927"],
    ["rosalie", "Rosalie (with Sigmund Romberg)", "", "1928"],
    ["treasuregirl", "Treasure Girl", "", "1928"],
    ["showgirl", "Show Girl", "", "1929"],
    ["girlcrazy", "Girl Crazy", "", "1930"],
    ["oftheeising", "Of Thee I Sing", "", "1931"],
    ["pardonmyenglish", "Pardon My English", "", "1933"],
    ["letemeatcake", "Let 'Em Eat Cake", "", "1933"]
  ]],
  ["Piano works", "key", "", [
    ["prelude1", "Prelude No. 1 in B♭ major (from Three Preludes)", "", "1926"],
    ["prelude2", "Prelude No. 2 in C♯ minor (from Three Preludes)", "", "1926"],
    ["prelude3", "Prelude No. 3 in E♭ minor (from Three Preludes)", "", "1926"],
    ["tango", "Tango", "", "1915", "", "tango"],
    ["rialto", "Rialto Ripples (with Will Donaldson)", "", "1917", "", "ragtime"],
    ["limehouse", "Limehouse Nights", "", ""],
    ["novelette", "Novelette in Fourths", "", "1919", "", "ragtime"],
    ["irishwaltz", "Three-Quarter Blues (“Irish Waltz”)", "", "1923", "", "waltz"],
    ["prelude1923", "Prelude (unnumbered)", "", "1923"],
    ["fascinating", "Fascinating Rhythm (piano version)", "", "1924"],
    ["romantic", "Romantic (“Melody No. 55”)", "", "1925"],
    ["melody17", "Melody No. 17", "", "1925–26"],
    ["swissmiss", "Swiss Miss (piano arrangement)", "", "1926"],
    ["machinery", "Machinery Gone Mad", "", "1927"],
    ["bluemondaysuite", "Blue Monday: piano suite", "", "1927", "", "opera"],
    ["merryandrew", "Merry Andrew (dance from Rosalie)", "", "1928", "", "dance"],
    ["threenote", "Three-Note Waltz (“Melody No. 36”)", "", "1931", "", "waltz"],
    ["eightsongs", "Piano Transcriptions of Eight Songs", "", "1932"],
    ["songbook", "George Gershwin's Song-Book", "", "1932"],
    ["lilypons", "For Lily Pons (“Melody No. 79”)", "", "1934"],
    ["impromptu", "Impromptu in Two Keys", "", ""],
    ["twowaltzes", "Two Waltzes in C", "", "", "", "waltz"],
    ["sleepless", "Sleepless Night", "", ""],
    ["suttonplace", "Sutton Place (“Melody No. 59”)", "", ""]
  ]],
  ["Overtures", "orch", "", [
    ["ovbluemonday", "Overture to Blue Monday", "", "1922", "", "opera"],
    ["ovprimrose", "Overture to Primrose", "", "1924"],
    ["ovladybegood", "Overture to Lady, Be Good!", "", "1924"],
    ["ovtiptoes", "Overture to Tip-Toes", "", "1925"],
    ["ovohkay", "Overture to Oh, Kay!", "", "1926"],
    ["ovstrikeup", "Overture to Strike Up the Band", "", "1927, rev. 1930"],
    ["ovfunnyface", "Overture to Funny Face", "", "1927"],
    ["ovgirlcrazy", "Overture to Girl Crazy", "", "1930"],
    ["ovoftheeising", "Overture to Of Thee I Sing", "", "1931"],
    ["ovpardon", "Overture to Pardon My English", "", "1933"],
    ["ovletemeatcake", "Overture to Let 'Em Eat Cake", "", "1933"]
  ]],
  ["Film musicals", "opera", "", [
    ["sunshinetrail", "The Sunshine Trail (title song)", "", "1923", "song"],
    ["delicious", "Delicious", "", "1931"],
    ["shallwedance", "Shall We Dance", "", "1937"],
    ["damsel", "A Damsel in Distress", "", "1937"],
    ["goldwynfollies", "The Goldwyn Follies (completed by Vernon Duke)", "", "1938"]
  ]],
  ["Orchestral film numbers", "orch", "", [
    ["swdoverture", "Overture (from Shall We Dance)", "", "1937"],
    ["walkingdog", "Walking the Dog (“Promenade”, from Shall We Dance)", "", "1937"],
    ["hoctor", "Hoctor's Ballet (from Shall We Dance)", "", "1937", "", "ballet"],
    ["redballoons", "Waltz of the Red Balloons (from Shall We Dance)", "", "1937", "", "waltz"],
    ["rehearsal", "Rehearsal Fragments (from Shall We Dance)", "", "1937"],
    ["rumbaseq", "Rumba Sequence (from Shall We Dance)", "", "1937", "", "latin"],
    ["beginnersluck", "(I've Got) Beginner's Luck (dance, from Shall We Dance)", "", "1937", "", "dance"],
    ["cantakeaway", "They Can't Take That Away from Me (foxtrot sequence, from Shall We Dance)", "", "1937", "", "dance"],
    ["slapthatbass", "Slap That Bass (from Shall We Dance)", "", "1937"],
    ["theyalllaughed", "They All Laughed (from Shall We Dance)", "", "1937"],
    ["danceofwaves", "Dance of the Waves (barcarole, from Shall We Dance)", "", "1937", "", "dance"],
    ["graceful", "Graceful and Elegant (pas de deux, from Shall We Dance)", "", "1937", "", "ballet"],
    ["frenchballet", "French Ballet Class for two pianos (galop, from Shall We Dance)", "", "1937", "key", "ballet polka"],
    ["swdfinale", "Finale and Coda (from Shall We Dance)", "", "1937", "", "ballet"],
    ["spanishseq", "Unknown Spanish Sequence (unused, from Shall We Dance)", "", "1937"]
  ]],
  ["Chamber music", "cham", "", [
    ["lullaby", "Lullaby for string quartet", "", "1919"],
    ["shortstory", "Short Story for violin and piano", "", "1925"]
  ]],
  ["Songs for other composers' shows", "song", "", [
    ["makingofagirl", "Making of a Girl (with Sigmund Romberg)", "", "1916"],
    ["runawaygirl", "My Runaway Girl", "", "1916"],
    ["youoojustyou", "You-oo Just You", "", "1918"],
    ["realamerican", "The Real American Folk Song (Is a Rag)", "", "1918", "", "ragtime"],
    ["magicintheair", "There's Magic in the Air", "", "1918"],
    ["sooyoung", "I Was So Young (You Were So Beautiful)", "", "1919"],
    ["morettothekiss", "There's More to the Kiss Than the X-X-X", "", "1919"],
    ["wonderfulsort", "Some Wonderful Sort of Someone", "", "1919"],
    ["somethingaboutlove", "Something About Love", "", "1919"],
    ["cometothemoon", "Come to the Moon", "", "1919"],
    ["swanee", "Swanee", "", "1919"],
    ["werepals", "We're Pals", "", "1920"],
    ["backhome", "Back Home", "", "1920"],
    ["oohowilove", "Oo, How I Love to Be Loved by You", "", "1920"],
    ["waitingforthesun", "Waiting for the Sun to Come Out", "", "1920"],
    ["lulu", "Lu Lu", "", "1920"],
    ["snowflakes", "Snow Flakes", "", "1920"],
    ["spanishlove", "Spanish Love", "", "1920"],
    ["logcabin", "My Log-Cabin Home", "", "1921"],
    ["nooneelse", "No One Else but That Girl of Mine", "", "1921"],
    ["doitagain", "Do It Again", "", "1922"],
    ["someone", "Someone", "", "1922"],
    ["tralala", "Tra-la-la", "", "1922"],
    ["yankeedoodleblues", "The Yankee Doodle Blues", "", "1922"],
    ["americanboy", "That American Boy of Mine", "", "1923"],
    ["wontsayiwill", "I Won't Say I Will, but I Won't Say I Won't", "", "1923"],
    ["halfpastseven", "At Half-Past Seven", "", "1923"],
    ["nashville", "Nashville Nightingale", "", "1923"],
    ["barbershop", "That Lost Barber Shop Chord", "", "1926"],
    ["toddlin", "Toddlin' Along", "", "1930"],
    ["kingofswing", "King of Swing", "", "1936"],
    ["bystrauss", "By Strauss", "", "1936", "", "waltz"]
  ]],
  ["Other songs", "song", "", [
    ["whenyouwantem", "When You Want 'Em, You Can't Get 'Em (When You've Got 'Em, You Don't Want 'Em)", "", "1916"],
    ["armiesdisband", "When the Armies Disband", "", "c. 1916"],
    ["beautifulbird", "Beautiful Bird", "", "1917"],
    ["gushgush", "Gush-Gush-Gushing", "", "1918"],
    ["goodlittletune", "Good Little Tune", "", "1918"],
    ["chancetodance", "When There's a Chance to Dance", "", "c. 1919"],
    ["olandofmine", "O Land of Mine, America", "", "1919"],
    ["yankee", "Yan-Kee", "", "1920"],
    ["phoebe", "Phoebe", "", "1921"],
    ["somethingpeculiar", "Something Peculiar", "", "1921"],
    ["dixierose", "Dixie Rose (“Swanee Rose”)", "", "1921"],
    ["geisha", "In the Heart of a Geisha", "", "1921"],
    ["tomale", "Tomale (I'm Hot for You)", "", "1921"],
    ["mollyontheshore", "Molly-on-the-Shore", "", "c. 1921"],
    ["mischa", "Mischa, Yascha, Toscha, Sascha", "", "c. 1921"],
    ["flapper", "The Flapper", "", "1922"],
    ["harlemriver", "Harlem River Chanty", "", "1925"],
    ["greatlittleworld", "It's a Great Little World!", "", "1925"],
    ["murderousmonty", "Murderous Monty (and Light-Fingered Jane)", "", "1925"],
    ["rathercharleston", "I'd Rather Charleston", "", "1926"],
    ["beautifulgypsy", "Beautiful Gypsy", "", "1928"],
    ["rosaliesong", "Rosalie (song, unused in the show)", "", "1928"],
    ["feelingsentimental", "Feeling Sentimental", "", "1929"],
    ["mandarin", "In the Mandarin's Orchid Garden", "", "1929"],
    ["askmeagain", "Ask Me Again", "", "c. 1930"],
    ["whatgetsme", "You've Got What Gets Me", "", "1932"],
    ["tillthen", "Till Then", "", "1933"],
    ["strikeupucla", "Strike Up the Band for UCLA", "", "1936"],
    ["hiho", "Hi-Ho!", "", "1937"],
    ["dawnofanewday", "Dawn of a New Day", "", "1938"]
  ]]
]);
