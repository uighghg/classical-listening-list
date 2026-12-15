// Giacomo Meyerbeer: works list. Source: https://en.wikipedia.org/wiki/List_of_operas_by_Giacomo_Meyerbeer
// https://en.wikipedia.org/wiki/Giacomo_Meyerbeer https://imslp.org/wiki/Category:Meyerbeer,_Giacomo
// https://imslp.org/wiki/List_of_works_by_Giacomo_Meyerbeer and the individual IMSLP work pages
// (https://en.wikipedia.org/wiki/List_of_compositions_by_Giacomo_Meyerbeer was also tried; no list page exists at that title.)
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "huguenots") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Meyerbeer's works have no catalogue numbers in the sources. Opera years are premiere years (L'Africaine: composition years,
// as IMSLP gives them); song, choral and band years are IMSLP's composition years, "" where IMSLP gives none.
// Revisions (Alimelek, Vielka, the 1826 Paris Margherita) are noted in the title of the original opera.
// Lost works are marked in the title. Left out: Trios dramatiques (an 1895 arrangement of opera themes by another hand),
// the song "Au victoire (Am Rhein)" (title garbled on the source), the song listed as "L'étoile du nord" (unclear whether it is
// an opera number), an untitled 1839 song, and the untitled early cantata for the family synagogue.
// The opera excerpts are well-known numbers often heard alone; the Coronation March and "Ô paradis" are not named on the
// source pages. Gli amori di Teolinda is not on the source pages either.
COMPLETE("meyerbeer", [
  ["Operas", "opera", "opera", [
    ["admiral", "Der Admiral, oder Der verlorne Prozess (unperformed)", "", "1811"],
    ["jephtha", "Jephtas Gelübde", "", "1812"],
    ["wirthgast", "Wirth und Gast, oder Aus Scherz Ernst (revised as Alimelek, oder Die beiden Kalifen, 1814)", "", "1813"],
    ["brandenburg", "Das Brandenburger Tor", "", "1814"],
    ["romilda", "Romilda e Costanza", "", "1817"],
    ["semiramide", "Semiramide riconosciuta", "", "1819"],
    ["emma", "Emma di Resburgo", "", "1819"],
    ["margherita", "Margherita d'Anjou (revised for Paris, 1826)", "", "1820"],
    ["almanzore", "L'Almanzore (unperformed)", "", "c. 1820–21"],
    ["esule", "L'esule di Granata", "", "1822"],
    ["crociato", "Il crociato in Egitto", "", "1824"],
    ["ines", "Ines de Castro (unfinished)", "", "1825"],
    ["robert", "Robert le diable", "", "1831"],
    ["huguenots", "Les Huguenots", "", "1836"],
    ["feldlager", "Ein Feldlager in Schlesien (revised as Vielka, 1847)", "", "1844"],
    ["prophete", "Le prophète", "", "1849"],
    ["etoile", "L'étoile du nord", "", "1854"],
    ["dinorah", "Le pardon de Ploërmel (“Dinorah”)", "", "1859"],
    ["africaine", "L'Africaine", "", "1837–63"]
  ]],
  ["Opera excerpts", "orch", "opera", [
    ["nonnes", "Ballet of the Nuns (from Robert le diable)", "", "1831", "", "ballet"],
    ["patineurs", "Skaters' Ballet (Les patineurs, from Le prophète)", "", "1849", "", "ballet"],
    ["sacre", "Coronation March (from Le prophète)", "", "1849"],
    ["ombre", "Ombre légère (Shadow Song, aria from Le pardon de Ploërmel)", "", "1859", "song", "virtuoso"],
    ["oparadis", "Ô paradis (aria from L'Africaine)", "", "1865", "song"]
  ]],
  ["Ballets and incidental music", "orch", "", [
    ["fischer", "Der Fischer und das Milchmädchen (ballet)", "", "1810", "", "ballet"],
    ["struensee", "Struensee (incidental music to Michael Beer's play)", "", ""],
    ["goethe", "La jeunesse de Goethe (incidental music; lost)", "", "1860"]
  ]],
  ["Orchestral and band works", "orch", "", [
    ["festouv", "Fest-Ouvertüre im Marschstyl in C major (for the London International Exhibition)", "", "1862"],
    ["kronung", "Krönungsmarsch in E♭ major (for the coronation of William I)", "", "1861"],
    ["schiller", "Festmarsch zu Schillers 100jähriger Geburtstagsfeier (“Schiller-Marsch”)", "", "1859"],
    ["fackel1", "Fackeltanz No. 1 in B♭ major", "", "1842", "", "dance"],
    ["fackel2", "Fackeltanz No. 2 in E♭ major", "", "", "", "dance"],
    ["fackel3", "Fackeltanz No. 3 in C minor", "", "1853", "", "dance"],
    ["fackel4", "Fackeltanz No. 4 in C major", "", "1858", "", "dance"]
  ]],
  ["Concertos", "conc", "", [
    ["pconc", "Piano Concerto (lost)", "", ""],
    ["pvars", "Variations for piano and orchestra (lost)", "", "", "", "variations"]
  ]],
  ["Chamber music", "cham", "", [
    ["clarquintet", "Clarinet Quintet", "", "1812–13"]
  ]],
  ["Sacred works", "chor", "sacred", [
    ["gottnatur", "Gott und die Natur (oratorio)", "", "1811"],
    ["psalm91", "Psalm 91 (motet for double chorus)", "", "1853"],
    ["paternoster", "Pater noster (offertory for unaccompanied chorus)", "", ""],
    ["osalutaris", "O salutaris", "", ""],
    ["prieredenfants", "Prière d'enfants (Kindergebet), for three female voices", "", ""]
  ]],
  ["Choral works and cantatas", "chor", "", [
    ["teolinda", "Gli amori di Teolinda (cantata for soprano, clarinet and orchestra)", "", "", "song"],
    ["gutenberg", "Festgesang zur Errichtung des Guttenberg’schen Denkmals in Mainz", "", "1834"],
    ["demvaterland", "Dem Vaterland (À la patrie)", "", "1842"],
    ["freundschaft", "Freundschaft (quartet for male voices)", "", "1842"],
    ["wanderer", "Der Wanderer und die Geister an Beethovens Grabe", "", "1845", "", "lament"],
    ["brautgeleite", "Brautgeleite aus der Heimat (serenade for double chorus)", "", "1856"],
    ["bundeslied", "Bundeslied (variations on God Save the King for male chorus)", "", "1861", "", "variations"],
    ["jagersleut", "Die lustigen Jägersleut", "", "c. 1861"],
    ["blindenhessen", "Das Lied vom blinden Hessen", "", "1862"]
  ]],
  ["Songs", "song", "", [
    ["canzonettes", "6 Canzonettes italiennes (Metastasio)", "", "1810"],
    ["quarante", "40 Mélodies à une et plusieurs voix (collection)", "", "1849"],
    ["ranzdesvaches", "Le ranz des vaches d'Appenzell (Chanson suisse), for two sopranos", "", "1828", "", "folk"],
    ["barque", "La barque légère", "", "1829"],
    ["reinemarguerite", "Ballade de la reine Marguerite de Valois", "", "1829"],
    ["meregrand", "La mère grand (nocturne for two voices)", "", "1830"],
    ["voeu", "Le vœu pendant l'orage", "", ""],
    ["ricordanze", "Le ricordanze", "", "1833"],
    ["rachel", "Rachel à Nephtali (romance biblique)", "", "1834"],
    ["moine", "Le moine", "", "1834"],
    ["sieundich", "Sie und ich", "", "1835"],
    ["poetemourant", "Le poète mourant", "", "1836"],
    ["fantaisie", "Fantaisie", "", "1836"],
    ["liedchen", "Hör ich das Liedchen klingen", "", "1837"],
    ["fischermadchen", "Komm, du schönes Fischermädchen", "", "1837"],
    ["filleair", "La fille de l'air", "", "1837"],
    ["follejoseph", "La folle de St. Joseph", "", "1837"],
    ["scirocco", "Scirocco", "", "1837"],
    ["gondolier", "Lied des venezianischen Gondoliers", "", "c. 1837"],
    ["chantmai", "Chant de mai", "", "1837"],
    ["menschenfeindlich", "Menschenfeindlich", "", "1837"],
    ["margueritepoete", "La Marguerite du poète", "", "1837"],
    ["roselilie", "Die Rose, die Lilie, die Taube", "", "1838"],
    ["rosenblatter", "Die Rosenblätter", "", "1838"],
    ["moissonneurs", "Chant des moissonneurs vendéens", "", "1839"],
    ["nella", "Nella", "", "c. 1839"],
    ["suleika", "Suleika", "", "1839"],
    ["gartenherzens", "Der Garten des Herzens", "", "1839"],
    ["maitrefloh", "La chanson de Maître Floh", "", "1839"],
    ["jeunemere", "À une jeune mère", "", "1839"],
    ["bapteme", "Le baptême", "", "1839"],
    ["mieigiorni", "De' miei giorni", "", "1840"],
    ["reposgondolier", "Le repos du gondolier", "", "1840"],
    ["standchen", "Ständchen", "", "1840"],
    ["denkspruch", "Denkspruch", "", "1841"],
    ["lunainciel", "La luna in ciel risplende", "", "1841"],
    ["sonntagslied", "Sonntagslied", "", "1841"],
    ["gottergebenheit", "Gottergebenheit", "", "1841", "", "sacred"],
    ["luftmorgen", "Luft von Morgen (Le pénitent)", "", "1841"],
    ["gebet", "Gebet am Donnerstag Morgen", "", "1841", "", "sacred"],
    ["hirtenlied", "Hirtenlied (Des Schäfers Lied)", "", "1842"],
    ["trappiste", "Cantique du trappiste", "", "1842", "", "sacred"],
    ["reue", "Reue (Oft muss ich weinen), geistliches Lied", "", "c. 1843", "", "sacred"],
    ["sicilienne", "Sicilienne", "", "c. 1845"],
    ["balcon", "Sur le balcon", "", "1845"],
    ["dameinvisible", "La dame invisible (chanson persane)", "", "1845"],
    ["aimez", "Aimez (An den Neugeborenen), chansonnette", "", "1846"],
    ["fruhling", "Frühling im Versteck", "", "1847"],
    ["dreikusse", "Drei Küsse", "", "1847"],
    ["confidences", "Confidences", "", "c. 1851"],
    ["beauxjours", "Les plus beaux jours", "", "1852"],
    ["fleursvie", "Les fleurs de la vie", "", "1853"],
    ["sepertutte", "Se per tutte ordisce amore", "", "1855"],
    ["lavandiere", "La lavandière (ballade)", "", "1855"],
    ["avenezia", "A Venezia (barcarolle)", "", "1856"],
    ["prestoi", "Près de toi", "", "c. 1857"],
    ["revenant", "Le revenant du vieux château de Bade (ballade)", "", "1858"],
    ["hellesonne", "Die helle Sonne leuchtet", "", "1860"],
    ["retour", "Le retour", "", "1860"],
    ["giuseppe", "Giuseppe in carcere (monologue lyrique)", "", "c. 1860"],
    ["laipauvre", "Le lai de la pauvre Louise", "", ""],
    ["amor", "Amor (arietta da camera)", "", ""],
    ["violetta", "La violetta (arietta)", "", ""],
    ["volavola", "Vola, vola (arietta da camera)", "", ""]
  ]]
]);
