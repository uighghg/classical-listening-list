// Olivier Messiaen: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Olivier_Messiaen
// The page gives no catalogue numbers, so the catalogue column is empty. Years are composition years as the page gives them.
// One entry per piece for Vingt regards sur l'enfant-Jésus, Catalogue d'oiseaux, La Nativité du Seigneur, the eight
// Préludes and the Quatre études de rythme, and for the songs of Trois mélodies and Deux ballades de Villon (the page names
// those songs); the titles and order of the pieces inside the other sets are not on the page and follow the published scores.
// The other cycles (Visions de l'Amen, Les corps glorieux, Messe de la Pentecôte, Livre d'orgue, Méditations, Livre du
// Saint-Sacrement, Harawi, Poèmes pour Mi, Chants de terre et de ciel, Petites esquisses d'oiseaux) are one entry each.
// Folded: Messiaen's own later versions of works already listed (piano version of Les offrandes oubliées, orchestral
// Poèmes pour Mi), and Trois Tâla (the music of Turangalîla movements 3–5, filed with Turangalîla). The organ version of
// L'Ascension has its own entry because its third movement is new.
// Left out: lost works (orchestral Fugue in D minor, Jésus and Simple chant d'une âme; Adagio for organ, violin and cello;
// Andantino for string quartet; organ Pièce sur un thème de Laparra and Prélude en trio sur un thème de Haydn).
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "turangalila") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("messiaen", [
  ["Orchestral works", "orch", "", [
    ["turangalila", "Turangalîla-Symphonie", "", "1946–48"],
    ["ascension", "L'Ascension, quatre méditations symphoniques", "", "1932–33"],
    ["chronochromie", "Chronochromie", "", "1959–60", "", "nature"],
    ["exspecto", "Et exspecto resurrectionem mortuorum", "", "1964"],
    ["canyons", "Des canyons aux étoiles…", "", "1971–74"],
    ["eclairs", "Éclairs sur l'au-delà…", "", "1987–91", "", "sacred"],
    ["offrandes", "Les offrandes oubliées, méditation symphonique", "", "1930", "", "sacred"],
    ["hymne", "Hymne au Saint-Sacrement", "", "1932, reconstructed 1946", "", "sacred"],
    ["tombeau", "Le tombeau resplendissant", "", "1931"],
    ["banquet", "Le banquet eucharistique", "", "1928", "", "sacred"],
    ["unsourire", "Un sourire", "", "1989"],
    ["oiseautui", "Un oiseau des arbres de vie (Oiseau tui)", "", "1987–91", "", "nature"]
  ]],
  ["Concertante works", "conc", "", [
    ["exotiques", "Oiseaux exotiques", "", "1955–56"],
    ["reveil", "Réveil des oiseaux", "", "1953", "", "nature"],
    ["haikai", "Sept haïkaï, esquisses japonaises", "", "1962", "", "nature"],
    ["couleurs", "Couleurs de la Cité céleste", "", "1963", "", "sacred"],
    ["concerta4", "Concert à quatre", "", "1991–92"],
    ["vitrail", "Un vitrail et des oiseaux", "", "1987", "", "nature"],
    ["villehaut", "La ville d'En-haut", "", "1987", "", "sacred"],
    ["garrigues", "Concert des garrigues, sur les oiseaux de l'Hérault", "", "1958–62", "", "nature"]
  ]],
  ["Operas", "opera", "opera", [
    ["stfrancois", "Saint François d'Assise, scènes franciscaines", "", "1975–83", "", "sacred"]
  ]],
  ["Vingt regards sur l'enfant-Jésus", "key", "sacred", [
    ["vingt", "Vingt regards sur l'enfant-Jésus", "", "1944"],
    ["vr1", "Regard du Père (from “Vingt regards”, No. 1)", "", "1944"],
    ["vr2", "Regard de l'étoile (from “Vingt regards”, No. 2)", "", "1944"],
    ["vr3", "L'échange (from “Vingt regards”, No. 3)", "", "1944"],
    ["vr4", "Regard de la Vierge (from “Vingt regards”, No. 4)", "", "1944"],
    ["vr5", "Regard du Fils sur le Fils (from “Vingt regards”, No. 5)", "", "1944"],
    ["vr6", "Par Lui tout a été fait (from “Vingt regards”, No. 6)", "", "1944", "", "fugue"],
    ["vr7", "Regard de la Croix (from “Vingt regards”, No. 7)", "", "1944"],
    ["vr8", "Regard des hauteurs (from “Vingt regards”, No. 8)", "", "1944", "", "nature"],
    ["vr9", "Regard du temps (from “Vingt regards”, No. 9)", "", "1944"],
    ["vr10", "Regard de l'Esprit de joie (from “Vingt regards”, No. 10)", "", "1944"],
    ["vr11", "Première communion de la Vierge (from “Vingt regards”, No. 11)", "", "1944"],
    ["vr12", "La parole toute-puissante (from “Vingt regards”, No. 12)", "", "1944"],
    ["vr13", "Noël (from “Vingt regards”, No. 13)", "", "1944"],
    ["vr14", "Regard des Anges (from “Vingt regards”, No. 14)", "", "1944"],
    ["vr15", "Le baiser de l'Enfant-Jésus (from “Vingt regards”, No. 15)", "", "1944"],
    ["vr16", "Regard des prophètes, des bergers et des Mages (from “Vingt regards”, No. 16)", "", "1944"],
    ["vr17", "Regard du silence (from “Vingt regards”, No. 17)", "", "1944"],
    ["vr18", "Regard de l'Onction terrible (from “Vingt regards”, No. 18)", "", "1944"],
    ["vr19", "Je dors, mais mon cœur veille (from “Vingt regards”, No. 19)", "", "1944"],
    ["vr20", "Regard de l'Église d'amour (from “Vingt regards”, No. 20)", "", "1944"]
  ]],
  ["Bird pieces for piano", "key", "nature", [
    ["oiseaux", "Catalogue d'oiseaux", "", "1956–58"],
    ["co1", "Le chocard des Alpes (from “Catalogue d'oiseaux”, Book 1)", "", "1956–58"],
    ["co2", "Le loriot (from “Catalogue d'oiseaux”, Book 1)", "", "1956–58"],
    ["co3", "Le merle bleu (from “Catalogue d'oiseaux”, Book 1)", "", "1956–58"],
    ["co4", "Le traquet stapazin (from “Catalogue d'oiseaux”, Book 2)", "", "1956–58"],
    ["co5", "La chouette hulotte (from “Catalogue d'oiseaux”, Book 3)", "", "1956–58"],
    ["co6", "L'alouette lulu (from “Catalogue d'oiseaux”, Book 3)", "", "1956–58"],
    ["co7", "La rousserolle effarvatte (from “Catalogue d'oiseaux”, Book 4)", "", "1956–58"],
    ["co8", "L'alouette calandrelle (from “Catalogue d'oiseaux”, Book 5)", "", "1956–58"],
    ["co9", "La bouscarle (from “Catalogue d'oiseaux”, Book 5)", "", "1956–58"],
    ["co10", "Le merle de roche (from “Catalogue d'oiseaux”, Book 6)", "", "1956–58"],
    ["co11", "La buse variable (from “Catalogue d'oiseaux”, Book 7)", "", "1956–58"],
    ["co12", "Le traquet rieur (from “Catalogue d'oiseaux”, Book 7)", "", "1956–58"],
    ["co13", "Le courlis cendré (from “Catalogue d'oiseaux”, Book 7)", "", "1956–58"],
    ["fauvettejardins", "La fauvette des jardins", "", "1970–72"],
    ["esquissesoiseaux", "Petites esquisses d'oiseaux", "", "1985"],
    ["passerinette", "La fauvette passerinette", "", "1961"]
  ]],
  ["Préludes and études", "key", "", [
    ["pre1", "La colombe (from “Préludes”, No. 1)", "", "1928–29", "", "nature"],
    ["pre2", "Chant d'extase dans un paysage triste (from “Préludes”, No. 2)", "", "1928–29"],
    ["pre3", "Le nombre léger (from “Préludes”, No. 3)", "", "1928–29"],
    ["pre4", "Instants défunts (from “Préludes”, No. 4)", "", "1928–29"],
    ["pre5", "Les sons impalpables du rêve (from “Préludes”, No. 5)", "", "1928–29"],
    ["pre6", "Cloches d'angoisse et larmes d'adieu (from “Préludes”, No. 6)", "", "1928–29"],
    ["pre7", "Plainte calme (from “Préludes”, No. 7)", "", "1928–29"],
    ["pre8", "Un reflet dans le vent (from “Préludes”, No. 8)", "", "1928–29", "", "nature"],
    ["iledefeu1", "Île de feu 1 (from “Quatre études de rythme”)", "", "1949–50", "", "virtuoso"],
    ["modevaleurs", "Mode de valeurs et d'intensités (from “Quatre études de rythme”)", "", "1949–50", "", "virtuoso"],
    ["neumes", "Neumes rythmiques (from “Quatre études de rythme”)", "", "1949–50", "", "virtuoso"],
    ["iledefeu2", "Île de feu 2 (from “Quatre études de rythme”)", "", "1949–50", "", "virtuoso"]
  ]],
  ["Piano works", "key", "", [
    ["visions", "Visions de l'Amen, for two pianos", "", "1943", "", "sacred"],
    ["canteyodjaya", "Cantéyodjayâ", "", "1948"],
    ["fantaisieburlesque", "Fantaisie burlesque", "", "1932"],
    ["rondeau", "Rondeau", "", "1943"],
    ["tombeaudukas", "Pièce pour le tombeau de Paul Dukas", "", "1935", "", "lament"],
    ["prelude1964", "Prélude", "", "1964"],
    ["lectureavue", "Morceau de lecture à vue", "", "1934"],
    ["shalott", "La dame de Shalott", "", "1917", "", "programme"],
    ["tristesse", "La tristesse d'un grand ciel blanc", "", "1925"]
  ]],
  ["Organ works", "key", "sacred", [
    ["nativite", "La Nativité du Seigneur", "", "1935"],
    ["nat1", "La Vierge et l'Enfant (from “La Nativité du Seigneur”, No. 1)", "", "1935"],
    ["nat2", "Les bergers (from “La Nativité du Seigneur”, No. 2)", "", "1935"],
    ["nat3", "Desseins éternels (from “La Nativité du Seigneur”, No. 3)", "", "1935"],
    ["nat4", "Le Verbe (from “La Nativité du Seigneur”, No. 4)", "", "1935"],
    ["nat5", "Les enfants de Dieu (from “La Nativité du Seigneur”, No. 5)", "", "1935"],
    ["nat6", "Les anges (from “La Nativité du Seigneur”, No. 6)", "", "1935"],
    ["nat7", "Jésus accepte la souffrance (from “La Nativité du Seigneur”, No. 7)", "", "1935"],
    ["nat8", "Les mages (from “La Nativité du Seigneur”, No. 8)", "", "1935"],
    ["nat9", "Dieu parmi nous (from “La Nativité du Seigneur”, No. 9)", "", "1935"],
    ["ascensionorgue", "L'Ascension, organ version (with a new third movement, Transports de joie)", "", "1933–34"],
    ["corpsglorieux", "Les corps glorieux, sept visions brèves de la vie des ressuscités", "", "1939"],
    ["pentecote", "Messe de la Pentecôte", "", "1951"],
    ["livreorgue", "Livre d'orgue", "", "1951–52"],
    ["meditations", "Méditations sur le mystère de la Sainte Trinité", "", "1967–69"],
    ["livresacrement", "Livre du Saint-Sacrement", "", "1984"],
    ["apparition", "Apparition de l'église éternelle", "", "1932, rev. 1985"],
    ["banquetceleste", "Le banquet céleste", "", "1928, rev. 1960"],
    ["diptyque", "Diptyque, essai sur la vie terrestre et l'éternité bienheureuse", "", "1929–30"],
    ["offrande", "Offrande au Saint-Sacrement", "", "1929"],
    ["hoteaimable", "L'hôte aimable des âmes", "", "1928"],
    ["verset", "Verset pour la fête de la Dédicace", "", "1960"],
    ["monodie", "Monodie, for organ or harmonium", "", "1963", "", "-sacred"],
    ["preludeorgue", "Prélude for organ", "", "c. 1928–29", "", "-sacred"],
    ["esquissemodale", "Esquisse modale", "", "1927", "", "-sacred"],
    ["varecossaises", "Variations écossaises", "", "1928", "", "-sacred variations"],
    ["tristan", "Tristan et Yseult, thème d'amour", "", "1945", "", "-sacred"]
  ]],
  ["Choral works and cantatas", "chor", "", [
    ["liturgies", "Trois petites liturgies de la présence divine", "", "1943–44", "", "sacred"],
    ["transfiguration", "La Transfiguration de Notre-Seigneur Jésus-Christ", "", "1965–69", "", "sacred"],
    ["sacrum", "O sacrum convivium!", "", "1937"],
    ["rechants", "Cinq rechants", "", "1948"],
    ["messe", "Messe, for eight sopranos and four violins", "", "1933–34", "", "sacred"],
    ["jeannedarc", "Chœurs pour une Jeanne d'Arc (Te Deum, Impropères)", "", "1941", "", "sacred"],
    ["deportes", "Chant des déportés", "", "1945"],
    ["saintboheme", "La Sainte-Bohème", "", "1930"],
    ["jeunesse", "La jeunesse des vieux", "", "1931"],
    ["ensorceleuse", "L'ensorceleuse, cantata", "", "1931"]
  ]],
  ["Chamber and solo instrumental works", "cham", "", [
    ["quartet", "Quatuor pour la fin du temps", "", "1940–41"],
    ["merlenoir", "Le merle noir, for flute and piano", "", "1952", "", "nature"],
    ["themevar", "Thème et variations, for violin and piano", "", "1932", "", "variations"],
    ["fantaisievn", "Fantaisie, for violin and piano", "", "1933"],
    ["quintet", "Pièce pour piano et quatuor à cordes", "", "1991"],
    ["pieceob", "Pièce, for oboe and piano", "", "1945"],
    ["stylemozart", "Chant dans le style Mozart, for clarinet and piano", "", "1986"],
    ["guezec", "Le tombeau de Jean-Pierre Guézec, for solo horn", "", "1971", "inst", "lament"],
    ["sigle", "Sigle, for solo flute", "", "1982", "inst"]
  ]],
  ["Songs", "song", "", [
    ["harawi", "Harawi, chant d'amour et de mort", "", "1945", "", "folk"],
    ["poemesmi", "Poèmes pour Mi", "", "1936, orch. 1937"],
    ["terreciel", "Chants de terre et de ciel", "", "1938"],
    ["mortnombre", "La mort du nombre, for soprano, tenor, violin and piano", "", "1930"],
    ["vocalise", "Vocalise-étude", "", "1935"],
    ["solfege", "Leçons de solfège à chanter", "", "1934"],
    ["pourquoi", "Pourquoi ? (from “Trois mélodies”)", "", "1930"],
    ["lesourire", "Le sourire (from “Trois mélodies”)", "", "1930"],
    ["fianceeperdue", "La fiancée perdue (from “Trois mélodies”)", "", "1930"],
    ["epitre", "Épître à ses amis (from “Deux ballades de Villon”)", "", "1921"],
    ["pendus", "Ballade des pendus (from “Deux ballades de Villon”)", "", "1921"]
  ]],
  ["Works for ondes Martenot and tape", "cham", "", [
    ["belleseaux", "Fête des belles eaux, for six ondes Martenot", "", "1937", "", "nature"],
    ["feuillets", "Feuillets inédits, for ondes Martenot and piano", "", "c. 1934–37"],
    ["monodies", "Deux monodies en quarts de ton, for ondes Martenot", "", "1938", "inst"],
    ["oedipe", "Musique de scène pour un Œdipe", "", "1942", "inst"],
    ["timbresdurees", "Timbres-durées, musique concrète", "", "1952"]
  ]],
  ["Fugues and harmony exercises", "key", "fugue", [
    ["fuguerabaud", "Fugue sur un sujet d'Henri Rabaud", "", "1926"],
    ["fuguehue", "Fugue pour le Concours de Rome, sur un sujet de Georges Hüe", "", "1930"],
    ["fuguerome", "Fugue pour le Concours de Rome", "", "1931"],
    ["lecons", "Vingt leçons d'harmonie", "", "1939", "", "-fugue"],
    ["chantdonne", "Chant donné (leçon d'harmonie, hommage à Jean Gallon)", "", "1953", "", "-fugue"]
  ]]
]);
