# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The source of the **Classical Music Listening List**. It is a single page with three tabs (Catalogue, Ratings, Lineage) and is published as two private claude.ai artifacts:

- Main page, with the user's marks: https://claude.ai/artifact/9Gco4mmLKrdDH71Hm2cpwJ
- Friend copy, with no marks and no database: https://claude.ai/artifact/SnAmCd3ykpzXhBhkM7eZs5

The project is built on the `listening-list` skill template (`~/.claude/skills/listening-list`). `page.html`, `build.mjs` and `tools/` (apart from `tagcheck.mjs` and `digest.mjs`) are copies of the template. Everything classical lives in `genre.json`, `data/`, `lineage/` and `legacy-links.json`.

There is no package.json, no dependencies and no test suite. Everything runs as plain Node (ESM) scripts, and `node build.mjs --check` is the validation step. README.md documents the data formats; read it before editing data.

## Commands

```bash
node build.mjs                          # validate, then write classical-listening-list.html and classical-listening-list-friends.html
node build.mjs --check                  # validate only; prints counts per category, dance type, complete-works file and Lineage
node build.mjs --check --quiet          # errors only
node build.mjs --check --only=<id>      # curated data plus one data/complete/<id>.js
node tools/curated.mjs <composerId>     # list a composer's curated works (id | title | catalogue | year | form | flags)
node tools/find.mjs <id>:<regex>        # find a work id in curated + complete lists (for Lineage pieces)
node tools/tagcheck.mjs [id …]          # hints: titles that suggest a missing tag, unsupported dance types, catch-all entries
node tools/dupcheck.mjs [id …]          # hints: complete-works entries that look like a curated work
node tools/settags.mjs <tags.json> [stars.json]  # rewrite curated tags; given stars.json, every work NOT listed loses its star
node tools/preview.mjs [port]           # local preview: main page on :8765, friend copy on :8766 (see Local preview)
node tools/digest.mjs                   # rewrite ../review/*.md, the Markdown digests of the data for outside reviewers
```

The tools take composer ids as separate arguments. In zsh an unquoted `$LIST` is not word-split, so pass an array (`"${IDS[@]}"`). Otherwise the tools silently treat the whole list as one id and report nothing.

## Architecture

**Data files are scripts, not modules.** `data/*.js` call a global `ERA(era, composers)`. `data/complete/<id>.js` call `COMPLETE(id, groups)`. `build.mjs` and every tool load them by running them in a `node:vm` context that defines those globals; a new tool should copy that loader pattern from `tools/curated.mjs`. Curated data is split by era (`1-medieval.js` … `8-contemporary.js`), with one complete-works file per top-100 composer.

