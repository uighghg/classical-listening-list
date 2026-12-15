// William Byrd: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_William_Byrd
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Keyboard catalogue numbers are BK (Musica Britannica keyboard numbering) where the source gives them; "" otherwise.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "mass4") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("byrd", [
  ["Masses", "chor", "sacred", [
    ["mass3", "Mass for Three Voices", "", "c. 1593–4"],
    ["mass4", "Mass for Four Voices", "", "c. 1592"],
    ["mass5", "Mass for Five Voices", "", "c. 1595"]
  ]],
  ["Latin motets", "chor", "sacred", [
    ["emendemus", "Emendemus in melius (Cantiones sacrae, 1575)", "", "1575"],
    ["liberame", "Libera me Domine de morte aeterna (Cantiones sacrae, 1575)", "", "1575", "", "lament"],
    ["diliges", "Diliges Dominum, canon for eight voices (Cantiones sacrae, 1575)", "", "1575", "", "fugue"],
    ["vigilate", "Vigilate (Cantiones sacrae I)", "", "1589"],
    ["neirascaris", "Ne irascaris Domine – Civitas sancti tui (Cantiones sacrae I)", "", "1589"],
    ["laetentur", "Laetentur coeli – Orietur in diebus (Cantiones sacrae I)", "", "1589"],
    ["salvereg", "Salve Regina – Et Jesum (Cantiones sacrae II)", "", "1591"],
    ["laudibus", "Laudibus in sanctis – Magnificum Domini – Hunc arguta (Cantiones sacrae II)", "", "1591"],
    ["infelix", "Infelix ego (Cantiones sacrae II)", "", "1591"],
    ["byrdmiserere", "Miserere mei Deus (Cantiones sacrae II)", "", "1591"],
    ["haecdies", "Haec dies (Cantiones sacrae II)", "", "1591"],
    ["quomodo", "Quomodo cantabimus, for eight voices", "", ""],
    ["inexitu", "In exitu Israel (with John Sheppard and William Mundy)", "", ""]
  ]],
  ["Propers and motets (Gradualia)", "chor", "sacred", [
    ["rorate", "Rorate caeli desuper (Gradualia I, Lady Mass in Advent)", "", "1605"],
    ["avemaria", "Ave Maria (Gradualia I)", "", "1605"],
    ["gaudeamus", "Gaudeamus omnes (Gradualia I)", "", "1605"],
    ["justorum", "Justorum animae (Gradualia I)", "", "1605"],
    ["ave", "Ave verum corpus", "", "1605"],
    ["osacrum", "O sacrum convivium (Gradualia I)", "", "1605"],
    ["turbarum", "Passio Domini secundum Johannem (Turbarum voces, Gradualia I)", "", "1605"],
    ["puernatus", "Puer natus est nobis (Gradualia II)", "", "1607"],
    ["hodie", "Hodie Christus natus est (Gradualia II)", "", "1607"],
    ["victimae", "Victimae paschali (Gradualia II)", "", "1607"],
    ["tuespetrus", "Tu es Petrus (Gradualia II)", "", "1607"]
  ]],
  ["Keyboard pieces", "key", "", [
    ["nevell", "My Ladye Nevells Booke", "", "1591"],
    ["bells", "The Bells", "", "c. 1590"],
    ["nevellground", "My Ladye Nevells Grownde", "BK 57", "1591", "", "variations"],
    ["battell", "The Battell", "BK 94", "1591", "", "programme"],
    ["victorie", "The Galliarde for the Victorie", "BK 95", "1591", "", "renaissancedance"],
    ["huntsup", "The Huntes upp", "BK 40", "1591", "", "variations folk"],
    ["woodswild", "Will Yow Walke the Woods soe Wylde", "BK 85", "1591", "", "variations folk"],
    ["walsingham", "Have with Yow to Walsingame", "BK 8", "1591", "", "variations folk"],
    ["carman", "The Carmans Whistle", "BK 36", "1591", "", "variations folk"],
    ["hughashton", "Hughe Ashtons Grownde", "BK 20", "1591", "", "variations"],
    ["utremi", "Ut Re Mi Fa Sol La", "BK 64", "1591"],
    ["pavian1", "The Firste Pavian and Galliarde", "BK 29", "1591", "", "renaissancedance"],
    ["salisbury", "Pavan and Galliard “The Earle of Salisbury” (Parthenia)", "", "", "", "renaissancedance"],
    ["sellinger", "Sellinger's Round", "", "", "", "variations folk"]
  ]],
  ["Services and anthems", "chor", "sacred", [
    ["greatservice", "Great Service, for ten voices", "", ""],
    ["shortservice", "Short Service (“First Service”)", "", ""],
    ["secondservice", "Second Service", "", ""],
    ["singjoyfully", "Sing joyfully", "", ""],
    ["prevent", "Prevent us, O Lord", "", ""],
    ["christrising", "Christ rising again – Christ is risen again (Songs of sundrie natures)", "", "1589"],
    ["thisday", "This day Christ was born (Psalmes, songs, and sonnets)", "", "1611"],
    ["singwe", "Sing we merrily unto God – Blow up the trumpet (Psalmes, songs, and sonnets)", "", "1611"]
  ]],
  ["Songs and consort songs", "song", "", [
    ["muses", "Ye Sacred Muses (Elegy on Tallis)", "", "1585"],
    ["lulla", "Lulla, lullaby (Psalmes, sonnets, and songs of sadness and pietie)", "", "1588", "", "sacred"],
    ["amaryllis", "Though Amaryllis dance in green (Psalmes, sonnets, and songs of sadness and pietie)", "", "1588"],
    ["cometome", "Come to me, grief, for ever (funeral song for Sir Philip Sidney)", "", "1588", "", "lament"],
    ["rarebreast", "O that most rare breast (funeral song for Sir Philip Sidney)", "", "1588", "", "lament"],
    ["nightingale", "The nightingale (Songs of sundrie natures)", "", "1589", "", "nature"],
    ["merrymay", "This sweet and merry month of May, for six voices", "", "1590"],
    ["orpheus", "Come, woeful Orpheus (Psalmes, songs, and sonnets)", "", "1611"],
    ["littledog", "My mistress had a little dog", "", ""]
  ]],
  ["Consort works", "cham", "", [
    ["browning", "Browning, for five viols", "", "", "", "variations folk"],
    ["fantasia2in1", "Fantasia for five viols (“Two parts in one”)", "", "", "", "fugue"],
    ["preludeground", "Prelude and Ground, for five viols", "", "", "", "variations"],
    ["pavangalliard6", "Pavan and Galliard, for six viols", "", "", "", "renaissancedance"],
    ["fantasias3", "Three Fantasias, for three viols", "", ""],
    ["fantasias6", "Two Fantasias, for six viols", "", ""]
  ]]
]);
