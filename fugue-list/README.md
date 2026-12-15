# Classical Music Listening List

This is the source for the Classical Music Listening List artifacts:

- the main page, https://claude.ai/artifact/9Gco4mmLKrdDH71Hm2cpwJ;
- the friend copy, https://claude.ai/artifact/SnAmCd3ykpzXhBhkM7eZs5.

It is built on the `listening-list` skill template.

## Genre

`genre.json` holds the name, the wording (composer / work / piece / recording / form), the eras, the forms, the complete-works groups, `sortAs`, the IMSLP score links, the star limits, the intro and footer, and the Lineage regions. Two settings shape the page: `"toHear": false` leaves the To hear bookmark out (everything not yet heard is still to hear), and `text.brand` ("Classical music") is the name in the top line. The page reads all of it at build time, so a change there needs only `node build.mjs`.

## Data

- **`data/*.js`:** the curated catalogue, one file per era.
  - Composer rows: `[id, name, short, born, died, nationality, blurb, works, searchName?]`.
  - Work rows: `[id, title, catalogue, year, form, flags, note, recordings, searchOverride?]`.
- **Flags:** space-separated words.
  - `e` marks a highlight.
  - `top` marks a starred top work, and is always paired with `e`.
  - Any category or dance key from `data/categories.json` can be added, for example `"e top fugue"` or `"polonaise folk"`.
- **Forms:** exactly one per work, describing the performing forces.
  - `orch` Orchestral, `conc` Concerto, `cham` Chamber, `key` Keyboard.
  - `inst` Solo instrument, `chor` Choral, `opera` Stage, `song` Song.
- **`data/categories.json`:** the categories (key, label, group, and the rule for when to apply it) and the dance types.
  - A work can carry any number of categories, and any dance type also puts it in Dance.
  - Apply a dance type only when the work *is* that dance or a set of them, not when one movement is.
- **`data/complete/<composerId>.js`:** complete-works lists, one per composer.
  - Format: `COMPLETE("chopin", [[heading, defaultForm, defaultTags, [[id, title, catalogue, year, form?, tags?], …]], …])`.
  - Entry tags add to the group's tags, and `-tag` removes one.
  - An entry that reuses a curated work's id files that curated work under the heading instead of adding a duplicate row.
  - Aim for about 200 entries per composer at most.
  - These entries have no notes or recordings, and they are never highlights or starred.
- **`data/ranking.json`:** the ranked top 100 composers, from Charles H. Smith's statistical ranking of 500 composers (Western Kentucky University). It holds `ids` in rank order plus the labels the rank view shows. Ranked composers count as a "big body of work".
- **`data/about/<composerId>.json`:** the work guides, `{"<workId>": {"history": "…", "listen": "…"}}`. The page shows them in the opened row as **History** and **Listening guide**, and a row with a guide says "guide". There are 102: every top work of the 21 highest-ranked composers (Bach to Dvořák). Each guide's facts were checked against the work's Wikipedia article; a piece's own saved text in the database wins over the file.
- **Stars:** up to 5 per composer with a big body of work (top 100, a complete-works file, or 30+ curated works), and up to 2 otherwise. `node build.mjs` enforces this.
- **`legacy-links.json`:** links pieces saved before the catalogue existed to catalogue works (`link` = the same work, `part` = a movement of it).

## Lineage

`lineage/` holds the data for the Lineage tab:

- **`places.json`:** `{places: {composerId: {region, born, worked}}, bridges: [...]}`. Bridges are people outside the catalogue (patrons, teachers, theorists) who carry an idea between composers.
- **`families.json`:** up to 5 colour groups for ideas.
- **`ideas.json`:** the "Follow an idea" stories. Each has a `family`, an `origin` (a catalogue work or a text) and `steps` keyed by link id.
- **`glossary.json`:** terms explained on the page. Write `[[term]]` in any Lineage text to link one.
- **`links-*.json`:** one record per idea passed on. Each record holds:
  - `from` and `to`, the `type`, the `year` and the `idea`;
  - 1–3 idea `tags`;
  - `fromPiece` and `toPiece` (a catalogue work, or `external: true` with title, year and a search query);
  - `listenFor` and `context`;
  - `confidence`, `ideaStatus`, `dispute` and `source`.

The build validates all of it. CLAUDE.md lists the research rules.

## Tools

- **`tools/settags.mjs`:** rewrites tags and stars in the curated data files from a `{ "composer.work": "tags" }` JSON file and an optional list of starred work ids.
- **`tools/dupcheck.mjs`:** lists complete-works entries that look like a curated work. It prints hints, not errors.
- **`tools/tagcheck.mjs`:** lists titles that suggest a missing tag (Requiem without Lament, Valse without Waltz), dance types the title doesn't support, and catch-all entries that aren't real pieces. It also prints hints, not errors. Clair de lune and Rossini's overtures are kept on purpose: they are heard on their own far more than as part of the larger work.
- **`tools/find.mjs`:** looks up work ids for Lineage pieces.
- **`tools/preview.mjs`:** serves a local preview.
- **`tools/digest.mjs`:** writes `../review/*.md`, four Markdown digests of the data (composers, top works, all curated works, Lineage) for a reader who can't run the page. Run it after changing data.

