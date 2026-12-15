// Alessandro Scarlatti: works list. Source: https://en.wikipedia.org/wiki/List_of_operas_by_Alessandro_Scarlatti (operas, première years); https://en.wikipedia.org/wiki/Alessandro_Scarlatti (oratorios, Mass, serenata, arias)
// Not complete: a selection of notable works and sets, plus every curated work filed under its heading.
// Format: COMPLETE(composerId, [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])
// An entry whose id matches a curated work (e.g. "omicidio") files that work under the heading instead of adding a row.
// Entry tags add to the group's tags; "-tag" removes one.
// The sources give no catalogue numbers, so that column is blank. Opera years are première years.
// About thirty minor operas on the source list are left out, as are the 500-odd chamber cantatas, which the sources do not name.
// Il Sedecia, La Gloria di Primavera, Il giardino di amore, Su le sponde del Tebro, the Christmas cantata and Sento nel core
// are not named on the source pages; they are well-known works, listed without year.
COMPLETE("ascarlatti", [
  ["Operas", "opera", "opera", [
    ["equivoci", "Gli equivoci nel sembiante", "", "1679"],
    ["honesta", "L'honestà negli amori", "", "1680"],
    ["tuttoilmal", "Tutto il mal non vien per nuocere (revised as Dal male il bene)", "", "1681"],
    ["pompeo", "Il Pompeo", "", "1683"],
    ["statira", "La Statira", "", "1690"],
    ["rosaura", "Gli equivoci in amore overo La Rosaura", "", "1690"],
    ["teodora", "La Teodora augusta", "", "1692"],
    ["pirro", "Pirro e Demetrio", "", "1694"],
    ["puppieno", "Massimo Puppieno", "", "1695"],
    ["didone", "La Didone delirante", "", "1696"],
    ["decemviri", "La caduta de' Decemviri", "", "1697"],
    ["prigioniero", "Il prigioniero fortunato", "", "1698"],
    ["donnafedele", "La donna ancora è fedele", "", "1698"],
    ["eraclea", "L'Eraclea", "", "1700"],
    ["gracco", "Tito Sempronio Gracco", "", "1702"],
    ["arminio", "Arminio", "", "1703"],
    ["luciomanlio", "Lucio Manlio l'imperioso", "", "1706"],
    ["tamerlano", "Il gran Tamerlano", "", "1706"],
    ["mitridate", "Il Mitridate Eupatore", "", "1707"],
    ["liberta", "Il trionfo della libertà", "", "1707"],
    ["teodosio", "Il Teodosio", "", "1709"],
    ["principessa", "La principessa fedele", "", "1710"],
    ["ciro", "Il Ciro", "", "1712"],
    ["scipione", "Scipione nelle Spagne", "", "1714"],
    ["amorgeneroso", "L'amor generoso", "", "1714"],
    ["tigrane", "Tigrane", "", "1715"],
    ["carlo", "Carlo re d'Allemagna", "", "1716"],
    ["virtu", "La virtù trionfante dell'odio e dell'amore", "", "1716"],
    ["telemaco", "Telemaco", "", "1718"],
    ["onore", "Il trionfo dell'onore", "", "1718"],
    ["cambise", "Cambise", "", "1719"],
    ["regolo", "Marco Attilio Regolo", "", "1719"],
    ["griselda", "Griselda", "", "1721"]
  ]],
  ["Oratorios", "chor", "sacred", [
    ["agar", "Agar et Ismaele esiliati", "", "1684"],
    ["maddalena", "La Maddalena", "", "1685"],
    ["giuditta", "La Giuditta", "", "1693"],
    ["humanita", "Humanità e Lucifero", "", "1704"],
    ["natale", "Christmas Oratorio", "", "c. 1705"],
    ["omicidio", "Cain, overo Il primo omicidio", "", "1707"],
    ["filipponeri", "San Filippo Neri", "", "1714"],
    ["sedecia", "Il Sedecia, re di Gerusalemme", "", ""],
    ["orsola", "Il martirio di Sant'Orsola", "", ""]
  ]],
  ["Masses and sacred works", "chor", "sacred", [
    ["cecilia", "Messa di Santa Cecilia", "", "1721"],
    ["stabat", "Stabat Mater", "", "", "", "lament"]
  ]],
  ["Serenatas and cantatas", "song", "", [
    ["erminia", "Erminia", "", "1723"],
    ["primavera", "La Gloria di Primavera", "", ""],
    ["giardino", "Il giardino di amore", "", ""],
    ["tebro", "Su le sponde del Tebro", "", ""],
    ["betlemme", "Cantata pastorale per la nascita di Nostro Signore (“O di Betlemme altera povertà”)", "", "", "", "sacred"]
  ]],
  ["Arias", "song", "", [
    ["giasole", "Già il sole dal Gange (aria from L'honestà negli amori)", "", "1680", "", "opera nature"],
    ["ocessate", "O cessate di piagarmi (aria from Il Pompeo)", "", "1683", "", "opera"],
    ["toglietemi", "Toglietemi la vita ancor (aria from Il Pompeo)", "", "1683", "", "opera"],
    ["violette", "Le Violette (aria from Pirro e Demetrio)", "", "1694", "", "opera nature"],
    ["seflorindo", "Se Florindo è fedele (aria from La donna ancora è fedele)", "", "1698", "", "opera"],
    ["sentonelcore", "Sento nel core", "", ""],
    ["setudella", "Se tu della mia morte", "", ""]
  ]],
  ["Orchestral works", "orch", "", [
    ["sinfonie", "Sinfonie di concerto grosso", "", ""]
  ]]
]);
