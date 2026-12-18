# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working in this folder.

## What this is

This folder is the workspace for the **Classical Music Listening List**, a single page with three tabs: Catalogue, Ratings and Lineage. It is published as two claude.ai artifacts. The main page is shared by public link (seen 2026-12-18), so a republish of it must pass `shared_live: "public"` and `artifact_title`:

- **Main page**, with the user's marks (to hear, heard, favourite, rating, notes): https://claude.ai/artifact/9Gco4mmLKrdDH71Hm2cpwJ (artifact slug `42f75326-6587-4a55-9c64-e9b02b41b7f1`).
- **Friend copy**, with no marks, no database and no Spotify: https://claude.ai/artifact/SnAmCd3ykpzXhBhkM7eZs5.

The source is in `fugue-list/`. The folder name is historical, from when the list was called the Fugue Listening List. **Read `fugue-list/CLAUDE.md` before working there.** It has the commands, the architecture, the data formats (with `fugue-list/README.md`) and the Lineage research rules.

The list is built on the `listening-list` skill (`~/.claude/skills/listening-list`), which is also used for the user's lists in other genres. `page.html`, `build.mjs` and `tools/` (apart from `tagcheck.mjs` and `digest.mjs`) are copies of the skill's template. Improve the template in the skill first, then copy it into the project. The skill's `examples/` include classical genre and category files, so keep them in step when the classical setup changes.

## Layout

- `fugue-list/` holds the project. Its pieces are:
  - **Data:** `genre.json`, `data/` (curated era files, `complete/`, `categories.json`, `ranking.json`), `lineage/` and `legacy-links.json`.
  - **Code:** `page.html`, `build.mjs` and `tools/`.
  - **Built pages:** `classical-listening-list.html` and `classical-listening-list-friends.html`.
- `AGENTS.md` and `remarks/` are for reviewing agents (see "GitHub repository" below): the brief they load, and where their remarks land.
- `README.md` and `review/` are for outside reviewers (see "GitHub repository" below). `review/` holds four Markdown digests of the data, written by `node tools/digest.mjs`, a snapshot of the user's marks (`marks.json`, and `marks.md` written from it by the same tool) and six screenshots.
- `fugue-list-backup-before-skill.zip` is the project as it was before the move to the skill template.
- `.claude/launch.json` holds preview servers for this list and for the sibling lists:
  - `classical-preview` on :8765, with the friend copy on :8766;
  - `classical-trial` on :8775, the trial page the new look was judged on (`fugue-list/trial/`, standalone, not part of the build; the live page has replaced it);
  - `blues-jazz-preview` on :8785;
  - `guitar-preview` on :8795;
  - `bach-preview` on :8805.

There is no package.json and no test suite. Everything is plain Node (ESM).

## GitHub repository

This folder is a git repository, pushed to the **public** repository https://github.com/uighghg/classical-listening-list (made 2026-12-15). The user made it so that other assistants (ChatGPT, Gemini) can read the list and give remarks on it.

- **It is public, so keep private things out.** No name, no email. The marks are the exception: the user asked on 2026-12-17 for a snapshot of them in the repository, so that reviewers can judge the Ratings tab and the suggestions.
- **The marks snapshot** is `review/marks.json` (the 95 works heard and scored on 2026-12-17, not the older to-hear entries), with `review/marks.md` written from it by the digest tool. To refresh it, list `pieces` with `db_list`, rewrite `review/marks.json` in the same shape, and run the digest. Refresh it only when the user asks. Commits use the account's GitHub noreply address, set in this repository's own git config.
- **Not in the repository** (see `.gitignore`): the built pages, `fugue-list/preview/`, `fugue-list/trial/`, the backup zip, `listening-list.skill` and `.claude/`.
- **`README.md` is the brief for reviewers:** what the list is, where things are, what kind of remarks are wanted, and what was decided on purpose. Keep its "What is already decided" list in step with the State section here.
- **`AGENTS.md` is the brief for coding agents** (Codex, Antigravity), which load it by themselves. It tells them to review in five parts (contents, usability, design, new ideas, checks and code, with the code the smallest), to change nothing, to write their remarks to `remarks/<name>.md` with mock-ups, screenshots and scripts in `remarks/<name>/`, and to comment on the other agent's review when one is there. The user asked on 2026-12-17 that the review is not only debugging. It is public, so it holds nothing private. Added 2026-12-17; it replaced a stale copy of this file that had been made for Codex.
- **After changing data, run `node tools/digest.mjs`** from `fugue-list/` so that `review/*.md` match, then commit. Push only when the user asks.

## Common commands

Run these from `fugue-list/`:

```bash
node build.mjs --check --quiet   # validate only, errors only
node build.mjs --check           # validate, with counts per category, complete-works file and Lineage
node build.mjs                   # validate, then write both built pages
node tools/preview.mjs           # local preview: main page on :8765, friend copy on :8766
```

`fugue-list/CLAUDE.md` lists the other tools: `curated`, `find`, `tagcheck`, `dupcheck`, `settags` and `digest`.

