// Jean-Philippe Rameau: works list. Source: https://en.wikipedia.org/wiki/List_of_operas_by_Jean-Philippe_Rameau, https://en.wikipedia.org/wiki/Jean-Philippe_Rameau
// (https://en.wikipedia.org/wiki/List_of_compositions_by_Jean-Philippe_Rameau returned 404.)
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "indes") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Catalogue numbers are RCT (Rameau Catalogue Thématique) numbers as the source gives them. Stage works are grouped by
// Rameau's own genre names, as in the source; lost, unperformed and unfinished works are marked in the title.
// Anacréon (1757) shares RCT 58 with Les surprises de l'Amour, of which it became the third entrée.
// The harpsichord books are given whole (with the RCT ranges of the source) plus each named piece in them; the
// individual pieces and their suites are not itemised in the source. The generic dance movements (allemandes,
// courantes, sarabandes, gigues) are covered by the book entries. Rameau's own harpsichord arrangements of his
// concerts (Cinq pièces, 1741) and of opera numbers are left out as reductions of works already listed.
// The opera excerpts are well-known numbers often heard alone; they are not on the source pages.
// The music for the fair comedies is mostly lost (the source does not say which survives).
// The seven canons and four airs are kept as one set entry each; the theoretical treatises are out of scope.
COMPLETE("rameau", [
  ["Tragic operas", "opera", "opera", [
    ["hippolyte", "Hippolyte et Aricie", "RCT 43", "1733, rev. 1742"],
    ["samson", "Samson (lost; never staged)", "RCT 56", "1733–36"],
    ["castor", "Castor et Pollux", "RCT 32", "1737, rev. 1754"],
    ["dardanus", "Dardanus", "RCT 35", "1739, rev. 1744, 1760"],
    ["zoroastre", "Zoroastre", "RCT 62", "1749, rev. 1756"],
    ["linus", "Linus (lost)", "RCT 46", "c. 1751"],
    ["boreades", "Les Boréades (Abaris)", "RCT 31", "c. 1763"]
  ]],
  ["Opéra-ballets", "opera", "opera ballet", [
    ["indes", "Les Indes galantes", "RCT 44", "1735, rev. 1736"],
    ["fetesdhebe", "Les fêtes d'Hébé, ou Les talents lyriques", "RCT 41", "1739"],
    ["polymnie", "Les fêtes de Polymnie", "RCT 39", "1745"],
    ["temple", "Le temple de la gloire", "RCT 59", "1745, rev. 1746"],
    ["fetesdelhymen", "Les fêtes de l'Hymen et de l'Amour, ou Les dieux d'Égypte", "RCT 38", "1747"],
    ["surprises", "Les surprises de l'Amour", "RCT 58", "1748, rev. 1757, 1758"]
  ]],
  ["Comic operas", "opera", "opera", [
    ["platee", "Platée, ou Junon jalouse", "RCT 53", "1745"],
    ["princesse", "La princesse de Navarre (comédie-ballet)", "RCT 54", "1745", "", "ballet"],
    ["paladins", "Les Paladins", "RCT 51", "1760"]
  ]],
  ["Heroic pastorales", "opera", "opera", [
    ["zais", "Zaïs", "RCT 60", "1748"],
    ["nais", "Naïs", "RCT 49", "1749"],
    ["acante", "Acante et Céphise, ou La sympathie", "RCT 29", "1751"],
    ["daphnis", "Daphnis et Eglé", "RCT 34", "1753"],
    ["lisis", "Lisis et Délie (lost; not performed)", "RCT 47", "1753"]
  ]],
  ["One-act opéra-ballets", "opera", "opera ballet", [
    ["tempe", "Les courses de Tempé", "RCT 33", "1734"],
    ["ramire", "Les fêtes de Ramire", "RCT 40", "1745"],
    ["pigmalion", "Pigmalion", "RCT 52", "1748"],
    ["guirlande", "La guirlande, ou Les fleurs enchantées", "RCT 42", "1751"],
    ["sibarites", "Les Sibarites (Sibaris)", "RCT 57", "1753"],
    ["osiris", "La naissance d'Osiris, ou La fête Pamilie", "RCT 48", "1754"],
    ["anacreon1754", "Anacréon (1754)", "RCT 30", "1754"],
    ["anacreon1757", "Anacréon (1757; third entrée of Les surprises de l'Amour)", "RCT 58", "1757"],
    ["zephire", "Zéphire, ou Les nymphes de Diane (unperformed)", "RCT 61", ""],
    ["nelee", "Nélée et Myrthis, ou Les beaux jours de l'amour (unperformed)", "RCT 50", ""],
    ["io", "Io (unfinished)", "RCT 45", ""]
  ]],
  ["Opera excerpts", "orch", "opera", [
    ["rossignols", "Rossignols amoureux (aria from Hippolyte et Aricie)", "", "1733", "song", "nature"],
    ["forets", "Forêts paisibles (from Les Indes galantes)", "", "1736", "chor"],
    ["tristes", "Tristes apprêts, pâles flambeaux (aria from Castor et Pollux)", "", "1737", "song", "lament"],
    ["polymnieentree", "Entrée de Polymnie (from Les Boréades)", "", "c. 1763", "", "ballet"]
  ]],
  ["Harpsichord works", "key", "", [
    ["clavecin", "Pièces de clavecin", "", "1706–28"],
    ["livre1", "Premier livre de pièces de clavecin (Suite in A minor)", "RCT 1", "1706", "", "baroquedance"],
    ["livre2", "Pièces de clavessin (Suites in E minor and D; Menuet en rondeau in C major)", "RCT 2–4", "1724", "", "baroquedance"],
    ["livre3", "Nouvelles suites de pièces de clavecin (Suites in A minor and G)", "RCT 5–6", "1726/27", "", "baroquedance"],
    ["menuetrondeau", "Menuet en rondeau in C major", "", "1724", "", "minuet"],
    ["rappel", "Le rappel des oiseaux (Suite in E minor)", "", "1724", "", "programme nature"],
    ["rigaudons", "Rigaudons I and II, with double (Suite in E minor)", "", "1724", "", "dance"],
    ["musette", "Musette en rondeau (Suite in E minor)", "", "1724", "", "dance"],
    ["tambourin", "Tambourin (Suite in E minor)", "", "1724", "", "dance"],
    ["villageoise", "La villageoise (Suite in E minor)", "", "1724"],
    ["tendres", "Les tendres plaintes (Suite in D)", "", "1724"],
    ["niais", "Les niais de Sologne, with two doubles (Suite in D)", "", "1724", "", "variations"],
    ["soupirs", "Les soupirs (Suite in D)", "", "1724"],
    ["joyeuse", "La joyeuse (Suite in D)", "", "1724"],
    ["follette", "La follette (Suite in D)", "", "1724"],
    ["entretien", "L'entretien des Muses (Suite in D)", "", "1724"],
    ["tourbillons", "Les tourbillons (Suite in D)", "", "1724", "", "nature"],
    ["cyclopes", "Les cyclopes (Suite in D)", "", "1724", "", "programme"],
    ["lardon", "Le lardon, menuet (Suite in D)", "", "1724", "", "minuet"],
    ["boiteuse", "La boiteuse (Suite in D)", "", "1724"],
    ["troismains", "Les trois mains (Suite in A minor)", "", "1726/27"],
    ["fanfarinette", "Fanfarinette (Suite in A minor)", "", "1726/27"],
    ["triomphante", "La triomphante (Suite in A minor)", "", "1726/27"],
    ["gavotte", "Gavotte et six doubles (Suite in A minor)", "", "1726/27", "", "variations dance"],
    ["tricotets", "Les tricotets (Suite in G)", "", "1726/27"],
    ["indifferente", "L'indifférente (Suite in G)", "", "1726/27"],
    ["menuetsg", "Menuets I and II (Suite in G)", "", "1726/27", "", "minuet"],
    ["poule", "La poule (Suite in G)", "", "1726/27", "", "programme nature"],
    ["triolets", "Les triolets (Suite in G)", "", "1726/27"],
    ["sauvages", "Les sauvages (Suite in G)", "", "1726/27"],
    ["enharmonique", "L'Enharmonique (Suite in G)", "", "1726/27"],
    ["egyptienne", "L'égyptienne (Suite in G)", "", "1726/27"],
    ["dauphine", "La Dauphine", "RCT 12", "1747"],
    ["marteaux", "Les petits marteaux (attribution uncertain)", "RCT 12bis", "c. 1750"]
  ]],
  ["Chamber music (Pièces de clavecin en concerts)", "cham", "", [
    ["concert1", "Concert No. 1 in C minor (La Coulicam, La Livri, Le Vézinet)", "RCT 7", "1741"],
    ["concert2", "Concert No. 2 in G major (La Laborde, La Boucon, L'Agaçante, Menuets I and II)", "RCT 8", "1741"],
    ["concert3", "Concert No. 3 in A major (La La Poplinière, La timide, Tambourins I and II)", "RCT 9", "1741"],
    ["concert4", "Concert No. 4 in B♭ major (La pantomime, L'indiscrète, La Rameau)", "RCT 10", "1741"],
    ["concert5", "Concert No. 5 in D minor (La Forqueray, La Cupis, La Marais)", "RCT 11", "1741"]
  ]],
  ["Motets", "chor", "sacred", [
    ["deusnoster", "Deus noster refugium", "RCT 13", "c. 1713–15"],
    ["inconvertendo", "In convertendo", "RCT 14", "before 1720, rev. 1751"],
    ["quamdilecta", "Quam dilecta", "RCT 15", "c. 1713–15"],
    ["laboravi", "Laboravi (printed in the Traité de l'harmonie)", "RCT 16", "by 1722"]
  ]],
  ["Cantatas", "song", "", [
    ["amants", "Les amants trahis", "RCT 22", "c. 1720"],
    ["aquilon", "Aquilon et Orithie", "RCT 23", "1715–20"],
    ["berger", "Le berger fidèle", "RCT 24", "1728"],
    ["saintlouis", "Cantate pour le jour de la Saint Louis", "RCT 25", "1740"],
    ["impatience", "L'impatience", "RCT 26", "1715–20"],
    ["orphee", "Orphée", "RCT 27", "1715–20"],
    ["thetis", "Thétis", "RCT 28", "1715–20"]
  ]],
  ["Songs and canons", "song", "", [
    ["canons", "Seven canons", "RCT 17–20bis", "1719–22", "chor", "fugue"],
    ["airs", "Four airs (including “Un Bourbon ouvre sa carrière”)", "RCT 21.1–21.4", "1707–63"]
  ]],
  ["Incidental music for the Paris fairs", "orch", "", [
    ["endriague", "L'endriague", "RCT 36", "1723"],
    ["enrolement", "L'enrôlement d'Arlequin", "RCT 37", "1726"],
    ["robe", "La robe de dissension, ou Le faux prodige", "RCT 55", "1726"],
    ["rose", "La rose, ou Les jardins de l'Hymen", "RCT 55bis", "1744"]
  ]]
]);