**`genre.json` holds everything the page needs to know about classical music:**
- the name and eyebrow;
- the words used for composer, work, piece, recording and form;
- the eras and forms;
- the complete-works groups;
- `sortAs` (A–Z overrides);
- `scores` (IMSLP, public domain if the composer died by 1971);
- the star limits;
- the intro, footer and headings (the intro is the last paragraph of the page's "How this page works" note; the headings and eyebrow are required but no longer shown);
- `"toHear": false`, which leaves the To hear bookmark out of the page, and `text.brand`, the name in the top line;
- the Lineage regions and `yearPxBefore` (the years before 1650 are compressed).

`data/ranking.json` is the Charles H. Smith top 100, in rank order, with the labels the rank view uses.

`data/about/<composerId>.json` holds the work guides (`history` and `listen` per work id). There are 102: every top work of the 21 highest-ranked composers. Write new ones the same way: a short History, then a Listening guide that names concrete things to hear, and check every fact against a source (these were checked against each work's Wikipedia article). To extend them, continue down the ranking from no. 22 (Vivaldi).

**Build = validate + inline.** `build.mjs` checks:
- `genre.json`;
- ids, forms and tags against `data/categories.json`;
- star limits (5 for a big body of work, 2 otherwise);
- duplicate catalogue numbers (an error against curated works, a warning within a complete file);
- `legacy-links.json` targets;
- the whole Lineage (see below).

It then fills `page.html`:
- `%%word%%` tokens, filled first;
- the `__GENRE__`, `__CATALOG__`, `__COMPLETE__`, `__GROUPOF__`, `__CATS__`, `__LINK__` and `__PART__` placeholders;
- `__LINEAGE__`, which becomes the `<script id="lineage-data">` block.

It writes the main page and the friend copy, which sets `GENRE.friends = true`: marks stay in that browser's localStorage, there is no database or Spotify connector, and the heard layer is off.

Never edit the built `.html` files by hand: the next build overwrites them. The expected warnings are:
- Stravinsky's Firebird suites, Gluck's set members and Telemann's concertos share catalogue numbers;
- two bridge links have no listenFor;
- Fanny Hensel's songs were published under Felix's name.

**Complete-works entries are compact.**
- An entry is `[id, title, catalogue, year, form?, tags?]`, inside groups of `[heading, defaultForm, defaultTags, entries]`.
- Entry tags add to the group's tags, and `-tag` removes one.
- An entry whose id equals a curated work's id is a reference: it files the curated work under that heading.
- Complete entries never carry notes, recordings, highlights or stars.
- Aim for about 200 per composer at most; the build warns above 210.

**The page** (`page.html`) is one inline script in ES5 style (`var`, `function`); keep that style.
- **Template copy:** `page.html` is the template's, so improvements to the page belong in the skill template first, then get copied here.
- **Your data:** state lives in the artifact database through `window.claude.use("db")`. Collection `pieces` holds to-hear/heard/favourite/rating/notes. Collection `spotify` holds cached album matches.
- **Spotify:** the page calls the Spotify connector through `window.claude.use("mcp")` (tools `search`, `save_to_library`).
  - Spotify answers a search with a mix that often starts with a podcast episode about the piece. `spPick` chooses among 20 answers: music only (an album, a track or a playlist), a name that fits the work (`spFit`: the title's words, no other work's number or key), the composer, and the performer when a recording is named. With no such answer the button opens the Spotify search.
  - `spKeep` applies the same check to the saved matches as they load. One that fails is ignored, not deleted, and the next tap looks the work up again.
- **Local storage:** holds only view preferences (`fll-*` keys) and a cache, plus the marks in the friend copy.
- **Look:** ink is what the catalogue says, and yellow (`--hl`) is only ever a mark of the user's: the heard notehead, the score, the favourite star, the progress bars and pressed mark buttons. A view control that is switched on is ink. The older colour names (`--accent`, `--gold`, `--heard` …) are aliases kept for the Lineage styles.
- **Layout:** one top line (`#top`: name, tabs, `#stats`); in the Catalogue an index rail (`#rail`, filled by `renderRail()`, followed by `spy()`) beside one column; a sticky toolbar (`#bar-catalogue`) with popovers for Filters, the index on narrow screens and the help note (`togglePop()`); sticky composer headings. `measure()` keeps `--bar-h`, `--top-h` and `--lin-top` in step with the real heights. A first visit opens the help note once (`fll-help-seen`).
- **Guides:** `moreHtml()` shows a work's History and Listening guide from `ABOUT` (or from text saved with the piece, which wins); `hasGuide()` puts the word "guide" on such a row.
- **What next:** `nextPicks()` ranks unheard works that follow from the highest scores (a Lineage link from a scored work, the next work on a started idea path, a link to or from a composer scored high, that composer's top works), with at most two picks per source and per composer first. `nextBlock()` draws five at a time for the toolbar panel (`#pop-next`; Surprise me is its own toolbar button beside What next, where the user wants it) and for the Ratings section. It only reads marks.
- **Rows:** `workHtml()` draws one line per work; `toggleRow()` opens it and fills `.work-more` from `moreHtml()` only then. `openRows` and `recsOpen` remember what is open across re-renders, and `syncCatalog()` replaces only the rows whose `data-sig` changed.
- **To hear:** `TOHEAR` (`GENRE.toHear !== false`) decides whether the To hear button, filter and count exist. It is off here. Stored `queued` fields are never written or cleared because of it.
- **Ratings:** `renderRatings()` draws the figures, the histogram, the waiting list, one diverging chart (`rCmp` picks composers, eras, forms, categories, dance types or top works), What to hear next, the highest and lowest lists and the listening log. `logHtml()` builds the log from `heardAt`: a count per week (per month once it spans more than half a year), then day by day.
- **Rendering:** `renderCatalog()` builds sections by `F.sort` (eras, one A–Z list, or the ranking plus "rest"). `shownFor()` picks curated works for Top works / Highlights / All works. Complete-works entries render through `completeFor()`/`groupsHtml()`. When `narrowing()` is true, complete entries appear inline, capped at `ROW_CAP` (60) per composer.
- **Text matching:** `norm()` is the shared normaliser for search and sort. It folds accents and letters like ł/ø/æ.
- **Lineage:** `lineage/*.json` become the `LINEAGE` data block. The tab shows:
  - a map of composers by region and time, which can be zoomed. It opens fitted to the width, and `linSizeNodes()` keeps names at their size at any zoom, hiding the less important ones that would collide;
  - links coloured by idea family, faint (like the lifelines) until a dot is hovered or something is selected (the `.calm` CSS rules);
  - dots that grow with the number of works heard (`linRad()`), while the heard layer is on. `linDraw()` packs the names around those sizes, and `linSyncHeard()` redraws when a dot's size changes;
  - a reading panel per composer: a drawer over the map's right edge by default, docked by the "Side panel" button;
  - the legend, folded into the map's corner (`#linLegBox`; open or closed is remembered in `fll-lin-legend`);
  - "Follow an idea" stories, ordered by the year of their first link. `linIdeaWorks()` and `linIdeaProg()` make each idea a listening path: the catalogue works on its links, how many are heard and which is next. The idea panel, the idea buttons (`.hp`) and the menu show it.

  These apply to the region layout (`LCALM`). The tree and focus layouts of the sibling lists are drawn as before.

## Lineage research rules

These are the rules for every new or changed link:
- Verify every link with a web search, and give a `source.note` (and a `source.url` where there is one).
- Set `confidence` to `documented`, `accepted` or `disputed`. A disputed link needs a `dispute` line.
- Record the kind of contact honestly with the `type`: taught, treatise, studied, modelled, championed, met, circle, family or reacted. A `reacted` link needs `context`. Set `ideaStatus: "unproven"` when the contact is real but the passing-on of the idea is not.
- Drop any claim that can't be verified, and report what was dropped.
- No folk or jazz as sources, and resemblance alone is not a link.
- Each idea needs at least two links. `listenFor` is required when a link has a piece on each side.

## Rules that protect the user's data

- **Never rename composer ids or curated work ids.** Pieces marked from the catalogue are stored under document id `c.<composerId>.<workId>`. Older pieces have free-form ids, mapped through `legacy-links.json`: `link` means the same work, `part` means a movement of it. When a complete-works entry is added for something saved as a `part`, move it to `link`.
- **Lineage only reads marks.** It never writes to `pieces` and never changes the database schema.
- **Small change? Patch the live page; don't rebuild.** Read the live page with `read_artifact`, change only the lines needed with `edit_version` (both in the `claude-artifacts` MCP server), and make the same change in the source. Ask the user before a full build plus republish, since it can carry unrelated template changes onto the live page.
- **Publish the main page** (only after the user agrees to a full republish): use `publish_files` with `classical-listening-list.html` as `index.html` and the main URL. Omit `capabilities` so the database and Spotify declarations carry forward.
- **After publishing the main page:** list the `pieces` collection with `db_list` and confirm that no document id from before the publish is missing. The count only grows as the user adds pieces.
- **Publish the friend copy:** use `classical-listening-list-friends.html` and the friends URL, again omitting `capabilities`. Publishing it doesn't share it; the user shares it themselves.

## Local preview

`node tools/preview.mjs` wraps both built pages in the document skeleton the Artifact tool adds and injects a stub runtime for the main page. The stub keeps a "db" in that browser's localStorage under `preview-db:<collection>`, with no Spotify.
- **Main page:** http://localhost:8765/.
- **Friend copy:** http://localhost:8766/, on its own origin, as on claude.ai.

It reads the built files on every request, so after `node build.mjs` a reload is enough. `../.claude/launch.json` runs it as `classical-preview`.

When the browser pane is hidden, `requestAnimationFrame` is throttled, so time renders with a forced layout (`document.body.offsetHeight`) instead of rAF.

## Notes

- **Source of the complete-works lists:** they were written by agents from Wikipedia "List of compositions by …" pages, with IMSLP as a fallback. The thinnest or most memory-based are Bellini, Piazzolla, Kodály, Lassus and Dowland. Prefer correcting against a source over adding from memory.
- **Live page:** the live main page is v24 (2026-12-08): v22 plus two patches, the Spotify match check (v23) and Surprise me back in the toolbar (v24). v21 brought the new look and layout with the Lineage legibility rework; v22 added the work guides, What next, the idea paths in Lineage and the listening log. The friend copy has not been republished since before v20 and is still the older, pre-template build. The v22 additions were asked for on the main page only: don't republish the friend copy for them.
- **Checking the layout:** the index rail only shows from 900 px wide, and the preview pane is usually narrower, so set 1280×800 with `resize_window` before judging the desktop layout.
- **`trial/`:** the sample page the new look was judged on. The live page has replaced it; it is not part of the build.
- **Backup:** `../fugue-list-backup-before-skill.zip` is the project as it was before the move to the template.
