// Alban Berg: works list. Source: https://en.wikipedia.org/wiki/List_of_compositions_by_Alban_Berg
// The page calls itself incomplete and has no genre headings; the headings here follow its navbox (operas, orchestral
// works, chamber music, piano music, vocal music). Catalogue numbers are Berg's opus numbers as the page gives them;
// other works have none. Years follow the page; where it gives none (the Wozzeck fragments, the Lulu Suite, the early
// piano music) the year is left blank.
// One entry per work. The Seven Early Songs and the Four Songs, Op. 2 are listed song by song; the song titles inside
// these sets are not on the page and come from the published scores. The Altenberg Lieder, Op. 4 (a cycle whose last
// song draws on the earlier ones) and the Four Pieces, Op. 5 stay single entries, as do the two volumes of Jugendlieder
// (23 songs each, published 1985) and the published collection Frühe Klaviermusik, whose contents the page does not list.
// Left out: the Adagio for violin, clarinet and piano (Berg's own arrangement of the second movement of the Chamber
// Concerto) and the orchestral version of the Seven Early Songs (1928); Berg's vocal scores of works by Schreker and
// Schoenberg (Der ferne Klang, Gurre-Lieder, Litanei and Entrückung), which are piano reductions of other composers' works.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "wozzeck") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
COMPLETE("berg", [
  ["Operas", "opera", "opera", [
    ["wozzeck", "Wozzeck", "Op. 7", "1914–22"],
    ["lulu", "Lulu", "", "1929–35"]
  ]],
  ["Orchestral works", "orch", "", [
    ["op6", "Three Pieces for Orchestra", "Op. 6", "1914–15"],
    ["lulusuite", "Lulu Suite (Symphonic Pieces from the opera Lulu), with soprano", "", "", "", "opera"],
    ["wozzeckfrag", "Drei Bruchstücke aus Wozzeck (Three Fragments from Wozzeck), for soprano and orchestra", "", "", "", "opera"],
    ["lyricorch", "Three Movements from the Lyric Suite, for string orchestra", "", "1928", "", "programme"],
    ["passacaglia", "Symphony and Passacaglia (fragment)", "", "1913", "", "variations"]
  ]],
  ["Concertos", "conc", "", [
    ["vc", "Violin Concerto (“To the memory of an angel”)", "", "1935"],
    ["kammerkonzert", "Kammerkonzert (Chamber Concerto) for piano, violin and 13 wind instruments", "", "1923–25"]
  ]],
  ["Orchestral songs", "song", "", [
    ["op4", "Altenberg Lieder (Five Orchestral Songs on Picture-Postcard Texts by Peter Altenberg)", "Op. 4", "1912"],
    ["wein", "Der Wein (Wine), concert aria for soprano and orchestra", "", "1929"]
  ]],
  ["Chamber music", "cham", "", [
    ["lyric", "Lyric Suite", "", "1925–26"],
    ["op3", "String Quartet", "Op. 3", "1910"],
    ["op5", "Four Pieces for Clarinet and Piano", "Op. 5", "1913"]
  ]],
  ["Piano works", "key", "", [
    ["sonata", "Piano Sonata", "Op. 1", "1907–08"],
    ["variations", "Twelve Variations on an Original Theme in C major", "", "1908", "", "variations"],
    ["fruheklavier", "Frühe Klaviermusik (Early Piano Music), published collection", "", ""]
  ]],
  ["Songs", "song", "", [
    ["op2n1", "Schlafen, schlafen, nichts als schlafen (from Four Songs)", "Op. 2 No. 1", "1909–10"],
    ["op2n2", "Schlafend trägt man mich in mein Heimatland (from Four Songs)", "Op. 2 No. 2", "1909–10"],
    ["op2n3", "Nun ich der Riesen Stärksten überwand (from Four Songs)", "Op. 2 No. 3", "1909–10"],
    ["op2n4", "Warm die Lüfte (from Four Songs)", "Op. 2 No. 4", "1909–10"],
    ["nacht", "Nacht (from Seven Early Songs)", "", "1905–08", "", "nature"],
    ["schilflied", "Schilflied (from Seven Early Songs)", "", "1905–08", "", "nature"],
    ["nachtigall", "Die Nachtigall (from Seven Early Songs)", "", "1905–08", "", "nature"],
    ["traumgekront", "Traumgekrönt (from Seven Early Songs)", "", "1905–08"],
    ["imzimmer", "Im Zimmer (from Seven Early Songs)", "", "1905–08"],
    ["liebesode", "Liebesode (from Seven Early Songs)", "", "1905–08"],
    ["sommertage", "Sommertage (from Seven Early Songs)", "", "1905–08", "", "nature"],
    ["schliesse1", "Schliesse mir die Augen beide (first setting)", "", "1907"],
    ["schliesse2", "Schliesse mir die Augen beide (second setting)", "", "1925"],
    ["leukon", "An Leukon", "", "1907–08"],
    ["jugend1", "Jugendlieder, Vol. 1 (23 songs)", "", "1901–04"],
    ["jugend2", "Jugendlieder, Vol. 2 (23 songs)", "", "1904–08"]
  ]],
  ["Canons", "chor", "fugue", [
    ["frankfurt", "Alban Berg an das Frankfurter Opernhaus, canon for four voices", "", "1930"]
  ]],
  ["Arrangements", "cham", "", [
    ["weinweib", "Wein, Weib und Gesang (Wine, Women and Song), waltz, Op. 333 (Johann Strauss II), arrangement for string quartet, piano and harmonium", "", "1921", "", "waltz"]
  ]]
]);
