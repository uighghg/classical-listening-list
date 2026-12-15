// Josquin des Prez: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Josquin_des_Prez
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Josquin's works have no catalogue numbers, so that field is "" throughout. Years are the source's dates; "" where it gives none.
// Works the source marks as doubtful are left out (the curated "El grillo" and "Mille regretz" are only filed here).
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "pange") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("josquin", [
  ["Masses", "chor", "sacred", [
    ["pange", "Missa Pange lingua", "", "c. 1515"],
    ["homme", "Missa L'homme armé super voces musicales", "", "c. 1490s"],
    ["sextitoni", "Missa L'homme armé sexti toni", "", "c. 1480s"],
    ["baudichon", "Missa L'ami Baudichon", "", "early 1480s"],
    ["dungaultre", "Missa D'ung aultre amer", "", "c. 1483–89"],
    ["fortuna", "Missa Fortuna desperata", "", "c. 1489–94"],
    ["lasolfa", "Missa La sol fa re mi", "", "c. 1495"],
    ["avemaris", "Missa Ave maris stella", "", "c. 1500"],
    ["gaudeamus", "Missa Gaudeamus", "", "c. 1500"],
    ["hercules", "Missa Hercules dux Ferrarie", "", "1503–04"],
    ["malheur", "Missa Malheur me bat", "", "1503–04"],
    ["beata", "Missa De beata Virgine", "", ""],
    ["faisant", "Missa Faisant regretz", "", ""],
    ["sinenomine", "Missa Sine nomine", "", "", "", "fugue"]
  ]],
  ["Motets", "chor", "sacred", [
    ["avemaria", "Ave Maria… virgo serena", "", "c. 1485"],
    ["miserere", "Miserere mei, Deus", "", "c. 1503"],
    ["magnificat", "Magnificat tertii toni", "", "before 1490"],
    ["aveverum", "Ave verum corpus", "", "c. 1500"],
    ["benedicta", "Benedicta es, caelorum regina", "", ""],
    ["praeter", "Praeter rerum seriem", "", ""],
    ["stabat", "Stabat mater", "", "c. 1500"],
    ["inviolata", "Inviolata, integra et casta es Maria", "", "", "", "fugue"],
    ["illibata", "Illibata Dei virgo nutrix", "", ""],
    ["salve5", "Salve regina (five voices)", "", ""],
    ["alma", "Alma redemptoris mater/Ave regina celorum", "", ""],
    ["ovirgo", "O virgo prudentissima", "", ""],
    ["virgosalutiferi", "Virgo salutiferi/Ave Maria", "", "1503–04"],
    ["paternoster", "Pater noster–Ave Maria", "", ""],
    ["huc", "Huc me sydereo descendere jussit Olympo", "", "c. 1500"],
    ["utphebi", "Ut Phebi radiis", "", "c. 1500"],
    ["memor", "Memor esto verbi tui", "", "c. 1500"],
    ["liber", "Liber generationis Jesu Christi", "", "c. 1500"],
    ["admirabile", "O admirabile commercium (antiphon cycle)", "", "c. 1500"],
    ["vultum", "Vultum tuum deprecabuntur (motet cycle)", "", ""],
    ["quivelatus", "Qui velatus facie fuisti (Passion cycle)", "", ""],
    ["tusolus", "Tu solus qui facis mirabilia", "", ""],
    ["inexitu", "In exitu Israel de Egypto", "", ""],
    ["inprincipio", "In principio erat verbum", "", ""],
    ["quihabitat", "Qui habitat in adiutorio altissimi", "", ""],
    ["missus", "Missus est Gabriel angelus", "", ""],
    ["victime", "Victime paschali laudes", "", ""]
  ]],
  ["Song-motets", "chor", "sacred", [
    ["nymphes", "Nymphes des bois (Déploration sur la mort d'Ockeghem)", "", "1497"],
    ["nimphesnappees", "Nimphes, nappées/Circumdederunt me", "", ""],
    ["pauper", "Ce povre mendiant/Pauper sum ego", "", ""]
  ]],
  ["Songs", "song", "", [
    ["grillo", "El grillo", "", "c. 1500"],
    ["mille", "Mille regretz", "", "c. 1520"],
    ["scaramella", "Scaramella va alla guerra", "", "", "", "folk"],
    ["plusnulz", "Plus nulz regretz", "", "c. 1508"],
    ["faulte", "Faulte d'argent", "", ""],
    ["petite", "Petite camusette", "", ""],
    ["adieu", "Adieu mes amours", "", ""],
    ["baisiez", "Baisiez moy", "", ""],
    ["bergerette", "Bergerette savoyenne", "", "", "", "folk"],
    ["mousque", "Une mousque de Biscaye", "", "", "", "folk"],
    ["parfons", "Parfons regretz", "", ""],
    ["plusieurs", "Plusieurs regretz", "", ""],
    ["regretz", "Regretz sans fin", "", ""],
    ["plaine", "Plaine de dueil", "", ""],
    ["douleur", "Douleur me bat", "", ""],
    ["cueur", "Cueur langoreulx", "", ""],
    ["incessament", "Incessament livré suis à martire", "", ""],
    ["vouslarez", "Vous l'arez, s'il vous plaist", "", ""]
  ]],
  ["Instrumental pieces", "cham", "", [
    ["bernardina", "La Bernardina", "", ""],
    ["fantazies", "Ile fantazies de Joskin", "", ""],
    ["vivelroy", "Vive le roy", "", ""]
  ]]
]);
