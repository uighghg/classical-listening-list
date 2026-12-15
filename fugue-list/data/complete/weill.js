// Kurt Weill: works list. Source: https://en.wikipedia.org/wiki/Kurt_Weill (List of compositions) and https://en.wikipedia.org/wiki/List_of_works_for_the_stage_by_Kurt_Weill
// (https://en.wikipedia.org/wiki/List_of_compositions_by_Kurt_Weill does not exist.)
// The stage list gives premiere dates only, so a stage work's year is its premiere year; where the list says the work was
// lost, unfinished or performed only long after Weill's death, the year is the composition year it gives. Concert works
// take the years of the main article's list. Opus numbers are given only where the source gives them.
// One entry per work. The source's cantata "Der Tod im Wald" (1927, bass and band) is the ballad Vom Tod im Wald, Op. 23,
// entered once under Songs. Der Kuhhandel and A Kingdom for a Cow, and Der Weg der Verheißung and The Eternal Road, are one
// work each in two versions. The best-known songs from the stage works (those the article names) have their own entries;
// Surabaya-Johnny from Happy End is added as certain.
// Left out: the film versions of Die Dreigroschenoper (1931, 1963) and One Touch of Venus (1948), which adapt stage works
// already listed. The source names no other incidental music, radio music or juvenilia, so none is listed.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "dreigroschen") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("weill", [
  ["Operas", "opera", "opera", [
    ["protagonist", "Der Protagonist", "", "1926"],
    ["royalpalace", "Royal Palace", "Op. 17", "1927"],
    ["zar", "Der Zar lässt sich photographieren (“The Tsar Has His Photograph Taken”), opera buffa", "", "1928"],
    ["mahagonny", "Aufstieg und Fall der Stadt Mahagonny (“Rise and Fall of the City of Mahagonny”)", "", "1930"],
    ["jasager", "Der Jasager (“The Yes-Sayer”), school opera", "", "1930"],
    ["burgschaft", "Die Bürgschaft (“The Pledge”)", "", "1932"],
    ["streetscene", "Street Scene, American opera", "", "1947"],
    ["downvalley", "Down in the Valley, folk opera", "", "1948", "", "folk"],
    ["zriny", "Zriny (lost)", "", "1916"],
    ["ninon", "Ninon von Lenclos (lost)", "", "1920"]
  ]],
  ["Plays with music", "opera", "", [
    ["songspiel", "Mahagonny-Songspiel", "", "1927"],
    ["dreigroschen", "Die Dreigroschenoper (“The Threepenny Opera”)", "", "1928"],
    ["happyend", "Happy End, comedy with music", "", "1929"],
    ["silbersee", "Der Silbersee (“The Silver Lake”)", "", "1933"],
    ["mariegalante", "Marie Galante", "", "1934"],
    ["wegverheissung", "Der Weg der Verheißung (revised as “The Eternal Road”), biblical drama", "", "1934–35, rev. 1937", "", "sacred"]
  ]],
  ["Musicals", "opera", "", [
    ["johnnyjohnson", "Johnny Johnson", "", "1936"],
    ["knickerbocker", "Knickerbocker Holiday", "", "1938"],
    ["ladydark", "Lady in the Dark", "", "1941"],
    ["venus", "One Touch of Venus", "", "1943"],
    ["lovelife", "Love Life, vaudeville", "", "1948"],
    ["loststars", "Lost in the Stars, musical tragedy", "", "1949"]
  ]],
  ["Operettas", "opera", "opera", [
    ["kuhhandel", "Der Kuhhandel (revised as “A Kingdom for a Cow”)", "", "1934, rev. 1935"],
    ["firebrand", "The Firebrand of Florence", "", "1944"]
  ]],
  ["Ballets", "orch", "ballet", [
    ["zaubernacht", "Zaubernacht (“Magic Night”), ballet with song", "", "1922"],
    ["todsunden", "Die sieben Todsünden (“The Seven Deadly Sins”), ballet chanté", "", "1933", "opera"]
  ]],
  ["Symphonies", "orch", "", [
    ["sym1", "Symphony No. 1 (in one movement)", "", "1921"],
    ["sym2", "Symphony No. 2", "", "1934"]
  ]],
  ["Concertos", "conc", "", [
    ["violinconc", "Concerto for Violin and Wind Orchestra", "Op. 12", "1925"]
  ]],
  ["Orchestral works", "orch", "", [
    ["suite1919", "Suite for Orchestra", "", "1919"],
    ["liebeundtod", "Die Weise von Liebe und Tod, symphonic poem after Rilke (lost)", "", "1919", "", "programme"],
    ["divertimento", "Divertimento for orchestra (unfinished; reconstructed by David Drew)", "Op. 5", "1922"],
    ["sinfoniasacra", "Sinfonia sacra: Fantasia, Passacaglia und Hymnus (unfinished)", "Op. 6", "1922"],
    ["quodlibet", "Quodlibet, suite from the pantomime Zaubernacht", "Op. 9", "1923", "", "ballet"],
    ["bastille", "Bastille Musik, suite for wind orchestra from the stage music to Strindberg's Gustav III (arr. David Drew)", "", "1927"],
    ["kleinedreigroschen", "Kleine Dreigroschenmusik, suite for wind orchestra from Die Dreigroschenoper", "", "1929", "", "opera"],
    ["panameenne", "Suite panaméenne, for chamber orchestra (from Marie Galante)", "", "1934"],
    ["hatikvah", "Hatikvah (arrangement of the Israeli national anthem)", "", "1947"]
  ]],
  ["Cantatas and choral works", "chor", "", [
    ["sulamith", "Sulamith, choral fantasy for soprano, female chorus and orchestra (lost)", "", "1920"],
    ["recordare", "Recordare, for chorus and children's chorus (Lamentations of Jeremiah)", "Op. 11", "1923", "", "sacred lament"],
    ["berlinerrequiem", "Das Berliner Requiem (“The Berlin Requiem”)", "", "1928", "", "lament"],
    ["lindberghflug", "Der Lindberghflug (“The Lindbergh Flight”)", "", "1929"],
    ["magnacarta", "The Ballad of Magna Carta", "", "1940"],
    ["mineeyes", "Mine Eyes Have Seen the Glory, patriotic settings for narrator, male chorus and orchestra", "", "1942"],
    ["kiddush", "Kiddush", "", "1946", "", "sacred"]
  ]],
  ["Chamber music", "cham", "", [
    ["sqbminor", "String Quartet in B minor", "", "1918"],
    ["cellosonata", "Cello Sonata", "", "1919–21"],
    ["sqop8", "String Quartet", "Op. 8", "1923"]
  ]],
  ["Piano music", "key", "", [
    ["intermezzo", "Intermezzo", "", "1917"],
    ["albumblatt", "Albumblatt für Erika (from the pastorale of Der Weg der Verheißung)", "", "1937"]
  ]],
  ["Songs and song cycles", "song", "", [
    ["stillestadt", "Die stille Stadt", "", "1919"],
    ["frauentanz", "Frauentanz, song cycle for soprano, flute, viola, clarinet, horn and bassoon", "Op. 10", "1923"],
    ["stundenbuch", "Stundenbuch, songs for baritone and orchestra (Rilke)", "", "1923"],
    ["klopslied", "Klopslied, for high voice, two piccolos and bassoon", "", "1925"],
    ["neuerorpheus", "Der neue Orpheus, cantata for soprano, solo violin and orchestra", "Op. 16", "1927"],
    ["vomtodimwald", "Vom Tod im Wald (“Death in the Forest”), ballad for bass and ten wind instruments", "Op. 23", "1927"],
    ["berlinimlicht", "Berlin im Licht-Song", "", "1928"],
    ["petroleumsong", "Petroleum-Song (from the play Die Muschel von Margate)", "", "1928"],
    ["potsdam", "Zu Potsdam unter den Eichen", "", "1928"],
    ["brauneninseln", "Das Lied von den braunen Inseln", "", "1928"],
    ["weissenkase", "Lied vom weißen Käse", "", ""],
    ["abschiedsbrief", "Der Abschiedsbrief", "", "1933"],
    ["fantomas", "La complainte de Fantômas", "", "1933"],
    ["esregnet", "Es regnet", "", "1933"],
    ["jenetaimepas", "Je ne t'aime pas", "", "1934"],
    ["fillesbordeaux", "Les filles de Bordeaux (from Marie Galante)", "", "1934"],
    ["navire", "J'attends un navire (from Marie Galante)", "", "1934"],
    ["youkali", "Youkali, tango habanera", "", "1934", "", "tango spanish"],
    ["complainteseine", "Complainte de la Seine", "", "1934", "", "nature"],
    ["stoppingwoods", "Stopping by Woods on a Snowy Evening (unfinished)", "", "1939", "", "nature"],
    ["nannaslied", "Nanna's Lied", "", "1939"],
    ["whitman", "Four Walt Whitman Songs, for voice and piano or orchestra", "", "1942–47"],
    ["buddy", "Buddy on the Nightshift", "", "1942"],
    ["schickelgruber", "Schickelgruber", "", "1942"],
    ["soldatenweib", "Und was bekam des Soldaten Weib?", "", "1942"],
    ["wielange", "Wie lange noch?", "", "1944"]
  ]],
  ["Songs from the stage works", "song", "", [
    ["alabama", "Alabama Song (from Mahagonny)", "", "1927", "", "opera"],
    ["mackie", "Die Moritat von Mackie Messer (“Mack the Knife”), from Die Dreigroschenoper", "", "1928", "", "opera"],
    ["piratejenny", "Seeräuber-Jenny (“Pirate Jenny”), from Die Dreigroschenoper", "", "1928", "", "opera"],
    ["wovonlebt", "Zweites Dreigroschenfinale (“What Keeps Mankind Alive?”), from Die Dreigroschenoper", "", "1928", "", "opera"],
    ["surabaya", "Surabaya-Johnny, from Happy End", "", "1929"],
    ["septembersong", "September Song, from Knickerbocker Holiday", "", "1938"],
    ["myship", "My Ship, from Lady in the Dark", "", "1941"],
    ["sagajenny", "The Saga of Jenny, from Lady in the Dark", "", "1941"],
    ["tschaikowsky", "Tschaikowsky (and Other Russians), from Lady in the Dark", "", "1941"],
    ["speaklow", "Speak Low, from One Touch of Venus", "", "1943"]
  ]],
  ["Pageants", "opera", "", [
    ["railroads", "Railroads on Parade, pageant for the New York World's Fair", "", "1939"],
    ["funtobefree", "Fun to Be Free, pageant (with other composers)", "", "1941"],
    ["neverdie", "We Will Never Die, memorial pageant", "", "1943", "", "lament"],
    ["flagisborn", "A Flag Is Born", "", "1946"]
  ]],
  ["Film music", "orch", "", [
    ["youandme", "You and Me (film score)", "", "1938"],
    ["wheredowego", "Where Do We Go from Here? (film musical)", "", "1945", "opera"]
  ]],
  ["Lost and unfinished stage works", "opera", "", [
    ["naund", "Na und? (lost)", "", "1926–27"],
    ["davycrockett", "Davy Crockett, musical play (unfinished)", "", "1938"],
    ["ulysses", "Ulysses Africanus, musical play (unfinished)", "", "1939"],
    ["huckfinn", "Huckleberry Finn, musical (unfinished)", "", "1950"]
  ]]
]);
