// John Dowland: works list. Source: https://en.wikipedia.org/wiki/John_Dowland
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// The source gives no catalogue numbers (no Poulton P numbers) and dates the works only by publication, so the year is the
// year of the print the piece appeared in; undated lute solos have "". Titles are given in modern spelling.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "flow") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("dowland", [
  ["Lute songs", "song", "", [
    ["unquiet", "Unquiet thoughts", "", "1597"],
    ["canshe", "Can she excuse my wrongs", "", "1597"],
    ["nowonow", "Now, O now, I needs must part (“The Frog Galliard”)", "", "1597"],
    ["complaints", "If my complaints could passions move", "", "1597"],
    ["dearifyou", "Dear, if you change", "", "1597"],
    ["comeagain", "Come again, sweet love doth now invite", "", "1597"],
    ["heavysleep", "Come, heavy sleep", "", "1597"],
    ["awaywith", "Away with these self-loving lads", "", "1597"],
    ["sawlady", "I saw my lady weep", "", "1600"],
    ["flow", "Flow, my tears", "", "1600"],
    ["sorrowstay", "Sorrow, stay", "", "1600"],
    ["fineknacks", "Fine knacks for ladies", "", "1600"],
    ["shallisue", "Shall I sue, shall I seek for grace", "", "1600"],
    ["tossnot", "Toss not my soul", "", "1600"],
    ["farewell", "Farewell, too fair", "", "1603"],
    ["timestands", "Time stands still", "", "1603"],
    ["comewhen", "Come when I call, or tarry till I come", "", "1603"],
    ["weepyou", "Weep you no more, sad fountains", "", "1603"],
    ["whatif", "What if I never speed", "", "1603"],
    ["farre", "Far from triumphing court", "", "1610"],
    ["ladyif", "Lady, if you so spite me", "", "1610"],
    ["darkness", "In darkness let me dwell", "", "1610"],
    ["disdain", "Disdain me still, that I may ever love", "", "1612"],
    ["silentnight", "From silent night, true register of moans", "", "1612"],
    ["lasso", "Lasso vita mia, mi fa morire", "", "1612"],
    ["welcome", "Welcome, black night", "", "1612"],
    ["upmerry", "Up, merry mates, to Neptune's praise", "", "1612"]
  ]],
  ["Lute pieces", "inst", "", [
    ["pavan", "Lachrimae Pavan (solo lute)", "", "c. 1596"],
    ["forlorn", "Forlorn Hope Fancy", "", ""],
    ["melancholy", "Melancholy Galliard", "", "", "", "renaissancedance"],
    ["piperpavan", "Captain Piper's Pavan", "", "", "", "renaissancedance"],
    ["smith", "Sir John Smith his Almain", "", "", "", "renaissancedance"],
    ["winter", "Mrs Winter's Jump", "", "", "", "renaissancedance"],
    ["hunsdon", "My Lady Hunsdon's Puffe", "", ""],
    ["midnight", "Mr Dowland's Midnight", "", ""],
    ["tarleton", "Tarleton's Riserrectione", "", ""],
    ["fortune", "Fortune my foe", "", "", "", "variations folk"],
    ["walsingham", "Walsingham", "", "", "", "variations folk"],
    ["gofrom", "Go from my window", "", "", "", "variations folk"],
    ["willoughby", "My Lord Willoughby's Welcome Home", "", "", "", "variations folk"],
    ["chamberlain", "My Lord Chamberlain, his Galliard, for two to play upon one lute", "", "1597", "cham", "renaissancedance"],
    ["adew", "Dowland's Adew for Master Oliver Cromwell", "", "1600"],
    ["galliardlach", "A Galliard to Lachrimae", "", "1612", "", "renaissancedance"]
  ]],
  ["Consort works", "cham", "", [
    ["lachrimae", "Lachrimae, or Seaven Teares", "", "1604"],
    ["semper", "Semper Dowland semper dolens", "", "1604", "", "renaissancedance"],
    ["umpton", "Sir Henry Umpton's Funeral", "", "1604", "", "renaissancedance lament"],
    ["denmark", "The King of Denmark's Galliard", "", "1604", "", "renaissancedance"],
    ["nichols", "Mrs Nichols' Almand", "", "1604", "", "renaissancedance"],
    ["whitehead", "Mr George Whitehead his Almand", "", "1604", "", "renaissancedance"]
  ]],
  ["Song books", "song", "", [
    ["firstbook", "The First Booke of Songes or Ayres (21 songs)", "", "1597"],
    ["secondbook", "The Second Booke of Songs or Ayres (22 songs)", "", "1600"],
    ["thirdbook", "The Third and Last Booke of Songs or Aires (21 songs)", "", "1603"],
    ["pilgrim", "A Pilgrimes Solace (22 songs)", "", "1612"]
  ]],
  ["Psalms and sacred songs", "chor", "sacred", [
    ["psalms1592", "Psalm settings for East's Whole Booke of Psalmes: Psalms 38, 100, 104, 130 and 134, and A Prayer for the Queen's Most Excellent Majesty", "", "1592"],
    ["lamentatio", "Lamentatio Henrici Noel (seven funeral psalms and hymns)", "", "1596", "", "lament"],
    ["thoumighty", "Thou mighty God", "", "1612", "song"],
    ["trembling", "In this trembling shadow cast", "", "1612", "song"]
  ]]
]);
