# AGENTS.md

Instructions for coding agents (Codex, Antigravity and others) that open this repository.

## Your task here: review the list

Unless the owner tells you otherwise, you are here to **review the Classical Music Listening List and propose improvements**. You write remarks. You don't change the list.

1. **Read [README.md](README.md).** It says what the list is, where things are, the seven angles to review, what was decided on purpose and what is known to be weak.
2. **Read the four summaries in `review/`.** They hold all the data in a form made for reading: the composers, the starred top works, every curated work, and the Lineage ideas and links.
3. **Go into the source in `fugue-list/`** wherever a remark needs it. `fugue-list/README.md` has the data formats; `fugue-list/CLAUDE.md` has the architecture and the Lineage research rules.
4. **Build the page and use it,** if your environment lets you. It needs Node and nothing else:

   ```bash
   cd fugue-list
   node build.mjs --check    # validate, with counts
   node build.mjs            # write the two built pages
   node tools/preview.mjs    # main page on http://localhost:8765, friend copy on :8766
   ```

   The preview keeps marks in the browser's localStorage, so you can mark and score a few works to see the Ratings tab, What next and the Lineage idea paths at work. Spotify is not available in the preview. The built pages and `fugue-list/preview/` are ignored by git.
5. **Write your remarks to `remarks/<your-name>.md`** (for example `remarks/codex.md` or `remarks/antigravity.md`), in the format below.

A first outside review was worked in on 2026-12-15 (commit `c1bd815`). You are reading the list as it stands after it.

## Rules

- **Change nothing outside `remarks/`.** No edits to the data, the page, the build, the summaries or the README. If a fix is small and you are sure of it, put the exact text in your remark: the file, the id, the old text and the new text.
- **A fact needs a source you opened in this session.** Dates, catalogue numbers, keys, attributions, recordings and who taught whom must not come from memory. Give the URL. If you have no web access, say so at the top of your file and mark each factual remark "not checked".
- **Lineage is strict.** A proposed link needs a source and a confidence (documented, accepted or disputed). Resemblance alone is not a link, and folk or jazz are not sources for classical.
- **Ids are permanent.** Never propose renaming a composer id or a curated work id: the owner's marks are stored under them.
- **Don't report a decision as an oversight.** README.md lists what was chosen on purpose. Argue against one if you think it is a mistake, and say that is what you are doing.
- **Don't push to `main` and don't publish anything.** If your environment opens pull requests, a pull request that adds only your remarks file is welcome. Otherwise leave the file in the working folder, or give the remarks as your answer in the same format.
- **This repository is public.** Put no names, email addresses or other private details in your file.

## The remarks file

Start with a short header:

- the tool and the model you are;
- the date;
- what you could do: web access or not, whether the build ran, whether you used the page in a browser;
- what you did not look at.

Then **the ten remarks that would improve the list most**, ranked, one or two lines each, pointing to the full remark below.

Then the full remarks, under these headings (leave out a heading you have nothing for): Choices, Facts, Lineage, Guides, Page, New ideas, Code. Write each remark like this:

```markdown
### A short title

- **Where:** the file, and the composer id, work id or link id
- **Kind:** wrong | could be better | taste | new idea
- **How sure:** high | medium | low
- **Source:** the URL you opened (for anything factual)
- **Remark:** what you found and why it matters
- **Proposed change:** the exact new text where that is possible, otherwise what to do
```

Specific remarks help more than general ones. "Add more women composers" helps less than five names, each with the two works to start with, a reason and a source. Twenty remarks you checked are worth more than a hundred you did not.

## If the owner asks you to change the list instead

Then read `CLAUDE.md` and `fugue-list/CLAUDE.md` first. They were written for Claude Code, but their rules hold for any agent. The ones that matter most:

- Composer ids and curated work ids are never renamed.
- `node build.mjs --check --quiet` must pass after any change.
- After changing data, run `node tools/digest.mjs` from `fugue-list/` so that `review/*.md` match.
- The live page is published on claude.ai by the owner, with Claude. Don't try to publish it.