## Build

`node build.mjs` validates everything. It prints counts per category, dance type, complete-works file and Lineage, then writes `classical-listening-list.html` (published) and `classical-listening-list-friends.html` (the friend copy). `node build.mjs --check` validates only.

## Page

- **Look:** a printed catalogue marked with a highlighter. Ink is what the catalogue says; yellow is only ever a mark of yours (heard, scored, favourite, and the progress bars). Fonts are Literata and Instrument Sans.
- **Top line:** the name, the three tabs (Catalogue, Ratings, Lineage) and your progress: works heard, and the share of composers you have heard something by.
- **Catalogue view:**
  - An index of composers down the left follows the scroll and jumps on a click; a bar beside a name shows how much of that composer you have heard. Below 900 px wide it becomes an index button in the toolbar.
  - The toolbar stays in view: search, **Filters**, **What next** and **?** (how the page works; it opens once on a first visit), then **Top works / Highlights / All** and the eras.
  - **What next** lists works you have not heard that follow from the ones you scored highest, each with its reason: the piece on the other side of a Lineage link, the next work on an idea's path you have started, a link to or from a composer you score high, or that composer's own top works. A pick opens in the catalogue, and its link or idea opens in Lineage. **Surprise me** (a random unheard work) is the button beside it in the toolbar.
  - **Filters** holds Your pieces (Heard, Favourites), form, category, "Only what I have not heard yet" and the order. Each filter in use shows as a chip under the toolbar, with "Clear filters".
  - Each work is one line: a notehead to mark it heard, the title (heavier for a top work), the year, your score and a play button. Click the line to open it: the note, a recording to start with, more recordings and the score, your score from 1 to 10, YouTube, Spotify, Favourite and Heard.
  - Complete-works entries sit behind each composer's "Complete works" toggle, grouped by heading.
  - When a search, a category or one of Your pieces narrows the view, they appear in place: up to 60 rows per composer, then "Show more".
- **Category labels:** the labels in an open work are buttons that filter to that category, and the Category menu in Filters does the same.
- **Order** (in Filters):
  - **A–Z** (the default) is one list by surname. `genre.json` `sortAs` overrides names whose last word isn't the surname.
  - **Oldest first** and **Newest first** go era by era.
  - **Top 100 rank** lists the ranking, then everyone else A–Z.
- **Ratings:**
  - Your figures, a histogram of your scores and the heard pieces still waiting for a score.
  - "Against your average": one chart of how composers, eras, forms, categories, dance types or top works score against your overall average.
  - What stands out, **What to hear next** (the same list as the toolbar's What next), your highest and lowest, and a CSV export plus a version with a prompt for a Claude chat.
  - **Listening log:** what you marked as heard, counted per week (per month once the log is longer than half a year), then day by day with your scores. The date is the day a piece was marked, which is what the page stores.
- **Lineage:**
  - A zoomable map of composers by region and time. It opens fitted to the pane's width, and names keep their size at any zoom; where names would collide, the best-known keep their label and the rest show a dot until pointed at.
  - Links are coloured by idea family. They and the lifelines stay faint until a composer is pointed at or something is selected.
  - A reading panel per composer, with what they passed on and received. It opens over the map's right edge, so the map has the full width; the "Side panel" button docks it beside the map, and "Guide" opens the introduction.
  - The legend is folded into the map's lower left corner; its family buttons light up one family of ideas.
  - "Follow an idea" stories, ordered by when each idea started. Each idea is also a listening path: its panel says how many of its catalogue works you have heard and which comes next, and the idea buttons and the menu carry the same count (a yellow "2/8").
  - The heard layer fills the dots of the composers you have heard, and a dot grows with the number of works heard. It only reads your marks.
  - The years before 1650 are compressed (`genre.json` `lineage.yearPxBefore`), as few composers sit there.
- **Your own state:** heard, favourites, 1–10 ratings with `ratedAt`/`heardAt`, and notes. The To hear bookmark is switched off for this list (`"toHear": false`); the `queued` marks saved earlier stay in the database untouched and come back if the switch is removed. It lives in the artifact's database, collection `pieces`, not in these files. Works marked from the catalogue get document ids `c.<composer>.<work>`.
- **Spotify:**
  - The main page declares the Spotify connector (`search`, `save_to_library`).
  - The Spotify button finds the album through the viewer's Spotify and stores the match in the `spotify` collection (doc id `<workId>~<recording index>`). Without Spotify it opens a search.
  - A match is always the music itself, never a podcast episode about it. It must be an album, a track or a playlist whose name fits the work, by the composer and, when a recording is named, by that performer. If Spotify offers nothing that fits, the button opens a Spotify search instead.
  - A stored match that fails this check is ignored and looked up again at the next tap.
  - Publish with `capabilities: {db: {}, mcp: {servers: [{server: "Spotify", tools: ["search", "save_to_library"]}]}}`, or omit capabilities on a republish to keep them.
