// Maurice Ravel: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Maurice_Ravel
// Catalogue numbers are Marnat numbers ("M.") as the page gives them; "MA" is the page's own numbering for Ravel's
// arrangements of other composers' works and of traditional melodies. Works the page leaves uncatalogued have no number.
// One entry per piece for Miroirs and Gaspard de la nuit, and for the songs of each song set and the Greek, Hebrew and
// other folk-song settings; the remaining piano suites (Sonatine, Valses nobles, Le tombeau de Couperin, Ma mère l'Oye) are one entry each.
// The titles and order of the pieces inside these sets are not on the page; "No. n" follows the published order.
// Folded to keep to original works: Ravel's own later versions, orchestrations and reductions of his works (orchestral
// Une barque sur l'océan, Alborada del gracioso, Menuet antique, Pavane and Le tombeau de Couperin; Ma mère l'Oye suite;
// two-piano Rapsodie espagnole and La valse; piano versions of Daphnis, La valse, Boléro and the Fanfare; concerto
// reductions; the Tzigane versions; orchestral songs; the Duo for Le Tombeau de Claude Debussy) are folded into the main entry.
// Left out: lost works (Piano Sonata movement M. 1, Fugue M. 20, Prélude et Fugue M. 26, Saint François d'Assise M. 59,
// three lost Greek songs MA 6–8, revised Une barque M. 43b), the destroyed opera Olympia, the unrealised Jeanne d'Arc,
// the abandoned Carnaval orchestration, Portrait de l'Infante (a compilation of existing pieces), and the undated
// uncatalogued Mazurka, Barcarolle, Symphony and two-piano Suite, for which the page gives no scoring or date.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "bolero") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("ravel", [
  ["Ballets", "orch", "ballet", [
    ["daphnis", "Daphnis et Chloé", "M. 57", "1909–12"],
    ["dcsuite1", "Daphnis et Chloé, Suite No. 1", "M. 57a", "1911"],
    ["dcsuite2", "Daphnis et Chloé, Suite No. 2", "M. 57b", "1913", "", "nature"],
    ["bolero", "Boléro", "M. 81", "1928"],
    ["valse", "La valse, poème chorégraphique", "M. 72", "1919–20"],
    ["mereloye", "Ma mère l'Oye", "M. 62", "1911–12"],
    ["adelaide", "Adélaïde, ou le langage des fleurs", "M. 61a", "1912", "", "waltz programme"],
    ["eventail", "Fanfare (from the children's ballet “L'éventail de Jeanne”)", "M. 80", "1927"],
    ["parade", "La parade, ballet music (piano sketch)", "M. 11", "1896", "key", "dance"],
    ["morgiane", "Morgiane, oratorio-ballet (unfinished)", "M. 85", "1932"]
  ]],
  ["Orchestral works", "orch", "", [
    ["rapsodie", "Rapsodie espagnole", "M. 54", "1907"],
    ["sheherazadeov", "Shéhérazade, ouverture de féerie", "M. 17", "1898", "", "opera"]
  ]],
  ["Piano works", "key", "", [
    ["jeuxdeau", "Jeux d'eau", "M. 30", "1901"],
    ["pavane", "Pavane pour une infante défunte", "M. 19", "1899"],
    ["miroirs", "Miroirs", "M. 43", "1904–05"],
    ["mir1", "Noctuelles (from “Miroirs”)", "M. 43 No. 1", "1904–05", "", "nature"],
    ["mir2", "Oiseaux tristes (from “Miroirs”)", "M. 43 No. 2", "1904–05", "", "nature"],
    ["mir3", "Une barque sur l'océan (from “Miroirs”)", "M. 43 No. 3", "1904–05, orch. 1906", "", "nature"],
    ["mir4", "Alborada del gracioso (from “Miroirs”)", "M. 43 No. 4", "1904–05, orch. 1918", "", "folk"],
    ["mir5", "La vallée des cloches (from “Miroirs”)", "M. 43 No. 5", "1904–05", "", "nature"],
    ["gaspard", "Gaspard de la nuit", "M. 55", "1908"],
    ["gas1", "Ondine (from “Gaspard de la nuit”)", "M. 55 No. 1", "1908", "", "programme"],
    ["gas2", "Le gibet (from “Gaspard de la nuit”)", "M. 55 No. 2", "1908", "", "programme"],
    ["gas3", "Scarbo (from “Gaspard de la nuit”)", "M. 55 No. 3", "1908", "", "programme virtuoso"],
    ["sonatine", "Sonatine", "M. 40", "1903–05"],
    ["valses", "Valses nobles et sentimentales", "M. 61", "1911"],
    ["tombeau", "Le tombeau de Couperin", "M. 68", "1914–17"],
    ["menuetantique", "Menuet antique", "M. 7", "1895, orch. 1929", "", "minuet"],
    ["menuetcsm", "Menuet in C♯ minor", "M. 42", "1904", "", "minuet"],
    ["haydn", "Menuet sur le nom d'Haydn", "M. 58", "1909", "", "minuet"],
    ["valsed", "Valse in D major", "M. 14", "1898", "", "waltz"],
    ["serenade", "Sérénade grotesque", "M. 5", "1892–93"],
    ["alamaniere", "À la manière de… (Borodine, Chabrier)", "M. 63", "1912–13"],
    ["prelude", "Prélude", "M. 65", "1913"],
    ["vargrieg", "Variations on a Theme of Grieg", "M. 2", "1888", "", "variations"],
    ["varschumann", "Variations on a Theme of Schumann", "M. 3", "1888", "", "variations"],
    ["interieur", "Intérieur (after Maeterlinck)", "", "1890s", "", "programme"],
    ["farfadets", "Farfadets", "", ""],
    ["nonnemaudite", "La nonne maudite", "", ""]
  ]],
  ["Piano duets", "key", "", [
    ["habanera", "Habanera (from “Sites auriculaires”), for two pianos", "M. 8", "1895", "", "spanish"],
    ["entrecloches", "Entre cloches (from “Sites auriculaires”), for two pianos", "M. 13", "1897"],
    ["pavanebelle", "Pavane de la Belle au bois dormant, for piano four hands", "M. 56", "1908", "", "renaissancedance programme"],
    ["frontispice", "Frontispice, for two pianos, five hands", "M. 70", "1918"]
  ]],
  ["Concertante works", "conc", "", [
    ["pcg", "Piano Concerto in G major", "M. 83", "1929–31"],
    ["lefthand", "Piano Concerto for the Left Hand in D major", "M. 82", "1929–30"],
    ["tzigane", "Tzigane, rapsodie de concert", "M. 76a", "1924"],
    ["zaspiakbat", "Zaspiak-Bat, for piano and orchestra (unfinished)", "M. 66", "1913–14", "", "folk"]
  ]],
  ["Chamber music", "cham", "", [
    ["quartet", "String Quartet in F major", "M. 35", "1902–03"],
    ["trio", "Piano Trio in A minor", "M. 67", "1914"],
    ["introduction", "Introduction et Allegro", "M. 46", "1905"],
    ["vsonata2", "Violin Sonata No. 2 in G major", "M. 77", "1923–27"],
    ["vsonata1", "Violin Sonata No. 1 (single movement, published posthumously)", "M. 12", "1897"],
    ["duosonata", "Sonata for Violin and Cello in A minor", "M. 73", "1920–22", "", "lament"],
    ["berceuse", "Berceuse sur le nom de Gabriel Fauré, for violin and piano", "M. 74", "1922"]
  ]],
  ["Operas", "opera", "opera", [
    ["enfant", "L'enfant et les sortilèges", "M. 71", "1917–25"],
    ["heureespagnole", "L'heure espagnole", "M. 52", "1907–11", "", "folk"],
    ["clocheengloutie", "La cloche engloutie (unfinished)", "M. 49", "1906–12"]
  ]],
  ["Song cycles", "song", "", [
    ["sheherazade", "Shéhérazade", "M. 41", "1903"],
    ["sh1", "Asie (from “Shéhérazade”)", "M. 41 No. 1", "1903"],
    ["sh2", "La flûte enchantée (from “Shéhérazade”)", "M. 41 No. 2", "1903"],
    ["sh3", "L'indifférent (from “Shéhérazade”)", "M. 41 No. 3", "1903"],
    ["hn1", "Le paon (from “Histoires naturelles”)", "M. 50 No. 1", "1906", "", "nature"],
    ["hn2", "Le grillon (from “Histoires naturelles”)", "M. 50 No. 2", "1906", "", "nature"],
    ["hn3", "Le cygne (from “Histoires naturelles”)", "M. 50 No. 3", "1906", "", "nature"],
    ["hn4", "Le martin-pêcheur (from “Histoires naturelles”)", "M. 50 No. 4", "1906", "", "nature"],
    ["hn5", "La pintade (from “Histoires naturelles”)", "M. 50 No. 5", "1906", "", "nature"],
    ["msm1", "Soupir (from “Trois poèmes de Stéphane Mallarmé”)", "M. 64 No. 1", "1913"],
    ["msm2", "Placet futile (from “Trois poèmes de Stéphane Mallarmé”)", "M. 64 No. 2", "1913"],
    ["msm3", "Surgi de la croupe et du bond (from “Trois poèmes de Stéphane Mallarmé”)", "M. 64 No. 3", "1913"],
    ["cm1", "Nahandove (from “Chansons madécasses”)", "M. 78 No. 1", "1925–26"],
    ["cm2", "Aoua! (from “Chansons madécasses”)", "M. 78 No. 2", "1925–26"],
    ["cm3", "Il est doux (from “Chansons madécasses”)", "M. 78 No. 3", "1925–26"],
    ["dq1", "Chanson romanesque (from “Don Quichotte à Dulcinée”)", "M. 84 No. 1", "1932–33", "", "folk"],
    ["dq2", "Chanson épique (from “Don Quichotte à Dulcinée”)", "M. 84 No. 2", "1932–33", "", "folk"],
    ["dq3", "Chanson à boire (from “Don Quichotte à Dulcinée”)", "M. 84 No. 3", "1932–33", "", "folk spanish"]
  ]],
  ["Songs", "song", "", [
    ["cielest", "Le ciel est, par-dessus le toit", "", "1892"],
    ["reinemorte", "Ballade de la reine morte d'aimer", "M. 4", "1893"],
    ["sommeil", "Un grand sommeil noir", "M. 6", "1895"],
    ["sainte", "Sainte", "M. 9", "1896"],
    ["espinette", "D'Anne jouant de l'espinette", "M. 10", "1896"],
    ["rouet", "Chanson du rouet", "M. 15", "1898"],
    ["simorne", "Si morne!", "M. 16", "1898"],
    ["neige", "D'Anne qui me jecta de la neige", "M. 21", "1899"],
    ["manteau", "Manteau de fleurs", "M. 39", "1903"],
    ["noel", "Noël des jouets", "M. 47", "1905, orch. 1906, rev. 1913"],
    ["grandsvents", "Les grands vents venus d'outre-mer", "M. 48", "1906", "", "nature"],
    ["vocalise", "Vocalise-étude en forme de habanera", "M. 51", "1907", "", "spanish virtuoso"],
    ["surlherbe", "Sur l'herbe", "M. 53", "1907"],
    ["ronsard", "Ronsard à son âme", "M. 75", "1923–24, orch. 1935", "", "lament"],
    ["reves", "Rêves", "M. 79", "1927"],
    ["patineuses", "Les patineuses", "", ""],
    ["surleau", "Sur l'eau, for voice and orchestra", "", ""]
  ]],
  ["Folk-song settings", "song", "folk", [
    ["gr1", "Chanson de la mariée (from “Cinq mélodies populaires grecques”)", "MA 9", "1905–06"],
    ["gr2", "Là-bas, vers l'église (from “Cinq mélodies populaires grecques”)", "MA 10", "1905–06"],
    ["gr3", "Quel galant m'est comparable (from “Cinq mélodies populaires grecques”)", "MA 4", "1904"],
    ["gr4", "Chanson des cueilleuses de lentisques (from “Cinq mélodies populaires grecques”)", "MA 5", "1904"],
    ["gr5", "Tout gai! (from “Cinq mélodies populaires grecques”)", "MA 11", "1905–06"],
    ["ecossaise", "Chanson écossaise (“Ye banks and braes o' bonnie Doon”)", "MA 12", "1909"],
    ["tripatos", "Tripatos (“Kherya pou dhen idhen ilyos”)", "MA 13", "1909"],
    ["cp1", "Chanson espagnole (from “Chants populaires”)", "MA 17 No. 1", "1910"],
    ["cp2", "Chanson française (from “Chants populaires”)", "MA 17 No. 2", "1910"],
    ["cp3", "Chanson italienne (from “Chants populaires”)", "MA 17 No. 3", "1910"],
    ["cp4", "Chanson hébraïque (from “Chants populaires”)", "MA 17 No. 4", "1910"],
    ["mh1", "Kaddisch (from “Deux mélodies hébraïques”)", "MA 22 No. 1", "1914", "", "sacred"],
    ["mh2", "L'énigme éternelle (from “Deux mélodies hébraïques”)", "MA 22 No. 2", "1914"]
  ]],
  ["Cantatas and choral works", "chor", "", [
    ["tc1", "Nicolette (from “Trois chansons”)", "M. 69 No. 1", "1914–15"],
    ["tc2", "Trois beaux oiseaux du paradis (from “Trois chansons”)", "M. 69 No. 2", "1914–15"],
    ["tc3", "Ronde (from “Trois chansons”)", "M. 69 No. 3", "1914–15"],
    ["callirhoe", "Callirhoé, cantata (partly lost)", "M. 22", "1900"],
    ["bayaderes", "Les bayadères", "M. 25", "1900"],
    ["toutestlumiere", "Tout est lumière", "M. 28", "1901"],
    ["myrrha", "Myrrha, cantata", "M. 29", "1901"],
    ["semiramis", "Sémiramis (partly lost)", "M. 31", "1902"],
    ["lanuit", "La nuit", "M. 33", "1902", "", "nature"],
    ["alcyone", "Alcyone, cantata", "M. 34", "1902"],
    ["matinee", "Matinée de Provence", "M. 37", "1903", "", "nature"],
    ["alyssa", "Alyssa, cantata", "M. 38", "1903"],
    ["laurore", "L'aurore", "M. 45", "1905", "", "nature"]
  ]],
  ["Fugues", "key", "fugue", [
    ["fugued", "Fugue in D major", "M. 23", "1900"],
    ["fuguereber", "Fugue à quatre voix in F major (on a theme by Reber)", "M. 24", "1900"],
    ["fuguef", "Fugue in F major", "M. 27", "1901"],
    ["fugueeb", "Fugue in E♭ major", "M. 32", "1902"],
    ["fugueem", "Fugue in E minor", "M. 36", "1903"],
    ["fuguec", "Fugue in C major", "M. 44", "1905"]
  ]],
  ["Orchestrations and arrangements", "orch", "", [
    ["pictures", "Pictures at an Exhibition (Mussorgsky), orchestration", "MA 24", "1922", "", "programme"],
    ["sarabande", "Sarabande (Debussy), orchestration", "MA 25", "1922", "", "dance"],
    ["dansedebussy", "Danse (Tarantelle styrienne) (Debussy), orchestration", "MA 26", "1922", "", "tarantella"],
    ["menuetpompeux", "Menuet pompeux (Chabrier), orchestration", "MA 23", "1917–18", "", "minuet"],
    ["rondena", "Rondeña (Albéniz, “Iberia” Book 2), orchestration", "", "1928", "", "spanish"],
    ["antar", "Antar (after Rimsky-Korsakov), incidental music", "MA 15", "1909"],
    ["filsdesetoiles", "Prélude to “Le fils des étoiles” (Satie), orchestration", "MA 18", "1910–11"],
    ["khovanshchina", "Khovanshchina (Mussorgsky), completion of the orchestration", "MA 19", "1913", "opera", "opera"],
    ["sylphides", "Les sylphides (Chopin), orchestration for ballet (partly lost)", "MA 20", "1914", "", "ballet"],
    ["faune", "Prélude à l'après-midi d'un faune (Debussy), for piano four hands", "MA 16", "1910", "key", "programme"],
    ["nocturnes", "Trois nocturnes (Debussy), for two pianos", "MA 14", "1909", "key"],
    ["sirenes", "Sirènes (Debussy), for two pianos (first version)", "MA 2", "1902", "key"],
    ["margot", "Margot la Rouge (Delius), piano reduction", "MA 3", "1902", "key", "opera"],
    ["hercule", "La jeunesse d'Hercule (Saint-Saëns), piano arrangement", "MA 1", "1887", "key", "programme"],
    ["forlane", "Forlane (Couperin, “Concerts royaux”), piano transcription", "", "1914–17", "key", "dance"],
    ["coriolan", "Coriolan Overture (Beethoven), piano transcription", "", "", "key"]
  ]]
]);
