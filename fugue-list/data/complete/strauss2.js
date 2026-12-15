// Johann Strauss II: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Johann_Strauss_II
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "danube") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// Catalogue numbers are opus numbers; "" means the work has none. Operetta years are premiere years as the source gives them.
// Stage works, marches and quadrilles follow the source in full. Strauss wrote about 150 waltzes and 130 polkas:
// only the best-known are listed here, one entry each.
COMPLETE("strauss2", [
  ["Waltzes", "orch", "waltz", [
    ["erstergedanke", "Erster Gedanke (First Thought)", "", "1831"],
    ["op1", "Sinngedichte (Epigrams)", "Op. 1", "1844"],
    ["op4", "Gunstwerber (Wooers of Favour)", "Op. 4", "1844"],
    ["op15", "Sträußchen (Bouquets)", "Op. 15", "1846"],
    ["op50", "Klänge aus der Walachei (Echoes from Walachia)", "Op. 50", "1850", "", "folk"],
    ["op73", "Frohsinns-Spenden (Gifts of Cheerfulness)", "Op. 73", "1850"],
    ["op74", "Lava-Ströme (Streams of Lava)", "Op. 74", "1850"],
    ["op114", "Liebeslieder (Lovesongs)", "Op. 114", "1852"],
    ["op125", "Phönix-Schwingen (Wings of the Phoenix)", "Op. 125", "1853"],
    ["op157", "Nachtfalter (Moths)", "Op. 157", "1855"],
    ["op167", "Man lebt nur einmal! (You Only Live Once!)", "Op. 167", "1855"],
    ["op210", "Abschied von St. Petersburg (Farewell to Saint Petersburg)", "Op. 210", "1858"],
    ["op234", "Accelerationen (Accelerations)", "Op. 234", "1860"],
    ["op235", "Immer heiterer (More and More Cheerful)", "Op. 235", "1860"],
    ["op247", "Grillenbanner (Banisher of Gloom)", "Op. 247", "1861"],
    ["op279", "Morgenblätter (Morning Journals)", "Op. 279", "1863"],
    ["op292", "Aus den Bergen (From the Mountains)", "Op. 292", "1864", "", "nature"],
    ["op307", "Wiener Bonbons (Viennese Sweets)", "Op. 307", "1866"],
    ["danube", "The Blue Danube", "Op. 314", "1867"],
    ["op316", "Künstlerleben (Artists' Life)", "Op. 316", "1867"],
    ["woods", "Tales from the Vienna Woods", "Op. 325", "1868"],
    ["op333", "Wein, Weib und Gesang (Wine, Women and Song)", "Op. 333", "1869"],
    ["op340", "Freuet euch des Lebens (Enjoy Life)", "Op. 340", "1870"],
    ["op342", "Neu Wien (New Vienna)", "Op. 342", "1870"],
    ["op346", "Tausend und eine Nacht (Thousand and One Nights)", "Op. 346", "1871", "", "opera"],
    ["op354", "Wiener Blut (Viennese Blood)", "Op. 354", "1873"],
    ["op364", "Wo die Zitronen blühen (Where the Lemons Blossom)", "Op. 364", "1874"],
    ["op367", "Du und du (on themes from Die Fledermaus)", "Op. 367", "1874", "", "opera"],
    ["op375", "O schöner Mai! (Oh Lovely May!)", "Op. 375", "1877", "", "nature"],
    ["op388", "Rosen aus dem Süden (Roses from the South)", "Op. 388", "1880", "", "opera"],
    ["op400", "Kuss-Walzer (Kiss Waltz)", "Op. 400", "1881", "", "opera"],
    ["op410", "Frühlingsstimmen (Voices of Spring)", "Op. 410", "1882–83", "", "nature"],
    ["op411", "Lagunen-Walzer (Lagoon Waltz)", "Op. 411", "1883", "", "opera"],
    ["op418", "Schatz-Walzer (Treasure Waltz)", "Op. 418", "1885", "", "opera"],
    ["op423", "Wiener Frauen (Viennese Ladies)", "Op. 423", "1886"],
    ["op427", "Donauweibchen (Danube Maiden)", "Op. 427", "1887"],
    ["emperor", "Emperor Waltz", "Op. 437", "1889"],
    ["op443", "Seid umschlungen, Millionen! (Be Embraced, You Millions!)", "Op. 443", "1892"],
    ["op453", "Hochzeitsreigen (Wedding Dance)", "Op. 453", "1893"],
    ["op461", "Gartenlaube (Garden Leaves)", "Op. 461", "1894"],
    ["op463", "Trau, schau, wem! (Take Care in Whom You Trust!)", "Op. 463", "1895", "", "opera"],
    ["tauben", "Tauben-Walzer", "Op. posth.", "1901"],
    ["autograph", "Autograph Waltzes", "", "1872"],
    ["farewellamerica", "Farewell to America", "", "1872"]
  ]],
  ["Operettas", "opera", "opera", [
    ["indigo", "Indigo und die vierzig Räuber", "", "1871"],
    ["karneval", "Der Karneval in Rom", "", "1873"],
    ["fledermaus", "Die Fledermaus", "", "1874"],
    ["cagliostro", "Cagliostro in Wien", "", "1875"],
    ["methusalem", "Prinz Methusalem", "", "1877"],
    ["blindekuh", "Blindekuh", "", "1878"],
    ["spitzentuch", "Das Spitzentuch der Königin", "", "1880"],
    ["lustigekrieg", "Der lustige Krieg", "", "1881"],
    ["nachtvenedig", "Eine Nacht in Venedig", "", "1883"],
    ["zigeunerbaron", "Der Zigeunerbaron", "", "1885"],
    ["simplicius", "Simplicius", "", "1887"],
    ["waldmeister", "Waldmeister", "", "1895"],
    ["gottin", "Die Göttin der Vernunft", "", "1897"],
    ["wienerblutop", "Wiener Blut (pastiche arranged by Adolf Müller)", "", "1899"],
    ["casanova", "Casanova (pastiche arranged by Ralph Benatzky)", "", "1928"],
    ["walzerauswien", "Walzer aus Wien (pastiche arranged by Erich Korngold and Julius Bittner)", "", "1930"]
  ]],
  ["Polkas and galops", "orch", "polka", [
    ["op3", "Herzenslust (Heart's Content)", "Op. 3", "1844"],
    ["op13", "Czechen-Polka (Czech Polka)", "Op. 13", "1845", "", "folk"],
    ["op43", "Explosions-Polka", "Op. 43", ""],
    ["op117", "Annen-Polka (Anna Polka)", "Op. 117", "1852"],
    ["op211", "Champagner-Polka", "Op. 211", "1858"],
    ["tritsch", "Tritsch-Tratsch-Polka", "Op. 214", "1858"],
    ["op257", "Perpetuum mobile", "Op. 257", "1861"],
    ["op269", "Demolirer-Polka (Demolition Men)", "Op. 269", "1862"],
    ["op281", "Vergnügungszug (Journey Train)", "Op. 281", "1864", "", "programme"],
    ["op319", "Leichtes Blut", "Op. 319", "1867"],
    ["op324", "Unter Donner und Blitz (Thunder and Lightning)", "Op. 324", "1868", "", "nature"],
    ["op332", "Éljen a Magyar! (Long Live the Magyar!)", "Op. 332", "", "", "folk"],
    ["op336", "Im Krapfenwald'l (In Krapfen's Woods)", "Op. 336", "1869"],
    ["pizzicato", "Pizzicato-Polka (with Josef Strauss)", "", "1869"],
    ["op362", "Fledermaus-Polka", "Op. 362", "1874", "", "opera"],
    ["op365", "Tik-Tak-Polka (on themes from Die Fledermaus)", "Op. 365", "1874", "", "opera"],
    ["op373", "Auf der Jagd", "Op. 373", "1875", "", "programme"],
    ["op378", "Banditen-Galopp (Bandits' Galop)", "Op. 378", "1877"],
    ["op449", "Neue Pizzicato-Polka (New Pizzicato Polka)", "Op. 449", ""]
  ]],
  ["Marches", "orch", "", [
    ["op54", "Revolutions-Marsch", "Op. 54", "1848"],
    ["op56", "Studenten-Marsch (Students' March)", "Op. 56", "1848"],
    ["op289", "Persischer Marsch (Persian March)", "Op. 289", "1864", "", "folk"],
    ["op335", "Egyptischer Marsch (Egyptian March)", "Op. 335", "1869", "", "folk"],
    ["op349", "Indigo-Marsch (on themes from Indigo und die vierzig Räuber)", "Op. 349", "1871", "", "opera"],
    ["op353", "Russische Marsch-Fantasie (Russian March-Fantasy)", "Op. 353", "1872", "", "folk"],
    ["op371", "Hoch Österreich! (Hail Austria!, on themes from Cagliostro in Wien)", "Op. 371", "", "", "opera"],
    ["op396", "Jubelfest (Jubilee Festival)", "Op. 396", "1881"],
    ["op406", "Matador (on themes from Das Spitzentuch der Königin)", "Op. 406", "1883", "", "opera"],
    ["op426", "Russischer Marsch (Russian March)", "Op. 426", "1886", "", "folk"],
    ["op433", "Spanischer Marsch (Spanish March)", "Op. 433", "1888", "", "folk"],
    ["op470", "Deutschmeister-Jubiläums-Marsch", "Op. 470", "1896"],
    ["op478", "Auf's Korn! (Take Aim!)", "Op. 478", "1898"],
    ["fjmarsch", "Kaiser-Franz-Joseph-Jubiläums-Marsch", "", ""]
  ]],
  ["Quadrilles", "orch", "dance", [
    ["op2", "Debut-Quadrille", "Op. 2", "1844"],
    ["op37", "Wilhelminen-Quadrille", "Op. 37", "1847"],
    ["op63", "Sans-Souci-Quadrille (Carefree)", "Op. 63", "1849"],
    ["op71", "Künstler-Quadrille (Artists' Quadrille)", "Op. 71", "1850"],
    ["op199", "Le beau monde (Fashionable Society)", "Op. 199", "1857"],
    ["op201", "Künstler-Quadrille (Artists' Quadrille)", "Op. 201", "1858"],
    ["op224", "Dinorah-Quadrille (after motifs from Meyerbeer's Dinorah)", "Op. 224", "", "", "opera"],
    ["op344", "Indigo-Quadrille", "Op. 344", "1871", "", "opera"],
    ["op363", "Fledermaus-Quadrille", "Op. 363", "1874", "", "opera"],
    ["op369", "Cagliostro-Quadrille", "Op. 369", "1875", "", "opera"]
  ]],
  ["Operetta overtures and excerpts", "orch", "opera", [
    ["fledermausov", "Die Fledermaus: Overture", "", "1874"],
    ["zigeunerbaronov", "Der Zigeunerbaron: Overture", "", "1885"],
    ["pazmancsardas", "Ritter Pázmán: Csárdás", "", "1892", "", "hungarian"]
  ]],
  ["Opera", "opera", "opera", [
    ["pazman", "Ritter Pázmán (comic opera)", "", "1892"]
  ]],
  ["Ballet", "orch", "ballet", [
    ["aschenbrodel", "Aschenbrödel (Cinderella)", "", "1899"]
  ]],
  ["Symphonic poems", "orch", "programme", [
    ["traumbild1", "Traumbild I (Dream Image)", "", "1896"]
  ]]
]);
