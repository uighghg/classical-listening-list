# AGENTS.md

Instructions for coding agents (Codex, Antigravity and others) that open this repository.

## Your task here: review the list

Unless the owner tells you otherwise, you are here to **review the Classical Music Listening List and propose improvements**. You write remarks. You don't change the list.

**This is not a debugging session.** Bugs are welcome, but they are the smallest part. The owner wants the list to become a better thing to learn classical music from, so judge it as a listener, a teacher, a designer and an editor first, and as a programmer last. As a guide: no more than a fifth of your remarks should be about the code.

You may know the owner from your own memory of them: their taste, their instruments, how they like to learn. Use it. Say which remarks rest on it.

### Before you start

1. **Read [README.md](README.md).** It says what the list is, where things are, what was decided on purpose and what is known to be weak.
2. **Read the summaries in `review/`.** They hold all the data in a form made for reading: the composers, the starred top works, every curated work, and the Lineage ideas and links. `review/marks.md` is different: it is what the owner has heard so far and the score they gave each work.
3. **Build the page and open it in a browser.** The usability and design parts can't be done from the source alone. It needs Node and nothing else:

   ```bash
   cd fugue-list
   node build.mjs --check    # validate, with counts
   node build.mjs            # write the two built pages
   node tools/preview.mjs    # main page on http://localhost:8765, friend copy on :8766
   ```

   The preview keeps marks in the browser's localStorage. Spotify is not available in it. The built pages and `fugue-list/preview/` are ignored by git.

   **Load the owner's marks into the preview,** so that you see the page as they do. With the main page open, run this in the browser's console (it replaces any marks you made in the preview):

   ```js
   fetch("https://raw.githubusercontent.com/uighghg/classical-listening-list/main/review/marks.json").then(function (r) { return r.json(); }).then(function (m) { localStorage.setItem("preview-db:pieces", JSON.stringify(m.pieces)); location.reload(); });
   ```

   To see a first visit again, remove them: `localStorage.removeItem("preview-db:pieces"); location.reload();`
4. **Go into the source in `fugue-list/`** wherever a remark needs it. `fugue-list/README.md` has the data formats; `fugue-list/CLAUDE.md` has the architecture and the Lineage research rules.

A first outside review was worked in on 2026-12-15 (commit `c1bd815`). It was read from the source only, and was mostly about facts. You are reading the list as it stands after it.

## The five parts of the review

Do all five. If you can't do one (no browser, no web access), say so in your header and do the others more deeply.

### 1. Contents

- **The choices.** Is an important composer missing, or one included who shouldn't be? Are the starred top works the right ones for a first hearing? Which eras, countries, forms and kinds of composer are thin? `review/composers.md` shows the counts.
- **The notes.** Does each one-line note tell a listener why this work, and what makes it itself? Find the ones that are generic, that could describe any piece, or that only repeat the title.
- **The guides.** Read at least ten History and Listening guides in `fugue-list/data/about/` in full, with the music in mind. Do they name concrete things to listen for, at a place in the piece a listener can find? Which are the best, which the weakest, and what makes the difference? Only the top works of the 21 highest-ranked composers have a guide: say which works should get one next.
- **The recordings.** Is the starter recording a good first one, and does it exist?
- **The facts.** Check a sample against sources you open: at least 30 works across the eras and 15 Lineage links. Report how many held, and each one that did not. Dates, catalogue numbers, keys, attributions, legends told as fact.
- **The Lineage.** Links that are wrong, overstated or thinly sourced. Important lines of influence that are missing. Ideas whose story doesn't hold together. Only 122 of the 319 composers are on the map: who should be added first?
- **For this listener.** Read `review/marks.md`. What does it say about their taste, and what does the list do with that? Name the ten unheard works in the list they should hear next, each with the reason, and the composers or kinds of music the marks say they would love and the list is thin on. Say where their low scores point to a poor first work or a poor first recording, not to a dislike.
- **As a course.** Could someone learn the history of this music from the list alone? What is the order to go through it in, and does the page offer one? What does a beginner need that is missing, and what does someone with years of listening still gain?

### 2. Usability

Use the page as a listener would. **Carry out each of these tasks in the preview** and report what happened: how many steps it took, where you hesitated, what you expected and did not get.

1. You have 40 minutes tonight and no idea what to hear. Pick a work. (Try the catalogue, What next and Surprise me.) Do it once with no marks, as a first visit, and once with the owner's marks loaded.
2. Find every fugue from the Baroque era, then only the keyboard ones you have not heard yet.
3. Open a work by Beethoven, read its guide, start a recording, mark it heard and give it a score.
4. With the owner's marks loaded, find out from the Ratings tab what they like, and judge What to hear next: are the suggestions the ones a good teacher would make to this listener, and are the reasons given true?
5. In Lineage, find who shaped Brahms and what he passed on. Then follow one idea from its first step to its last, and pick a work from it to hear.
6. You heard something last week and forgot its name. Find it again.
7. Look up a composer outside the top 100, and one inside it with a complete-works list. Find a late work that is not among the curated ones.
8. Repeat tasks 1, 3 and 5 at a phone's width (390 px), using taps only.

Also check:

- **First visit.** With the marks removed: does the page explain itself to someone who opens it cold? What does the empty Ratings tab say?
- **Keyboard and screen reader.** Can everything be reached and worked with the keyboard, is the focus visible, do the controls have names?
- **Speed.** The page is one 1.9 MB file with 14,000 complete-works entries. How long before it can be used, and does anything stutter: scrolling, filtering, opening a row, moving the map?
- **Wording.** Labels, button names and empty states that are unclear or inconsistent.

### 3. Design

