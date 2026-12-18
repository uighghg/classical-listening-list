# Classical Music Listening List

A personal listening list for classical music: one web page with a catalogue of 319 composers, the owner's own scores, and a map of how musical ideas passed from one composer to the next. This repository is its source, put here so that it can be reviewed.

**If you are reviewing it, read [What to review](#what-to-review) first.** You don't need to run anything: the `review/` folder has short summaries of all the data.

**If you are a coding agent** (Codex, Antigravity or another), [AGENTS.md](AGENTS.md) is your brief: it sets out a review in five parts (contents, usability, design, new ideas, checks and code), how to build and use the page, and where to write your remarks and in what format.

## What the page is

It is a single HTML file with three tabs.

- **Catalogue.** 319 composers from plainchant to today, with 1,447 hand-picked works. Each work has a one-line note, a recording to start with, and links to YouTube, Spotify and the score. 666 of them are starred as the "top works" to hear first. For the 100 highest-ranked composers there is also a complete-works list (14,242 entries). 105 works have a longer History and Listening guide.
- **Ratings.** The owner marks a work as heard and scores it from 1 to 10. The tab shows how composers, eras, forms and categories score against the owner's average, suggests what to hear next, and keeps a listening log.
- **Lineage.** A map of composers by region and time, with 282 researched links: who taught, studied, copied or championed whom, and which idea passed between them. The links are grouped into 49 "ideas" (for example the 24-key cycle from Fischer to Bach to Chopin to Shostakovich), each of which can be followed as a listening path.

The ranking is Charles H. Smith's statistical top 100 of composers.

| | |
|---|---|
| ![The catalogue](review/screenshots/1-catalogue.png) | ![A work opened, with its guide](review/screenshots/2-work-open.png) |
| The catalogue: an index of composers beside one line per work | A work opened: note, History, Listening guide, recordings |
| ![The Lineage map](review/screenshots/4-lineage-map.png) | ![A composer on the map](review/screenshots/5-lineage-composer.png) |
| The Lineage map, at rest | A composer selected: what shaped them and what they passed on |
| ![An idea followed](review/screenshots/6-lineage-idea.png) | ![The filters](review/screenshots/3-filters.png) |
| An idea followed across the map | The Filters panel |

The screenshots were taken with no works marked, so the Ratings tab is not shown: it is empty until works are scored. The owner's own marks are in `review/marks.md`.

## Where things are

Start with the summaries. Each is one Markdown file, written from the data by `fugue-list/tools/digest.mjs`.

| File | What it holds |
|---|---|
| [review/composers.md](review/composers.md) | Every composer by era: dates, rank, and how many works, top works, guides and Lineage links each has. The quickest way to see what is covered and what is thin. |
| [review/top-works.md](review/top-works.md) | The starred works of every composer, with the note and the first recording. This is the list's main recommendation. |
| [review/curated-works.md](review/curated-works.md) | All 1,447 curated works, one line each, with their categories. |
| [review/lineage.md](review/lineage.md) | The 49 ideas step by step, then all 282 links with type, confidence and source. |
| [review/marks.md](review/marks.md) | What the owner has heard so far, with the score from 1 to 10 they gave each work, and the averages by era, form, category and composer. A snapshot of 2026-12-17; `review/marks.json` is the same in the form the local preview can load. |

If your tool reads plain text more easily than GitHub's pages, the same files are at:

- https://raw.githubusercontent.com/uighghg/classical-listening-list/main/review/composers.md
- https://raw.githubusercontent.com/uighghg/classical-listening-list/main/review/top-works.md
- https://raw.githubusercontent.com/uighghg/classical-listening-list/main/review/curated-works.md
- https://raw.githubusercontent.com/uighghg/classical-listening-list/main/review/lineage.md
- https://raw.githubusercontent.com/uighghg/classical-listening-list/main/review/marks.md
- https://raw.githubusercontent.com/uighghg/classical-listening-list/main/fugue-list/README.md

The source itself is in `fugue-list/` (the name is historical: the list began as a list of fugues).

| Path | What it holds |
|---|---|
| `AGENTS.md` | The brief for coding agents that review the list, with the format for their remarks. |
| `remarks/` | Where reviewing agents write their remarks, one file each. |
| `fugue-list/README.md` | The data formats and a full description of what the page does. |
| `fugue-list/CLAUDE.md` | The architecture, the commands and the Lineage research rules. |
| `fugue-list/genre.json` | The eras, forms, wording and settings of the list. |
| `fugue-list/data/*.js` | The curated catalogue, one file per era. |
| `fugue-list/data/complete/` | The complete-works lists, one file per composer. |
| `fugue-list/data/about/` | The History and Listening guides. |
| `fugue-list/data/categories.json`, `ranking.json` | The categories and dance types; the top 100. |
| `fugue-list/lineage/` | The links, ideas, idea families, regions and glossary. |
| `fugue-list/page.html` | The whole page: markup, styles and one script (about 3,700 lines). |
| `fugue-list/build.mjs` | Validates the data and fills `page.html` with it. |

To build and see the page yourself, with Node and nothing else:

```bash
cd fugue-list
node build.mjs
node tools/preview.mjs    # then open http://localhost:8765
```

## What to review

The owner wants to make the list meaningfully better and has no fixed direction, so any kind of remark is welcome. It is not a hunt for bugs: the contents, the usability and the design matter more than the code. These are the angles that seem most useful.

1. **The choices.** Is an important composer missing, or one included who shouldn't be? Are the starred top works the right ones for a first hearing? Is an era, a country, a form or a kind of composer under-represented?
2. **The facts.** Wrong dates, catalogue numbers, attributions, keys or titles. Notes or guides that say something false or repeat a legend as fact. Recordings that don't exist or aren't a good place to start.
3. **The Lineage.** Links that are wrong, overstated or poorly sourced. Important lines of influence that are missing. Ideas whose story doesn't hold together. Only 122 of the 319 composers are on the map.
4. **The guides.** Whether the History and Listening guides help a listener hear more. Whether they name concrete things to listen for. Only the top works of the 21 highest-ranked composers, and of Rachmaninoff, Fauré, Franck and Buxtehude, have one so far.
5. **The page: usability and design.** What is confusing, missing or cluttered in the three tabs, on a desktop and on a phone. Whether the look holds together and the most important thing on each screen is the most visible. What would make it better for deciding what to hear next, for learning, or for looking back on what was heard.
6. **New ideas.** Features or kinds of content the list doesn't have and would gain from.
7. **The code.** Bugs, fragile parts and things that will get hard to maintain in `page.html` and `build.mjs`.

### How to make a remark useful

- **Be specific.** Name the composer id, the work id or the link id, and the file. "Add more women composers" helps less than five names, each with the two works to start with and a reason.
- **Give a source for a correction.** A factual correction should come with where it can be checked.
- **Say how sure you are.** Keep "this is wrong" apart from "this could be better" and from "this is my taste".
- **Rank them.** Put the remarks that would change the list most at the top.
- **Say what you could not check.** You are reading the source and screenshots, not using the live page. An agent that can run Node can build the page and use a local preview of it: see [AGENTS.md](AGENTS.md).

### What is already decided

These were chosen on purpose. Argue against one if you think it is a mistake, but don't report it as an oversight.

- **It is a list for learning.** Longer explanations with musical detail are wanted over short blurbs.
- **No "to hear" bookmark.** Everything not yet heard is still to hear, so the page has only Heard, Favourite and a score.
- **The look.** A printed catalogue marked with a highlighter: ink for what the catalogue says, yellow only for the owner's own marks. One line per work, opened on a click.
- **Play links open the music.** A Spotify link must open the piece itself, never a podcast about it. If no match fits, the button opens a search.
- **The ranking is not the owner's opinion.** It is Charles H. Smith's ranking, taken as it stands. Top-100 composers get a complete-works list and up to 5 stars; the others get up to 2.
- **Lineage is strict.** Every link needs a source and a confidence (documented, accepted or disputed). Resemblance alone is not a link, and folk or jazz are not used as sources for classical. A link can record that the contact was real while the passing-on of the idea is unproven.
- **Ids are permanent.** Composer ids and curated work ids are never renamed, because the owner's marks are stored under them.
- **One file, no dependencies.** The page is published as a single HTML file on claude.ai, with the owner's marks in that page's database. It has no framework and no build step beyond `build.mjs`. The script is written in ES5 style on purpose.

### What is known to be weak

- The complete-works lists were compiled from Wikipedia's lists of compositions. The thinnest are Bellini, Piazzolla, Kodály, Lassus and Dowland.
- The build prints about 30 warnings that are expected, mostly works that share a catalogue number.
- The owner's marks cover a few weeks of listening (95 works), so the Ratings tab and the suggestions have little to go on yet.
