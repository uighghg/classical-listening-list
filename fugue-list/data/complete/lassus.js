// Orlande de Lassus: works list. Source: https://en.wikipedia.org/wiki/Orlando_di_Lasso , https://de.wikipedia.org/wiki/Orlando_di_Lasso , https://fr.wikipedia.org/wiki/Roland_de_Lassus , https://imslp.org/wiki/Category:Lassus,_Orlande_de (first 200 titles only)
// Not complete: a selection of notable works and sets (out of about 2,000), plus every curated work filed under its heading.
// Lassus's works have no catalogue numbers in the sources, so that field is "" except where IMSLP gives an LV (Lasso-Verzeichnis) number.
// Years are the sources' dates (composition, or first publication where that is all they give); "" where they give none.
// Not listed: the 100+ Magnificats, about 175 Italian madrigals and villanellas, the responsories, hymns and litanies, which the sources name only by genre.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "lagrime") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("lassus", [
  ["Masses", "chor", "sacred", [
    ["entre", "Missa Entre vous filles", "", "1581"],
    ["osculetur", "Missa Osculetur me, for eight voices", "", ""],
    ["venatorum", "Missa venatorum (“Hunter's Mass”)", "", ""],
    ["amfitrit", "Missa Bell'Amfitrit'altera, for eight voices", "", ""],
    ["requiem4", "Missa pro defunctis (Requiem), for four voices", "", "", "", "lament"],
    ["requiem5", "Missa pro defunctis (Requiem), for five voices", "", "", "", "lament"]
  ]],
  ["Motets", "chor", "sacred", [
    ["tristis", "Tristis est anima mea", "", "1565"],
    ["timor", "Timor et tremor", "", ""],
    ["musica", "Musica Dei donum optimi", "", ""],
    ["inhora", "In hora ultima", "", ""],
    ["osculeturmotet", "Osculetur me", "", ""],
    ["superflumina", "Super flumina Babylonis, for five voices", "", ""]
  ]],
  ["Spiritual madrigals", "chor", "sacred", [
    ["lagrime", "Lagrime di San Pietro", "", "1594"]
  ]],
  ["Motet cycles and psalm settings", "chor", "sacred", [
    ["sibyl", "Prophetiae Sibyllarum", "", "c. 1550"],
    ["penitential", "Psalmi Davidis poenitentiales (Seven Penitential Psalms)", "", "c. 1559–70"],
    ["job", "Sacrae lectiones ex propheta Job (Lessons from Job)", "", "c. 1556–59", "", "lament"],
    ["teutsche", "Teutsche Psalmen, for three voices (with Rudolph di Lasso)", "", "1588"]
  ]],
  ["Passions and Lamentations", "chor", "sacred", [
    ["matthew", "St Matthew Passion", "", ""],
    ["mark", "St Mark Passion", "", ""],
    ["luke", "St Luke Passion", "", ""],
    ["john", "St John Passion", "", ""],
    ["lamentations", "Lamentationes Hieremiae prophetae (Lamentations of Jeremiah), for five voices", "LV 815–823", "", "", "lament"]
  ]],
  ["Chansons", "song", "", [
    ["susanne", "Susanne un jour", "", ""],
    ["bonjour", "Bonjour mon cœur", "LV 167", ""],
    ["moncoeur", "Mon cœur se recommande à vous", "", ""],
    ["nuict", "La nuict froide et sombre", "", "1576", "", "nature"],
    ["quandmon", "Quand mon mari vient de dehors", "", ""],
    ["religieuse", "Il estoit une religieuse", "", ""],
    ["foulon", "Un jour vis un foulon qui fouloit (“Monsieur Mingo”)", "", ""],
    ["ovin", "O vin en vigne", "", "1576", "", "folk"]
  ]],
  ["Madrigals and villanellas", "song", "", [
    ["madrigals4", "Fourth Book of Madrigals, for five voices", "", "1567"],
    ["matona", "Matona mia cara", "", "1581"],
    ["echo", "O là, o che bon eccho (“Echo Song”)", "", ""],
    ["chichilichi", "Chi chi li chi (“Cucurucù”)", "LV 670", ""],
    ["occhi", "O occhi manza mia", "", ""]
  ]],
  ["German lieder", "song", "", [
    ["auditenova", "Audite nova (“Der Bauer von Eselskirchen”)", "LV 483", "1573"],
    ["meidlein", "Ich weiß mir ein Meidlein hübsch und fein", "", ""],
    ["immayen", "Im Mayen hört man die Hanen kreen", "", ""],
    ["gnad", "Die Gnad kombt oben her, for twelve voices", "", ""]
  ]]
]);