Judge the look against what it sets out to be (see "The look" in the README): a printed catalogue marked with a highlighter.

- **Take screenshots** of each tab at 1440 px and 390 px wide, with the owner's marks loaded, and of anything you criticise. Save them in `remarks/<your-name>/`.
- **Hierarchy.** On each screen, is the most important thing the most visible? What competes with it?
- **Type and spacing.** Sizes, line lengths, line heights, alignment, rhythm. Where does a row, a panel or a guide get hard to read?
- **Colour.** Is yellow really kept for the owner's marks? Is there enough contrast? Does colour carry meaning anywhere that nothing else carries?
- **Consistency.** Controls that look alike but act differently, or act alike but look different, across the three tabs.
- **Density.** Where is the page too full, and where does it waste room? The opened row and the Lineage reading panel deserve a close look.
- **The Lineage map.** Is it legible at rest, zoomed out and zoomed in? Does it invite exploring, or does it need explaining?
- **The phone.** Is it a designed layout or the desktop one squeezed?
- **Light and dark.** The page follows the system's colour scheme. Judge both: the highlighter idea was drawn for paper, so say whether it survives the dark theme.

For your three most important design remarks, **show the change**: a mock-up as a standalone HTML file or an image in `remarks/<your-name>/`.

### 4. New ideas

- Features or kinds of content the list doesn't have and would gain from. For each: what it is, whom it helps, what it would take.
- **Compare it with the best.** Find and open two or three of the best guides to classical music you can (sites, apps or books), name them with their URLs, and say what each does better than this list and what this list does better.
- **Three big bets.** Apart from the small remarks, describe the three largest changes you would make if the list were yours.

### 5. Checks and code

- **Checks a script can do.** Write and run your own (keep them in `remarks/<your-name>/`): YouTube and score links that no longer resolve (a sample of 100 is enough), works listed twice, dates that disagree between the catalogue and the Lineage, curated works missing from the complete-works list of the same composer, ids that break the pattern.
- **Bugs** you met while using the page, each with the steps to see it.
- **Fragile code** in `fugue-list/page.html` and `fugue-list/build.mjs`, where it will cost the owner later. Not style.

## Rules

- **Change nothing outside `remarks/`.** No edits to the data, the page, the build, the summaries or the README. If a fix is small and you are sure of it, put the exact text in your remark: the file, the id, the old text and the new text. Mock-ups, screenshots and scripts go in `remarks/<your-name>/`.
- **A fact needs a source you opened in this session.** Dates, catalogue numbers, keys, attributions, recordings and who taught whom must not come from memory. Give the URL. If you have no web access, say so at the top of your file and mark each factual remark "not checked".
- **Lineage is strict.** A proposed link needs a source and a confidence (documented, accepted or disputed). Resemblance alone is not a link, and folk or jazz are not sources for classical.
- **Ids are permanent.** Never propose renaming a composer id or a curated work id: the owner's marks are stored under them.
- **Don't report a decision as an oversight.** README.md lists what was chosen on purpose. Argue against one if you think it is a mistake, and say that is what you are doing.
- **Don't push to `main` and don't publish anything.** If your environment opens pull requests, a pull request that adds only your remarks is welcome. Otherwise leave them in the working folder, or give the remarks as your answer in the same format.
- **The repository is public.** What you know about the owner may shape your remarks, but keep their name, email address and other personal details out of the files. Their marks are in it because they chose to put them there.

## The remarks file

Write to `remarks/<your-name>.md` (for example `remarks/codex.md` or `remarks/antigravity.md`).

Start with a short header:

- the tool and the model you are;
- the date;
- what you could do: web access or not, whether the build ran, whether you used the page in a browser and at which widths;
- what you did not look at.

Then, in this order:

1. **The verdict.** Ten lines at most: what the list is best at, what holds it back most, and whom it serves well and badly as it stands.
2. **The ten remarks that would improve the list most,** ranked, one or two lines each, pointing to the full remark below.
3. **The three big bets.**
4. **The full remarks,** under the headings Contents, Usability, Design, New ideas, Checks and code. Under Usability, report the eight tasks one by one. Under Contents, give the result of the fact sample.

Write each remark like this:

```markdown
### A short title

- **Where:** the file and the composer id, work id or link id; or the tab and the control
- **Kind:** wrong | could be better | taste | new idea
- **How sure:** high | medium | low
- **Gain:** large | medium | small — what the owner gets from it
- **Work:** large | medium | small — what it would take
- **Evidence:** the URL you opened, the screenshot, or the steps to see it
- **Remark:** what you found and why it matters
- **Proposed change:** the exact new text or a mock-up where that is possible, otherwise what to do
```

Specific remarks help more than general ones. "Add more women composers" helps less than five names, each with the two works to start with, a reason and a source. "The toolbar is cluttered" helps less than a screenshot with the three controls you would move and where to. Twenty remarks you checked are worth more than a hundred you did not.

### If another review is already there

When your own file is written, and not before, read any other agent's file in `remarks/`. Add a last section to yours, **On the other review**: which of its remarks you confirm, which you dispute and why, and what it found that you missed. Two reviews that agree on a remark weigh more than one.

## If the owner asks you to change the list instead

Then read `CLAUDE.md` and `fugue-list/CLAUDE.md` first. They were written for Claude Code, but their rules hold for any agent. The ones that matter most:

- Composer ids and curated work ids are never renamed.
- `node build.mjs --check --quiet` must pass after any change.
- After changing data, run `node tools/digest.mjs` from `fugue-list/` so that `review/*.md` match.
- The live page is published on claude.ai by the owner, with Claude. Don't try to publish it.
