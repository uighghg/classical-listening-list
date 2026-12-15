// György Ligeti: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Gy%C3%B6rgy_Ligeti
// The page gives no catalogue numbers, so every catalogue field is blank. Years are the page's own; "revised" is written "rev.".
// One entry per piece for the eighteen Études pour piano and the eleven pieces of Musica ricercata (each also filed as the
// curated set), for the Two Capriccios, the Two Canons, the Three Pieces for Two Pianos and the Two Studies for Organ.
// The page names only some of the études and none of the Musica ricercata pieces; their titles and order follow the published
// scores. An étude's own year is the page's where it gives one; otherwise it is the year range the page gives for its book.
// The Chamber Concerto (for 13 players, no soloist) is filed with the concertos but counted as orchestral, like the chamber
// symphonies elsewhere in the catalogue; tape and electronic works count as chamber music, as elsewhere in the catalogue.
// Folded or left out: the adaptations for player piano (Études Nos. 7, 9, 10, 11 and 13, and Continuum) and for barrel organ
// (the Capriccios, Invention, Continuum, Hungarian Rock), which are versions of works already listed; Étude No. 14A,
// Coloana fără sfârşit (the original player-piano version of Étude No. 14), filed with No. 14; and the arrangement of
// Hungarian Rock for saxophones.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "atmospheres") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("ligeti", [
  ["Orchestral works", "orch", "", [
    ["atmospheres", "Atmosphères", "", "1961"],
    ["lontano", "Lontano", "", "1967"],
    ["apparitions", "Apparitions", "", "1958–59"],
    ["melodien", "Melodien", "", "1971"],
    ["sfpolyphony", "San Francisco Polyphony", "", "1973–74"],
    ["ramifications", "Ramifications for string orchestra or 12 solo strings", "", "1968–69"],
    ["fragment", "Fragment for chamber orchestra", "", "1961"],
    ["romanesc", "Concert românesc (Romanian Concerto)", "", "1951", "", "folk"]
  ]],
  ["Concertos", "conc", "", [
    ["vc", "Violin Concerto", "", "1992"],
    ["pianoconc", "Piano Concerto", "", "1985–88"],
    ["cellocon", "Cello Concerto", "", "1966"],
    ["chamberconc", "Chamber Concerto for 13 instrumentalists", "", "1969–70", "orch"],
    ["doubleconc", "Double Concerto for flute, oboe and orchestra", "", "1972"],
    ["hamburg", "Hamburg Concerto for horn and chamber orchestra", "", "1998–99, rev. 2003"]
  ]],
  ["Operas", "opera", "opera", [
    ["macabre", "Le Grand Macabre", "", "1978"]
  ]],
  ["Études for piano", "key", "virtuoso", [
    ["etudes", "Études for piano", "", "1985–2001"],
    ["et1", "Étude No. 1: Désordre", "", "1985"],
    ["et2", "Étude No. 2: Cordes à vide", "", "1985"],
    ["et3", "Étude No. 3: Touches bloquées", "", "1985"],
    ["et4", "Étude No. 4: Fanfares", "", "1985"],
    ["et5", "Étude No. 5: Arc-en-ciel", "", "1985"],
    ["et6", "Étude No. 6: Automne à Varsovie", "", "1985"],
    ["et7", "Étude No. 7: Galamb borong", "", "1988"],
    ["et8", "Étude No. 8: Fém", "", "1988–94"],
    ["et9", "Étude No. 9: Vertige", "", "1990"],
    ["et10", "Étude No. 10: Der Zauberlehrling", "", "1994"],
    ["et11", "Étude No. 11: En suspens", "", "1994"],
    ["et12", "Étude No. 12: Entrelacs", "", "1988–94"],
    ["et13", "Étude No. 13: L'escalier du diable", "", "1993"],
    ["et14", "Étude No. 14: Coloana infinită", "", "1988–94"],
    ["et15", "Étude No. 15: White on White", "", "1995–2001"],
    ["et16", "Étude No. 16: Pour Irina", "", "1995–2001"],
    ["et17", "Étude No. 17: À bout de souffle", "", "1995–2001"],
    ["et18", "Étude No. 18: Canon", "", "1995–2001", "", "fugue"]
  ]],
  ["Musica ricercata", "key", "", [
    ["ricercata", "Musica ricercata", "", "1953"],
    ["mr1", "Musica ricercata No. 1: Sostenuto – Misurato – Prestissimo", "", "1951–53"],
    ["mr2", "Musica ricercata No. 2: Mesto, rigido e cerimoniale", "", "1951–53", "", "screen"],
    ["mr3", "Musica ricercata No. 3: Allegro con spirito", "", "1951–53"],
    ["mr4", "Musica ricercata No. 4: Tempo di valse (poco vivace – “à l'orgue de Barbarie”)", "", "1951–53", "", "waltz"],
    ["mr5", "Musica ricercata No. 5: Rubato. Lamentoso", "", "1951–53"],
    ["mr6", "Musica ricercata No. 6: Allegro molto capriccioso", "", "1951–53"],
    ["mr7", "Musica ricercata No. 7: Cantabile, molto legato", "", "1951–53"],
    ["mr8", "Musica ricercata No. 8: Vivace. Energico", "", "1951–53"],
    ["mr9", "Musica ricercata No. 9: Adagio. Mesto – Allegro maestoso (Béla Bartók in memoriam)", "", "1951–53", "", "lament"],
    ["mr10", "Musica ricercata No. 10: Vivace. Capriccioso", "", "1951–53"],
    ["mr11", "Musica ricercata No. 11: Andante misurato e tranquillo (Omaggio a Girolamo Frescobaldi)", "", "1951–53", "", "fugue"]
  ]],
  ["Piano works", "key", "", [
    ["earlypieces", "Four Early Piano Pieces (Basso ostinato)", "", "1941"],
    ["capriccio1", "Capriccio No. 1", "", "1947", "", "virtuoso"],
    ["capriccio2", "Capriccio No. 2", "", "1947", "", "virtuoso"],
    ["invention", "Invention", "", "1948"],
    ["chromatische", "Chromatische Phantasie", "", "1956"],
    ["bagatelles3", "Trois Bagatelles", "", "1961"],
    ["arrachecoeur", "L'arrache-coeur", "", "1994"]
  ]],
  ["Works for piano duet and two pianos", "key", "", [
    ["indulo", "Induló (March)", "", "1942"],
    ["polifon", "Polifón etüd (Polyphonic Étude)", "", "1943", "", "virtuoso"],
    ["allegro4h", "Allegro", "", "1943"],
    ["weddingdances3", "Három lakodalmi tánc (Three Wedding Dances)", "", "1950", "", "folk hungarian"],
    ["sonatina4h", "Sonatina", "", "1950"],
    ["twopianos1", "Three Pieces for Two Pianos No. 1: Monument", "", "1976"],
    ["twopianos2", "Three Pieces for Two Pianos No. 2: Selbstportrait mit Reich und Riley (und Chopin ist auch dabei)", "", "1976", "", "minimal"],
    ["twopianos3", "Three Pieces for Two Pianos No. 3: In zart fließender Bewegung", "", "1976"]
  ]],
  ["Harpsichord works", "key", "", [
    ["continuum", "Continuum", "", "1968"],
    ["passacaglia", "Passacaglia ungherese", "", "1978", "", "variations"],
    ["hungarianrock", "Hungarian Rock (Chaconne)", "", "1978", "", "variations"]
  ]],
  ["Organ works", "key", "", [
    ["volumina", "Volumina", "", "1961–62, rev. 1966"],
    ["harmonies", "Study for Organ No. 1: Harmonies", "", "1967", "", "virtuoso"],
    ["coulee", "Study for Organ No. 2: Coulée", "", "1969", "", "virtuoso"],
    ["ricercare", "Ricercare – Omaggio a Girolamo Frescobaldi", "", "1953", "", "fugue"]
  ]],
  ["String quartets", "cham", "", [
    ["quartet1", "String Quartet No. 1 (“Métamorphoses nocturnes”)", "", "1954"],
    ["quartet2", "String Quartet No. 2", "", "1968"],
    ["andalleg", "Andante and Allegretto for string quartet", "", "1950"]
  ]],
  ["Chamber works", "cham", "", [
    ["trio", "Trio for Violin, Horn and Piano", "", "1982"],
    ["tenpieces", "Ten Pieces for Wind Quintet", "", "1968"],
    ["bagatelles6", "Six Bagatelles for Wind Quintet", "", "1953"],
    ["duo", "Duo for violin and piano", "", "1946"],
    ["balada", "Baladă și joc (Ballad and Dance) for two violins", "", "1950", "", "folk"],
    ["rosenberg", "Hommage à Hilding Rosenberg for violin and cello", "", "1982"]
  ]],
  ["Solo instrumental works", "inst", "", [
    ["violasonata", "Sonata for Solo Viola", "", "1991–94"],
    ["cellosonata", "Sonata for Solo Cello", "", "1948–53"],
    ["turtle", "The Big Turtle Fanfare from the South China Sea, for trumpet", "", "1985"]
  ]],
  ["Choral works", "chor", "", [
    ["requiem", "Requiem", "", "1965"],
    ["lux", "Lux aeterna", "", "1966"],
    ["clocks", "Clocks and Clouds, for 12 female voices and orchestra", "", "1973"],
    ["nonsense", "Nonsense Madrigals", "", "1988–93"],
    ["holderlin", "Three Fantasies after Friedrich Hölderlin", "", "1982"],
    ["magyaretudok", "Magyar Etüdök (Hungarian Études)", "", "1983", "", "virtuoso"],
    ["idegen", "Idegen földön (Far from Home)", "", "1945–46", "", "folk"],
    ["betlehem", "Betlehemi királyok (Kings of Bethlehem)", "", "1946", "", "sacred"],
    ["husvet", "Húsvét (Easter)", "", "1946"],
    ["magos", "Magos kősziklának (From the High Rocks)", "", "1946", "", "folk"],
    ["magany", "Magány (Solitude)", "", "1946"],
    ["bujdoso", "Bujdosó (The Fugitive)", "", "1946", "", "folk"],
    ["canon1", "Two Canons No. 1: Ha folyóvíz volnék", "", "1947", "", "fugue"],
    ["canon2", "Two Canons No. 2: Pletykázó asszonyok", "", "1952", "", "fugue"],
    ["lakodalmas", "Lakodalmas (Wedding Dance)", "", "1950", "", "folk hungarian"],
    ["hortobagy", "Hortobágy", "", "1951"],
    ["hajifjusag", "Haj, ifjúság! (Hey, Youth!)", "", "1951"],
    ["kallai", "Kállai kettős", "", "1952", "", "folk hungarian"],
    ["inaktelki", "Inaktelki nóták (Tunes from Inaktelke)", "", "1953", "", "folk"],
    ["papaine", "Pápainé (Widow Pápai)", "", "1953", "", "folk"],
    ["matraszentimre", "Mátraszentimrei dalok (Songs from Mátraszentimre)", "", "1955", "", "folk"],
    ["ejszaka", "Éjszaka – Reggel (Night, Morning)", "", "1955", "", "nature"]
  ]],
  ["Works for voices and ensemble", "song", "", [
    ["aventures", "Aventures", "", "1962"],
    ["nouvaventures", "Nouvelles Aventures", "", "1962–65"]
  ]],
  ["Songs", "song", "", [
    ["sippal", "Síppal, dobbal, nádihegedűvel (With Pipes, Drums, Fiddles)", "", "2000"],
    ["weoresdal", "Három Weöres-dal (Three Weöres Songs)", "", "1946–47"],
    ["arany", "Öt Arany-dal (Five Arany Songs)", "", "1952"],
    ["weddingdances4", "Négy lakodalmi tánc (Four Wedding Dances)", "", "1950", "", "folk hungarian"],
    ["sommer", "Der Sommer", "", "1989", "", "nature"]
  ]],
  ["Electronic and experimental works", "cham", "", [
    ["metronomes", "Poème symphonique for 100 metronomes", "", "1962"],
    ["artikulation", "Artikulation", "", "1958"],
    ["glissandi", "Glissandi", "", "1957"],
    ["piece3", "Pièce électronique No. 3", "", "1957–58"],
    ["rondeau", "Rondeau, one-man theatre for an actor and tape", "", "1976"]
  ]]
]);
