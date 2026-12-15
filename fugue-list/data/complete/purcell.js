// Henry Purcell: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Henry_Purcell
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "dido") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("purcell", [
  ["Operas and semi-operas", "opera", "opera", [
    ["dido", "Dido and Aeneas", "Z. 626", "c. 1689"],
    ["z627", "Dioclesian (The Prophetess, or The History of Dioclesian)", "Z. 627", "1690"],
    ["arthur", "King Arthur", "Z. 628", "1691"],
    ["fairy", "The Fairy Queen", "Z. 629", "1692"],
    ["z630", "The Indian Queen", "Z. 630", "1695"],
    ["z631", "The Tempest, or The Enchanted Island (attribution doubtful)", "Z. 631", "c. 1695"],
    ["z632", "Timon of Athens", "Z. 632", "1695"]
  ]],
  ["Odes and welcome songs", "chor", "", [
    ["z323", "Come, Ye Sons of Art (Birthday Ode for Queen Mary)", "Z. 323", "1694"],
    ["z328", "Hail, Bright Cecilia (Ode for St Cecilia's Day)", "Z. 328", "1692"],
    ["z339", "Welcome to all the pleasures (Ode for St Cecilia's Day)", "Z. 339", "1683"],
    ["z329", "Laudate Ceciliam", "Z. 329", "1683", "", "sacred"],
    ["z320", "Arise, my muse (Birthday Ode for Queen Mary)", "Z. 320", "1690"],
    ["z338", "Welcome, welcome, glorious morn (Birthday Ode for Queen Mary)", "Z. 338", "1691"],
    ["z331", "Love's goddess sure was blind (Birthday Ode for Queen Mary)", "Z. 331", "1692"],
    ["z321", "Celebrate this festival (Birthday Ode for Queen Mary)", "Z. 321", "1693"],
    ["z333", "Of old, when heroes thought it base (“Yorkshire Feast Song”)", "Z. 333", "1690"],
    ["z335", "Sound the trumpet, beat the drum (Welcome Song for James II)", "Z. 335", "1687"],
    ["z342", "Who can from joy refrain? (Birthday Song for the Duke of Gloucester)", "Z. 342", "1695"]
  ]],
  ["Anthems and funeral music", "chor", "sacred", [
    ["mary", "Music for the Funeral of Queen Mary", "Z. 860", "1695"],
    ["hear", "Hear my prayer, O Lord", "Z. 15", "c. 1682"],
    ["z30", "My heart is inditing (Coronation Anthem for James II)", "Z. 30", "1685"],
    ["z49", "Rejoice in the Lord alway (“Bell Anthem”)", "Z. 49", "c. 1682–85"],
    ["z50", "Remember not, Lord, our offences", "Z. 50", "c. 1679–82"],
    ["z19", "I was glad when they said unto me", "Z. 19", "c. 1682–83"],
    ["z39", "O Lord, our governor", "Z. 39", "before 1679"],
    ["z57", "They that go down to the sea in ships", "Z. 57", ""],
    ["z135", "Jehova, quam multi sunt hostes mei", "Z. 135", ""]
  ]],
  ["Services", "chor", "sacred", [
    ["z230", "Service in B♭ major", "Z. 230", "before 1682"],
    ["z232", "Te Deum and Jubilate in D major", "Z. 232", "1694"]
  ]],
  ["Incidental music", "orch", "", [
    ["abdelazer", "Abdelazer, or The Moor's Revenge", "Z. 570", "1695"],
    ["z574", "Bonduca, or The British Heroine (with “Britons, strike home!”)", "Z. 574", "1695"],
    ["z597", "The Gordian Knot Unty'd", "Z. 597", ""],
    ["z578", "The Comical History of Don Quixote", "Z. 578", "1694–95"],
    ["z572", "Amphitryon, or The Two Sosias", "Z. 572", "1690"],
    ["z577", "Distressed Innocence, or The Princess of Persia", "Z. 577", "1694"],
    ["z606", "Theodosius, or The Force of Love", "Z. 606", "1680"],
    ["z592", "The Double Dealer", "Z. 592", "1693"],
    ["z603", "The Married Beau", "Z. 603", "1694"]
  ]],
  ["Songs", "song", "", [
    ["z583", "Music for a while (from Oedipus)", "Z. 583", "", "", "variations"],
    ["z379", "If music be the food of love", "Z. 379", "1692–95"],
    ["z585", "Sweeter than roses (from Pausanias)", "Z. 585", "1695"],
    ["z600", "Nymphs and shepherds (from The Libertine)", "Z. 600", ""],
    ["z370", "From silent shades (“Mad Bess”)", "Z. 370", ""],
    ["z405", "On the brow of Richmond Hill", "Z. 405", "1692"],
    ["z371", "The Knotting Song (“Hears not my Phyllis”)", "Z. 371", "1695"],
    ["z353", "Ah! how pleasant 'tis to love", "Z. 353", "1688"]
  ]],
  ["Sacred songs and hymns", "song", "sacred", [
    ["z193", "An Evening Hymn on a Ground (“Now that the sun hath veil'd his light”)", "Z. 193", "by 1688", "", "variations"],
    ["z196", "The Blessed Virgin's Expostulation (“Tell me, some pitying angel”)", "Z. 196", ""],
    ["z192", "Lord, what is man? (“A Divine Hymn”)", "Z. 192", ""],
    ["z134", "In guilty night (“Saul and the Witch of Endor”)", "Z. 134", ""],
    ["z109", "Miserere mei (canon 4 in 2)", "Z. 109", "by 1687", "chor", "fugue"]
  ]],
  ["Chamber music", "cham", "", [
    ["fantazias", "Fantazias for viols", "Z. 732–747", "1680"],
    ["z745", "Fantazia upon One Note in F major", "Z. 745", "1680"],
    ["chacony", "Chacony in G minor", "Z. 730", "c. 1680"],
    ["z790", "Sonatas of Three Parts (12 trio sonatas)", "Z. 790–801", "1683"],
    ["z802", "Ten Sonatas in Four Parts", "Z. 802–811", ""],
    ["z810", "Sonata in F major (“Golden Sonata”)", "Z. 810", ""],
    ["z850", "Sonata for Trumpet and Strings in D major", "Z. 850", "1694", "conc"]
  ]],
  ["Keyboard works", "key", "", [
    ["z660", "Eight Suites (A Choice Collection of Lessons)", "Z. 660–669", "1696", "", "baroquedance"],
    ["z661", "Suite No. 2 in G minor", "Z. 661", "1696", "", "baroquedance"],
    ["z646", "A New Irish Tune in G major (“Lillibullero”)", "Z. 646", "1687", "", "folk"],
    ["z655", "A New Scotch Tune in G major", "Z. 655", "1687", "", "folk"],
    ["z656", "Sefauchi's Farewell in D minor", "Z. 656", "1687"],
    ["zt678", "Trumpet Tune in C major", "ZT 678", "1696"],
    ["zt680", "Chaconne in G minor", "ZT 680", "1696", "", "variations"],
    ["zt682", "A New Ground in E minor", "ZT 682", "1687", "", "variations"]
  ]],
  ["Catches", "chor", "", [
    ["z240", "A health to the nut-brown lass", "Z. 240", "1685"],
    ["z243", "Bring the bowl and cool Nantz", "Z. 243", "1693–94"]
  ]]
]);