## Rules that protect the user's data

The global rules in `~/.claude/CLAUDE.md` ("Protect stored data on published pages") apply. Only what is specific to this list is here:

- **Ids that must never be renamed:** composer ids and curated work ids. Marks are stored in the artifact's `pieces` collection under `c.<composerId>.<workId>`; that is the collection to check with `db_list` after a publish.
- **Stored data here means** `RAW`, the database schema and the user's marks. Lineage only reads marks.
- **Catalogue and Ratings must keep working exactly as before** when other parts of the page change.
- **A full rebuild here is** `node build.mjs` plus a republish. It can carry unrelated template changes onto the live page.
- **Tools** are in the `claude-artifacts` MCP server: `get_artifact` for the page's state, `publish_files` or `publish_version` for a whole page, `db_list` for the data.
- **Keep the user's email private.** Never send it to an outside service.

## Lineage research, in short

See `fugue-list/CLAUDE.md` for the full rules. In short:
- Verify every link with a web search and cite its source.
- Mark each link's confidence as documented, accepted or disputed.
- Record honestly whether the contact was real and whether the idea was really passed on.
- Drop what can't be verified, and report what was dropped.
- Don't use folk or jazz as sources for classical. Resemblance alone is never a link.

## State (2026-12-18)

- The live main page is **v22**, published 2026-12-08: a build of this project. All 190 documents in `pieces` were there, unchanged, before and after the publish. v21, earlier the same day, brought the new look and layout.
- The new look, in the source and in the skill template: a printed catalogue marked with a highlighter (ink for the catalogue, yellow only for the user's marks); an index rail beside one column of one-line works that open on a click; a sticky toolbar with a Filters panel; a Ratings tab built around one "against your average" chart; the Lineage legend folded into the map's corner.
- **To hear is switched off** for this list (`"toHear": false` in `genre.json`): the user finds it redundant, since everything not heard is still to hear. The `queued` marks saved earlier are untouched in the database.
- v21 also brought the Lineage legibility rework: quiet links and lifelines, dots that grow with the works heard, names that stay readable when zoomed out, and a reading panel that opens over the map.
- **v22 added four things the user asked for**, which are also in the skill template:
  - Work guides: a History and a Listening guide in the opened row for 102 works, every top work of the 21 highest-ranked composers (`data/about/`). Each was checked against the work's Wikipedia article.
  - What next: a toolbar panel and a Ratings section that suggest unheard works from the highest scores, each with its reason. Surprise me sits beside it in the toolbar: v22 had moved it into the panel and the user asked for it back ("I dont like the hiding of the [surprise me] button"), done in v24.
  - Idea paths in Lineage: each idea shows how many of its works are heard and which comes next.
  - Listening log in Ratings: a count per week and a day-by-day list, from `heardAt`.
- The user asked for these on the main page only. The friend copy and the sibling lists were not changed for them.
- **v23 made the Spotify button choose its match**, in the source and the skill template too. The user: "Non-podcast links are massively preferred."
  - Before, the page took the first of three answers. That was often an episode of a podcast about the piece: 19 of the 43 saved links were episodes, and 9 more were other works.
  - Now it asks for 20 answers and takes only music (an album, a track or a playlist) whose name fits the work and does not carry another work's number or key, with the composer and the named performer. With no such answer it opens the Spotify search.
  - Saved links in the `spotify` collection that fail the same check are ignored, not deleted. The next tap on Spotify looks the work up again and overwrites the link.
  - The sibling lists still have the old code on their live pages. They get the check when they are rebuilt.
  - v23 was v22 with this check patched in by `edit_version`. **v24 is the live version now** (2026-12-08): v23 with Surprise me back in the toolbar, also patched in; all 193 documents in `pieces` were there, unchanged, afterwards. The built page in `fugue-list/` matches it. All 193 documents in `pieces` were there, unchanged, before and after the patch.
- **The live main page is v27, published 2026-12-18** (version `1797634048-e5c9`): a full build of this project. It is v26 plus the 20 work guides for Rachmaninoff, Fauré, Franck and Buxtehude; the two builds differ in the guides block and nowhere else. Before and after the publish the database held 259 documents and 186,223 bytes, and all 202 documents in `pieces` were there with the same content and versions. The page was not looked at in a browser after the publish (the browser pane was not signed in). `node build.mjs` from this commit gives the same page. v26, earlier the same day (version `1797632206-15cd`), brought the first part of round 2 (the Lineage date audit and Weber's list, below); v25 (version `1797630871-5092`) brought round 1 of the outside reviews and the 180 stars of 15 December. Everything above about v22 to v24 is history.
- **Round 1 of the outside reviews (2026-12-18) is in the source, the skill template and the live page.** Codex and Antigravity reviewed the list (`remarks/codex.md`, `remarks/antigravity.md`). Fixed from both: map names that selected another composer (lifeline targets now lie under every name), a composer finder and the Catalogue-to-map button in Lineage (`text.mapLink`), What next reasons that say what each link records and a cap of two picks per composer you scored, the unheard filter counting parts, titles in Ratings and the idea sequence that open the work with a play triangle beside them, a skip link and tab panels, the arrival flash in ink and wash, a darker empty notehead, era chips on their own line on wide screens, thumb-sized score buttons and the word "guide" on phones, no export on an empty Ratings tab, and five small data corrections with sources.
- **Round 2 is started (2026-12-18). The Lineage date audit and Weber's list are done and live since v26; the guides for four more composers are live since v27.**
  - **Date audit, 15 links, each against a source that was read.** Changed:
    - `liszt-grieg-rome`: Liszt read the concerto at Grieg's second visit, in April 1870 (letter of 9 April), not in February.
    - `debussy-stravinsky-tombeau`: still `circle`, the year is now 1910, when they met; the memorial of 1920 is in the text, and the idea step was reworded.
    - `debussy-falla-homenaje`: now `modelled`, still 1920, as the Homenaje quotes La soirée dans Grenade; the Paris friendship from 1907 is in the text.
    - `taneyev-scriabin` and `taneyev-medtner`: the example work is now John of Damascus (1884), which is older than the lessons; Scriabin's link is `unproven`.
    - `ravel-vaughanwilliams-paris`: the example work is now Rapsodie espagnole; the lessons were in the winter of 1907–08.
    - `strauss2-brahms-waltz`: now `unproven`; the Liebeslieder waltzes are twenty years older than the friendship.
    - `weber-mahler-pintos`: Richard Strauss in the audience was dropped as unverified; Mahler's completion is dated 1887.
    - The Missa canonica is 1718 on every link that uses it (it was 1719).
  - **Checked and kept**, some with one more sentence in the text: `haydn-mozart-quartets`, `copland-ginastera-tanglewood`, `liszt-saintsaens-samson`, `wagner-hindemith-parody`, `schoenberg-gershwin-tennis`, `palestrina-fux-gradus`, `fux-bach-species`.
  - **Not audited:** 20 more links whose source work is dated after a teaching or meeting year (a later example of a real contact). The user was told and did not ask for them.
  - **Weber:** `data/complete/weber.js` now holds both tables of the Wikipedia list: 160 entries, and the three curated works filed under their headings. Its header says what was left out and why.
  - **Guides for four more composers, live since v27** (2026-12-18): `data/about/rachmaninoff.json`, `faure.json`, `franck.json` and `buxtehude.json`, 20 guides, one per top work, which makes 125 in all.
    - Each was checked against the work's Wikipedia article. Five works have an article that says too little, so those also rest on liner and programme notes that were read: Franck's Prélude, Choral et Fugue and Piano Quintet (Hyperion, LA Phil, Mirare, Bru Zane, French Wikipedia) and Buxtehude's BuxWV 137, 149 and 160 (Hyperion, Dacapo, German Wikipedia).
    - Left out because no source that was read says it: where Rachmaninoff wrote the Third Concerto, any date for Buxtehude's BuxWV 137 and 149, and the number of statements in the Ciacona in E minor.
    - Noticed and not changed: the catalogue dates Buxtehude's organ works `c. 1680s` and `c. 1690`, but the sources say no date is recorded and place the ostinato works after 1690.
  - **Still to do in round 2** (every fact from a source that was read; say the size and wait for the go-ahead first): a named recording for the 300 starred works without one; durations, the 666 starred works first; the weakest notes (244 are under 42 characters); guides for more composers, from Vivaldi onward by rank.
- **Round 3 is not started** (direction, the user decides first): a guided course of paired works; What next rebuilt around the user's taste; the opened row, the phone toolbar and the Lineage reading panel redesigned from the reviewers' mock-ups; new composers; the map after 1945 and before 1400. The user's own note per work was offered once and not chosen: don't add it unasked.
- **Left out of round 1:** the two Schubert sonatas that share a title, recordings for 300 starred works, durations, the opened-row layout, the phone toolbar, the Lineage reading panel, new composers and the post-1945 map.
- The friend copy has not been republished since before v20, so it is still the older pre-template build. It is good as it is: don't republish it just to bring it up to date.
- The ranking is the Charles H. Smith top 100 (`data/ranking.json`).
- The sibling lists still show the older look. They build and render with the new template (checked in scratch copies on 2026-12-08). The user wants each rebuilt in the new style the next time they ask for anything on it; their intros still describe stars and the old buttons and need rewording then.

## Sibling lists

Each sibling list has its own folder in `~/Claude projects/`, with its own CLAUDE.md, and is built from the same skill:
- `Bach list/bach-list`;
- `Blues and jazz list/blues-jazz-list`;
- `Guitar list/guitar-list`.

Work on a sibling list from its own folder.

The user asked on 2026-12-08 that the next time they ask for anything on a sibling list, it is rebuilt in the new style then. Each sibling's `CLAUDE.md` has a "New look pending" section with the steps.
