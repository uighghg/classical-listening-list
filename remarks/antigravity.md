# Review of the Classical Music Listening List

- **Reviewer:** Antigravity (Gemini)
- **Date:** 2026-12-18
- **What I could do:**
  - Full web access (`search_web` for musicological fact-checking and competitor comparison, plus live HTTP checks on 100 Lineage source URLs, 5 YouTube search URLs, and 5 IMSLP search URLs via `remarks/antigravity/check_urls.py`).
  - Full browser testing in headless Google Chrome 159 via Chrome DevTools Protocol (`remarks/antigravity/browser_audit.py`) on the pre-built local preview (`fugue-list/preview/index.html`, built from HEAD `a4998a9`), at **1440 × 900** (desktop) and **390 × 844** (mobile with touch emulation), in both **light and dark colour schemes**, both cold (no marks) and with `review/marks.json` loaded into `localStorage`. All 23 screenshots and 3 standalone HTML mock-ups live in `remarks/antigravity/`. Note: browser screenshots rendered offline without Google Fonts, falling back to Georgia / system sans; layout geometry, spacing, contrast, and interactivity are exact.
  - Automated source and data checks via `remarks/antigravity/check_data.py`.
- **What I did not look at:**
  - `node` was not installed in this environment, so `node build.mjs --check` and `node tools/preview.mjs` were not executed directly; validation and data extraction ran against the up-to-date built files and source files via Python.
  - The live `claude.ai` artifact database and Spotify MCP connector (not available in local preview), and the friend copy on `:8766`.
  - All 14,242 complete-works entries individually (audited programmatically for duplicates/gaps and spot-checked in detail).

---

## 1. The verdict

This is an unusually thoughtful, disciplined listening tool: the editorial voice in the 105 History and Listening guides is clear and concrete, the strict sourcing of Lineage puts most classical music guides to shame, and the printed-catalogue-plus-yellow-highlighter aesthetic is genuinely distinctive and coherent on paper. What holds it back most is that its **recommendation engine ("What next") fabricates misleading reasons** from unrelated composer-level links, its **Lineage map cannot be searched by composer** (and omits `text.mapLink` from `genre.json`), **nearly half of the starred top works (300 of 666) have no starter recording**, and there is **no work duration** or guided listening sequence for someone deciding what to put on tonight. As it stands, it serves an already-curious, self-directed listener who knows roughly what they want to look up very well; it serves a true beginner looking for a structured course, a mobile listener tapping on a phone, and a listener trusting *What next* as a teacher badly.

---

## 2. The ten remarks that would improve the list most

1. **Fix `nextPicks()` so *What next* stops giving false or anachronistic reasons** (and stops burying a favourite composer's own top works behind tangential links) → [What next gives false and anachronistic reasons](#what-next-gives-false-and-anachronistic-reasons)
2. **Add a Composer finder to Lineage and enable `text.mapLink` in `genre.json`** so listeners can jump to any composer on the map from either tab → [Lineage has no way to search or jump to a composer](#lineage-has-no-way-to-search-or-jump-to-a-composer)
3. **Add approximate playing durations (e.g., `~33 min`) and a duration filter** so a listener with 40 minutes tonight can pick a work without guessing → [Add approximate durations and a length filter](#add-approximate-durations-and-a-length-filter)
4. **Fill the 300 starred top works (and 848 curated works) that have no starter recording**, and replace historical-mono curiosities as starter recommendations → [300 of 666 top works have no starter recording](#300-of-666-top-works-have-no-starter-recording)
5. **Restructure the opened work row so Play / Recording / 1-tap Scoring sit above the long guide**, and make phone score buttons 44 px touch targets → [Opened row buries Play and Scoring below the guide, and hides the 1–10 bar until Heard is clicked](#opened-row-buries-play-and-scoring-below-the-guide-and-hides-the-110-bar-until-heard-is-clicked)
6. **Make Lineage composer link cards scannable and keep the map unobstructed at rest** (currently only 1 of Brahms's 12 links fits in the drawer, and the phone sheet hides 99% of the map) → [Lineage reading panel shows only one link at a time and covers the map](#lineage-reading-panel-shows-only-one-link-at-a-time-and-covers-the-map)
7. **Fix the Catalogue toolbar clipping on desktop (eras cut off at 1440 px) and mystery icon-only buttons on phone (390 px)** → [Catalogue toolbar clips Late Romantic, Modern and Contemporary at 1440 px, and hides button labels on phone](#catalogue-toolbar-clips-late-romantic-modern-and-contemporary-at-1440-px-and-hides-button-labels-on-phone)
8. **Finish Carl Maria von Weber's half-built complete-works file (`data/complete/weber.js`)** which stops at Op. 49 and omits *Der Freischütz*, *Oberon*, and Op. 50–81 → [Weber's complete-works file stops at Op. 49 and omits all three curated works](#webers-complete-works-file-stops-at-op-49-and-omits-all-three-curated-works)
9. **Make clicking a work title consistent across Ratings and Lineage** (currently half of the lists jump to YouTube while the other half open the Catalogue row) → [Clicking a work title does two opposite things on the Ratings and Lineage tabs](#clicking-a-work-title-does-two-opposite-things-on-the-ratings-and-lineage-tabs)
10. **Extend the guides and Lineage to cover this listener's strongest tastes and the map's glaring era gaps** (Contemporary has only 1 composer on the map; top-25–50 composers like Rachmaninoff, Fauré, Vivaldi, Shostakovich, and Franck still have zero guides) → [Extend guides next to Vivaldi, Rachmaninoff, Shostakovich, Fauré and Franck](#extend-guides-next-to-vivaldi-rachmaninoff-shostakovich-faure-and-franck)

---

## 3. The three big bets

### Bet 1: Turn the catalogue into a guided listening course ("Curated Paths" + duration-aware session picker)
Right now the list is an outstanding reference book, not a course: opening it cold drops a beginner onto **Adolphe Adam**, **Adam de la Halle**, and **John Adams** (A–Z order), with 1,447 works and no indication of how long anything lasts or what order to hear it in. Lineage's 49 idea paths are a brilliant seed of guided listening, but they trace narrow musicological threads rather than giving a newcomer a coherent arc through Western art music. **The bet:** add 6–8 curated listening curricula ("A 20-Hour History of Classical Music in 30 Works", "Keyboard Counterpoint from Sweelinck to Shostakovich", "Requiems & Laments", "How the Symphony Grew") alongside an approximate duration (`~12 min`, `~45 min`, `~2h 30m`) on every curated work and a simple "I have 20 / 45 / 90 minutes" filter in *What next* and *Surprise me*. That transforms the list from a passive encyclopaedia into an active teacher for both first-time visitors and returning listeners.

### Bet 2: Rebuild *What next* as an honest, taste-aware teacher
The owner has already marked 95 works, revealing a remarkably legible musical profile: deep love for organ/keyboard counterpoint (Bach, Buxtehude, Franck), dark choral laments/Requiems (+1.0 above average), and minor-key Romantic piano concertos (+1.0 above average), paired with low scores for static texture/aleatoric modernism (Cage, *Atmosphères*). Yet *What next* ignores era, form, and category averages completely, and uses a fragile Lineage-matching heuristic that invents false attributions (*"You gave Rachmaninoff PC2 [1901] a 10. Rachmaninoff took this [Taneyev Op. 29, 1910] from Taneyev"*). **The bet:** rebuild `nextPicks()` around four clean, verified recommendation lanes—(a) **Direct piece-to-piece Lineage links** with honest verb templates driven by `L.type` and `L.ideaStatus`, (b) **Next unheard step on a started Idea path**, (c) **Unheard top works by your highest-rated composers**, and (d) **Taste-profile matches** (unheard top works matching your highest-scoring forms/categories, e.g., Lament & Requiem or Concerto)—and show a subtle "Why this?" badge so every single recommendation is factually true and pedagogically sharp.

### Bet 3: Make Lineage bi-directional, searchable, and legible across all eras (including 1950–today)
Lineage is the single most original part of this project, yet it currently sits in a silo: the Catalogue has no links *into* it (because `genre.json` omits `text.mapLink`), Lineage has no composer search/dropdown, the Contemporary era is represented by **one single composer** (Kapustin—no Pärt, Reich, Glass, Adams, Boulez, Stockhausen, Schnittke, or Saariaho), and the reading panel turns 12 links into a 6,500-pixel scroll wall. **The bet:** wire `Catalogue ↔ Lineage` cleanly in both directions, add a composer combobox to Lineage, switch composer panels to compact scannable link summaries with expandable listening details, and run a "Phase 3" Lineage expansion covering the post-1945 avant-garde, minimalism, and spectralism (Messiaen → Boulez/Stockhausen/Grisey; Satie/Cage → Riley/Reich/Glass → Adams; Bach/medieval chant → Pärt).

---

## 4. The full remarks

---

## Contents

### Fact-check sample results (38 works across 8 eras + 18 Lineage links)

Every entry below was verified against sources opened via `search_web` in this session.

- **Works checked:** **38** curated works across all 8 eras (Medieval 4, Renaissance 4, Baroque 6, Classical 5, Romantic 6, Late Romantic 5, Modern 4, Contemporary 4).
  - **Held cleanly (34 / 38):** `hildegard.ordo`, `perotin.viderunt`, `machaut.messe`, `cordier.belle`, `josquin.pange`, `tallis.spem`, `palestrina.marcelli` (correctly hedges "Legend says…"), `victoria.requiem`, `monteverdi.vespers`, `buxtehude.praeludium149`, `pachelbel.canon`, `vivaldi.seasons`, `bach.toccata565` (correctly notes authorship is questioned), `handel.messiah`, `haydn.creation`, `mozart.requiem`, `mozart.k331`, `beethoven.op131`, `schubert.sym8`, `chopin.ballades`, `mendelssohn.octet`, `brahms.sym4`, `wagner.tristan`, `mahler.sym1`, `rachmaninoff.pc2`, `sibelius.sym7`, `elgar.enigma`, `debussy.lamer`, `stravinsky.rite`, `bartok.cfo`, `part.spiegel`, `reich.eighteen`, `saariaho.amour`, `ades.asyla`.
  - **Did not hold / imprecise (4 / 38):**
    1. **`cpebach.magnificat`** — *Wrong:* note says *"Written in Leipzig in his father's last year"*; it was composed in **Berlin / Potsdam** in 1749 while C.P.E. Bach worked for Frederick the Great (likely as an audition/calling card for Leipzig, not written *in* Leipzig).
    2. **`faure.requiem`** — *Overstated:* note says *"A gentle Requiem without a Dies irae"*; Fauré omitted the standalone *Dies irae* sequence, but he **did** set *Pie Jesu* (its final couplet) and the *"Dies illa, dies irae"* text inside the *Libera me*.
    3. **`shostakovich.op87`** — *Date inconsistency:* Catalogue gives `1951`, while Lineage (`bach-shostakovich-op87`) gives `1950`; it was composed October 1950 – February 1951 (`1950–51`).
    4. **`chopin.sonata2` (guide in `data/about/chopin.json`)** — *Imprecise phrasing:* the catalogue note accurately says *"a ghostly whirl in unison"*, whereas the Listening guide says *"Both hands race in bare octaves"*—which reads as octaves in each hand rather than the hands playing *in unison an octave apart* (*unisono*).
- **Lineage links checked:** **18** links across early, classical, romantic, and modern files.
  - **Held cleanly (12 / 18):** `josquin-palestrina-benedicta`, `lassus-gabrieli-munich`, `buxtehude-bach-lubeck`, `buxtehude-bach-passacaglia` (honestly marked `disputed`), `haydn-mozart-quartets`, `beethoven-czerny-lessons`, `liszt-wagner-harmony`, `brahms-dvorak-slavonic`, `berg-gershwin-wozzeck` (honestly marked `disputed`), `ravel-vaughanwilliams-paris` (contact/fact holds, piece date anachronistic—see below), `taneyev-rachmaninoff` (contact holds, piece date anachronistic—see below), `milhaud-villalobos-rio` (contact holds, piece date anachronistic—see below).
  - **Issues found (6 / 18):**
    1. **`haydn-beethoven-lessons`** (`links-classical.json`): `source.url` points to `https://en.wikipedia.org/wiki/Beethoven_and_Mozart` instead of a source on Haydn's counterpoint lessons to Beethoven.
    2. **`debussy-falla-homenaje`** (`links-p2-modern.json`): `type` is `"circle"` with `year: 1920`, two years **after Debussy's death (1918)** (`Homenaje` was a posthumous memorial for *La Revue musicale*, so `modelled` or `championed`—or dating the Paris circle to 1907–14—would be accurate).
    3. **`debussy-stravinsky-tombeau`** (`links-late.json`): likewise `type: "circle"` with `year: 1920`, two years after Debussy died.
    4. **`copland-ginastera-tanglewood`** (`links-p2-modern.json`): `year: 1946`, yet `toPiece` is `ginastera.estancia` (**1941**)—written five years *before* Ginastera studied with Copland at Tanglewood!
    5. **`taneyev-rachmaninoff`** (`links-late.json`), **`ravel-vaughanwilliams-paris`** (`links-p2-modern.json`), and **`milhaud-villalobos-rio`** (`links-p2-modern.json`): all pair an earlier contact year (`1886`, `1908`, `1917`) with a `fromPiece` written years *after* the contact (`taneyev.op29` 1910, `ravel.valses` 1911, `milhaud.boeuf` 1920). This also feeds directly into the false anachronistic blurbs generated by `nextPicks()`.
    6. **`vanswieten-mozart-sundays`** (caught in URL audit): `source.url` (`https://www.qub.ac.uk/tomita/bmc1996/KV405art.html`) returns **HTTP 404**.

---

### C.P.E. Bach's Magnificat was written in Berlin/Potsdam, not Leipzig

- **Where:** `fugue-list/data/4-classical.js`, `cpebach.magnificat`
- **Kind:** wrong
- **How sure:** high
- **Gain:** small — fixes a factual error on a top-100 composer's curated work
- **Work:** small — edit one string
- **Evidence:** [Wikipedia: Magnificat (C. P. E. Bach)](https://en.wikipedia.org/wiki/Magnificat_(C._P._E._Bach)); [Collegium 1704 programme notes](https://www.collegium1704.com/en/concert/c-p-e-bach-magnificat/) (opened via `search_web` 2026-12-18). Both confirm Wq 215 was composed in **Berlin/Potsdam** in August 1749 while C.P.E. Bach served Frederick the Great, likely as a calling card for the Leipzig *Thomaskantor* post.
- **Remark:** Saying "Written in Leipzig" places C.P.E. Bach in the wrong city during his Berlin court tenure.
- **Proposed change:**
  - Old: `"Written in Leipzig in his father's last year; it ends with a big fugue."`
  - New: `"Written in Berlin in his father's last year—probably with an eye on the Leipzig post—and crowned by a double fugue."`

### Fauré's Requiem note overstates the omission of the *Dies irae*

- **Where:** `fugue-list/data/6-late.js`, `faure.requiem`
- **Kind:** wrong
- **How sure:** high
- **Gain:** small — avoids repeating a textbook half-truth on one of the owner's favourite works (rated 9, fav)
- **Work:** small — edit one string
- **Evidence:** [Wikipedia: Requiem (Fauré)](https://en.wikipedia.org/wiki/Requiem_(Faur%C3%A9)) and [IMSLP: Requiem, Op. 48](https://imslp.org/wiki/Requiem,_Op.48_(Faur%C3%A9,_Gabriel)) (opened via `search_web` 2026-12-18). Fauré omitted the standalone *Dies irae* sequence, but set its final lines as *Pie Jesu* and retained *"Dies illa, dies irae"* inside *Libera me*.
- **Remark:** A listener following along with the Latin text will hear *"Dies illa, dies irae"* sung dramatically by the chorus in *Libera me* and wonder why the note said there is no *Dies irae*.
- **Proposed change:**
  - Old: `"A gentle Requiem without a Dies irae, ending ‘In Paradisum’."`
  - New: `"A serene Requiem that drops the standalone Dies irae (keeping only Pie Jesu and a brief flash in Libera me), ending ‘In Paradisum’."`

### Empty note on `wfbach.f23`, and ~244 overly terse or generic curated notes

- **Where:** `fugue-list/data/3-baroque.js` (`wfbach.f23`, `buxtehude.ciaccona`, `vivaldi.lute`, `bach.french`, `bach.flute`), `4-classical.js` (`beethoven.spring`, `beethoven.triple`), `5-romantic.js` (`schubert.trio1`, `schubert.d664`, `borodin.sym2`), `6-late.js` (`scriabin.sonata9`, `grieg.vsonata3`), `7-modern.js` (`ibert.flute`, `shostakovich.cellosonata`, `barber.cello`)
- **Kind:** wrong (empty note) / could be better (terse notes)
- **How sure:** high
- **Gain:** medium — every curated work's one-line note is the primary hook explaining *why this piece*
- **Work:** medium — rewrite ~40–60 weakest notes, starting with top works and `wfbach.f23`
- **Evidence:** `remarks/antigravity/check_data.py` found `wfbach.f23` (*Fantasia in A minor*) has an empty note `""`; 244 curated works have notes under 42 characters; 68 short notes rely on generic praise ("masterpiece", "famous", "classic", "gem"). Worst examples:
  - `wfbach.f23`: `""` (completely blank)
  - `beethoven.spring`: `"Lyrical and sunny."` (18 chars; says nothing specific about the piece)
  - `ibert.flute`: `"A virtuoso staple."` (18 chars)
  - `schubert.trio1`: `"Sunny and spacious."` (19 chars)
  - `beethoven.triple`: `"A concerto for piano trio and orchestra."` (merely repeats the title)
  - `schubert.d664`: `"A short, lyrical sonata."` (also shares the exact title `"Piano Sonata in A"` with `schubert.d959`!)
  - `borodin.sym2` (top work): `"Bold, epic and heroic."` (generic adjectives)
- **Remark:** `README.md` deliberately prioritizes musical detail over short blurbs. Most notes honour that well (median length 57 chars), which makes these 20-character placeholders stand out sharply.
- **Proposed change:** Add a note to `wfbach.f23` (e.g. `"An improvisatory keyboard fantasia whose abrupt pauses and jagged harmonies point straight toward the Sturm und Drang."`), differentiate `schubert.d664` (`"Piano Sonata No. 13 in A"` — `"A sunlit, song-like miniature written in Upper Austria at 22, far gentler than his late A major sonata D. 959."`), and replace pure adjective notes (`beethoven.spring`, `schubert.trio1`, `borodin.sym2`, `scriabin.sonata9`, `beethoven.triple`) with one concrete musical hook each.

### 300 of 666 top works (and 848 of 1,447 curated works) have no starter recording

- **Where:** `fugue-list/data/*.js` (e.g., `elgar.enigma`, `sibelius.sym7`, `saariaho.amour`, `scarlatti.k30`, `albeniz.iberia`, `palestrina.sicut`, `byrd.ave`, `gabrieli.pianforte`, `cpebach.magnificat`)
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — restores one of the list's advertised core promises and prevents YouTube searches from returning random amateur uploads
- **Work:** medium — populate 1 vetted starter recording for the remaining 300 starred top works first
- **Evidence:** `remarks/antigravity/check_data.py` counted **848 / 1,447 curated works (58.6%)** and **300 / 666 starred top works (45.0%)** with `recs = []`. Meanwhile `README.md` line 13 claims *"Each work has a one-line note, a recording to start with, and links to YouTube, Spotify and the score."*
- **Remark:** Missing starter recordings hit Medieval, Renaissance, Late Romantic, and Contemporary hardest—and even iconic top-100 works like Elgar's *Enigma Variations* and Sibelius's *Symphony No. 7* have no starter recording. Also, a few existing starter recordings are historically famous mono recordings that are poor *first* hearings for a newcomer compared to modern stereo benchmarks:
  - `chopin.sonata2`: **Sergei Rachmaninoff (1930)** — legendary collector's document, but 1930 mono sound and extreme textual liberties make Krystian Zimerman or Maurizio Pollini a far better *starter* (keep Rachmaninoff as #2!).
  - `beethoven.op131`: **Busch Quartet (1936)** — great musicianship, harsh 1936 shellac sound; put Takács Quartet or Quartetto Italiano first, Busch second.
- **Proposed change:** Either add starter recordings to all 300 remaining top works (starting with all top-100 composers like Elgar, Sibelius, Scarlatti, Palestrina, Byrd, C.P.E. Bach) or adjust `README.md` wording so it doesn't promise a recording on every work. Move 1930s mono legends (`chopin.sonata2`, `beethoven.op131`) to the second recording slot behind a clean modern benchmark.

### Review of the History & Listening guides (60 guides read across 12 composers) — and who should get guides next

- **Where:** `fugue-list/data/about/*.json` (read in full: `bach`, `beethoven`, `brahms`, `chopin`, `debussy`, `handel`, `mahler`, `mozart`, `puccini`, `schubert`, `stravinsky`, `wagner` — 60 guides total)
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — the guides are the list's single strongest teaching feature
- **Work:** medium — refine a few minor slips and author the next 50 guides
- **Evidence:** Direct reading of 12 files in `fugue-list/data/about/`.
- **Remark:** The guides are **remarkably good**—far better than typical programme notes because they name *audible signposts* in plain English without music-theory jargon.
  - **Strongest guides:** `wagner.idyll` (vivid staircase history + intimate listening cues), `stravinsky.pulcinella` (tells you *how* to hear neoclassicism: *"until a phrase runs a beat too long or a harmony sticks"*), `bach.matthew` (the string "halo" around Jesus disappearing on the cross), `beethoven.sym3` (the foreign C♯ in bar 7, the "early" horn), `mahler.sym9` (faltering heartbeat, *ersterbend* ending), `schubert.d960` (the bar-8 G♭ trill like distant thunder), `brahms.requiem` (no violins in mov. 1; D pedal point in mov. 3).
  - **Weakest / least concrete guides:** `mozart.figaro` (lists three famous arias and the finale length, without telling a listener *what to hear* in the orchestra or comedy), `handel.fireworks` (mostly lists instrumentation and two titles), `debussy.preludes` (rapid thumbnail of 5 preludes across 24—acceptable for a huge set, though thinner than `bach.goldberg`), and `chopin.sonata2` (says *"Both hands race in bare octaves"* rather than *in unison an octave apart*; also `chopin.ballades` says *"six-beat time"*, which blurs 6/4 with compound duple 6/8).
  - **What makes the difference:** The best guides anchor every sentence to a *moment the ear can catch without a score* (an instrument entering alone, a silence, a harmony refusing to resolve, a tune returning transformed).
- **Proposed change:**
  1. Tighten `chopin.sonata2` (*"Both hands race in bare unison, an octave apart"* instead of *"bare octaves"*) and `chopin.ballades` (*"a rocking compound metre (6/4 or 6/8)"* instead of *"six-beat time"*).
  2. **Extend guides next** down Charles H. Smith's ranking AND aligned to the owner's marks: **No. 22 Vivaldi**, **No. 24 Rachmaninoff** (owner averages 8.2!), **No. 25 Bartók**, **No. 26 Britten**, **No. 27 Shostakovich**, **No. 28 Prokofiev**, **No. 29 Berlioz**, **No. 32 Fauré** (owner averages 8.3!), **No. 52 Franck** (owner averages 8.5!), and **No. 100 Buxtehude** (owner averages 8.3!). Adding Rachmaninoff, Fauré, Franck, and Buxtehude early gives immediate personal value alongside marching down #22–#30.

### Catalogue gaps: women composers, the North German organ school, Classical-era depth, and global art music

- **Where:** `fugue-list/data/2-renaissance.js`, `3-baroque.js`, `4-classical.js`, `5-romantic.js`, `7-modern.js`, `8-contemporary.js`
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — closes glaring historical gaps (0 women in Renaissance/Classical, thin Classical era at 17 composers vs 81 Modern, only 2 East Asian and 0 African composers, and missing direct Bach organ predecessors)
- **Work:** medium — add 10–12 well-sourced composers with 2 works each
- **Evidence:** `check_data.py` shows: 21 women out of 319 composers (6.6%), with **0** in Renaissance and **0** in Classical; Classical era has only **17 composers** (vs 37 Baroque, 52 Romantic, 81 Modern, 50 Contemporary); non-European/US art music has only 2 East Asian composers (`takemitsu`, `chin`) and 0 African composers. Sources opened via `search_web` (2026-12-18): [Naxos: Jacquet de La Guerre](https://www.naxos.com/Bio/Person/Elisabeth_Claude_Jacquet_de_La_Guerre/22629), [A-R Editions: Marianna Martines](https://www.areditions.com/martines-dixit-dominus-c097.html), [Strings Magazine: Rebecca Clarke](https://stringsmagazine.com/rebecca-clarke-viola-sonata/), [Wikipedia: Georg Böhm](https://en.wikipedia.org/wiki/Georg_B%C3%B6hm), [Wikipedia: Nicolaus Bruhns](https://en.wikipedia.org/wiki/Nicolaus_Bruhns), [Wikipedia: Johann Stamitz](https://en.wikipedia.org/wiki/Johann_Stamitz), [Wikipedia: Francisco Tárrega](https://en.wikipedia.org/wiki/Francisco_T%C3%A1rrega), [LA Phil: George Walker](https://www.laphil.com/musicdb/pieces/2275/lyric-for-strings), [Naxos: Isang Yun](https://www.naxos.com/Bio/Person/Isang_Yun/22989), [Wise Music Classical: Fela Sowande](https://www.wisemusicclassical.com/composer/1480/Fela-Sowande/).
- **Remark:** Rather than generic diversity padding, each composer below fills a concrete historical, structural, or personal-taste hole:
- **Proposed change:** Add these composers (2 starter works each):
  1. **Maddalena Casulana** (c. 1544–c. 1590, Italian, Renaissance — first woman with a printed book of music in Western history): *Il primo libro de' madrigali* (1568), *Morir non può il mio cuore*.
  2. **Élisabeth Jacquet de La Guerre** (1665–1729, French, Baroque — star harpsichordist at Louis XIV's court): *Pièces de clavecin* (1687/1707), *Sonates pour le violon et pour le clavecin* (1707).
  3. **Georg Böhm** (1661–1733, German, Baroque — directly shaped young J.S. Bach in Lüneburg; tailor-made for this listener): *Chorale Partita “Freu dich sehr, o meine Seele”*, *Praeludium in C major*.
  4. **Nicolaus Bruhns** (1665–1697, German-Danish, Baroque — Buxtehude's greatest pupil; essential *stylus fantasticus* organ link): *Praeludium in E minor (“Great”)*, *Praeludium in G major*.
  5. **Johann Stamitz** (1717–1757, Bohemian-German, Classical — founder of the Mannheim School and the four-movement symphony): *Symphony in D major “La Melodia Germanica”*, *Clarinet Concerto in B♭*.
  6. **Marianna Martines** (1744–1812, Austrian, Classical — pupil of Haydn and duet partner of Mozart; fills the 0-women Classical gap): *Dixit Dominus* (1774), *Keyboard Sonata in E major*.
  7. **Francisco Tárrega** (1852–1909, Spanish, Romantic — father of modern classical guitar, surprisingly absent when Sor, Barrios, Rodrigo, and Brouwer are all present): *Recuerdos de la Alhambra* (1896), *Capricho árabe* (1892).
  8. **Rebecca Clarke** (1886–1979, English-American, Modern): *Viola Sonata* (1919), *Piano Trio* (1921).
  9. **Germaine Tailleferre** (1892–1983, French, Modern — completes Les Six alongside Poulenc, Milhaud, Honegger): *Concertino for Harp and Orchestra* (1927), *String Quartet* (1917–19).
  10. **George Walker** (1922–2018, American, Modern/Contemporary — Boulanger pupil; first Black Pulitzer Prize winner in music): *Lyric for Strings* (1946), *Lilacs* (1996).
  11. **Isang Yun** (1917–1995, Korean-German, Contemporary): *Cello Concerto* (1976), *Piri* (1971).
  12. **Fela Sowande** (1905–1987, Nigerian, Modern — organist and pioneer of African symphonic art music): *African Suite* (1955), *Organ Works (Yoruba Lament)*.

### Lineage gaps: Contemporary has only 1 composer, Medieval has 0, and several links have anachronistic pieces or misclassified types

- **Where:** `fugue-list/lineage/places.json`, `links-late.json`, `links-p2-modern.json`, `links-classical.json`
- **Kind:** wrong (anachronistic pieces & post-mortem `circle` links) / could be better (coverage gaps)
- **How sure:** high
- **Gain:** large — keeps Lineage intellectually watertight and brings the map into the last 70 years of music
- **Work:** medium — fix 8 existing link records; add 12–15 high-impact composers to the map
- **Evidence:** `check_data.py` found:
  - Lineage placement by era: Medieval **0**, Renaissance **8**, Baroque **20**, Classical **6**, Romantic **36**, Late Romantic **17**, Modern **34**, Contemporary **1** (only Kapustin!).
  - **Anachronistic `toPiece` / `fromPiece` dates** (`date_issues` in `data_audit_report.json`):
    - `copland-ginastera-tanglewood` (`year: 1946`, `toPiece: ginastera.estancia` from **1941** — 5 years *before* Tanglewood!).
    - `wagner-hindemith-parody` (`year: 1925`, `toPiece: hindemith.kammermusik` from **1922** — 3 years *before* the parody!).
    - `schoenberg-gershwin-tennis` (`year: 1936`, `toPiece: gershwin.preludes` from **1926** — 10 years earlier!).
    - `strauss2-brahms-waltz` (`year: 1889`, `toPiece: brahms.op52` from **1869** — 20 years before the fan inscription!).
    - `taneyev-rachmaninoff` (`year: 1886`, `fromPiece: taneyev.op29` from **1910**), `ravel-vaughanwilliams-paris` (`year: 1908`, `fromPiece: ravel.valses` from **1911**), `milhaud-villalobos-rio` (`year: 1917`, `fromPiece: milhaud.boeuf` from **1920**).
  - **Post-mortem `circle` links:** `debussy-falla-homenaje` and `debussy-stravinsky-tombeau` both use `type: "circle"` with `year: 1920`, two years after Debussy died (1918).
  - **Wrong source URL:** `haydn-beethoven-lessons` links to `Beethoven_and_Mozart`.
- **Remark:** Putting a `toPiece` written *before* the contact year breaks causality on the map (arrows point backwards in time or clamp awkwardly) and breaks `nextPicks()`. On coverage, **197 of 319 composers are unplaced**—the biggest blind spot is post-1950 music, where major documented lineages (Messiaen → Boulez / Stockhausen / Grisey; Satie & Cage → Riley / Reich / Glass → Adams; Machaut → Dufay → Ockeghem → Josquin) are completely absent.
- **Proposed change:**
  1. Fix `copland-ginastera-tanglewood` (`toPiece` → a post-1946 work like `ginastera.sonata1`, 1952), reclassify `debussy-falla-homenaje` and `debussy-stravinsky-tombeau` as `modelled` (or date `circle` to `1913`/`1910` if representing their Paris friendship), replace `haydn-beethoven-lessons` URL with Beethoven-Haus Bonn, and audit `fromPiece`/`toPiece` dates so `toPiece.year >= link.year`.
  2. **Composers to add to Lineage first** (each with documented links): **Boulez**, **Stockhausen**, **Grisey**, **Reich**, **Glass**, **Riley**, **Adams**, **Pärt** (brings Contemporary from 1 to 9!), plus **Lully** (→ Purcell/Bach French overture), **Victoria** (← Palestrina), **Machaut**, **Dufay**, **Ockeghem** (opens the Medieval/early Renaissance arc), **Duruflé** (← Fauré/Dukas), and **Böhm** (→ Bach).

### For this listener: taste profile, 10 unheard works to hear next, thin areas they would love, and misleading low scores

- **Where:** `review/marks.md`, `review/marks.json`, and `fugue-list/data/*.js`
- **Kind:** could be better / new idea
- **How sure:** high
- **Gain:** large — directly actionable listening recommendations tailored to the owner's 95 marks
- **Work:** small — listening guidance + targeted catalogue additions
- **Evidence:** Analysis of `review/marks.md` and `review/marks.json` (`check_data.py`).
- **Remark:**
  - **What the marks say about this listener's taste:**
    1. **Strict counterpoint with dark emotional weight** is their centre of gravity: J.S. Bach (8.4 over 12 works; 10s for *BWV 542*, *Art of Fugue*, *WTC I*), Buxtehude (8.3, fav *BuxWV 149*), Franck (8.5, fav *Op. 18*).
    2. **Solemn choral laments & Requiems** score **+1.0 above average** (8.3 over 8 works): Brahms *Requiem* (9), Fauré *Requiem* (9, fav), Mozart *Requiem* (9, fav), Bach *Mass in B minor* (9, fav), Handel *Dixit Dominus* (9, fav), Lotti *Crucifixus* (8), Pärt *Cantus* (9).
    3. **Minor-key Romantic piano concertos & narrative piano drama** also score **+1.0 above average** (Concertos 8.3 over 10 works): Rachmaninoff *PC2* (10) & *PC3* (9), Chopin *PC1* (9), *Ballades 1 & 4* (9), *Nocturnes* (9), Tchaikovsky *PC1* (9), Schumann *PC* (8), Ravel *Gaspard* (8).
    4. **Caution on double-counting in `marks.json`:** Chopin's Ballades are scored **three times** (`chopin.ballade1` = 9, `chopin.ballade4` = 9, `chopin.ballades` = 9, plus `ballade2` = 7, `ballade3` = 7), Mozart's Requiem **twice** (whole + Kyrie, both 9), and Bach's *Musical Offering* **twice** (whole + Ricercar a 6, both 7). That slightly inflates Chopin and Choral averages.
  - **Ten unheard works already in the list this listener should hear next:**
    1. **`franck.pcf` — César Franck: *Prélude, Choral et Fugue* (1884):** You gave Franck's *Op. 18* a 9 (fav) and Bach's *WTC I* a 10; this is the exact Romantic bridge between them, fusing cyclic harmony, chorale, and a monumental final fugue.
    2. **`durufle.requiem` — Maurice Duruflé: *Requiem*, Op. 9 (1947):** Direct spiritual heir to Fauré's Requiem (your 9 fav), built entirely on Gregorian chant and luminous organ/orchestral harmonies.
    3. **`chopin.preludes` — Frédéric Chopin: *24 Preludes*, Op. 28 (1839):** Links your 10 (*WTC I*) to your 9s (*Chopin Nocturnes/Ballades*); compact, dark, and deeply contrapuntal in places (especially Nos. 2, 4, 18, 20, 24).
    4. **`bach.passacaglia` — J.S. Bach: *Passacaglia and Fugue in C minor*, BWV 582 (c. 1710):** You gave Bach's *BWV 542* a 10, *BWV 543* a 9, and Buxtehude's *Passacaglia* an 8; this is the towering fusion of both.
    5. **`brahms.pc1` — Johannes Brahms: *Piano Concerto No. 1 in D minor*, Op. 15 (1858):** Concertos are +1.0 above your average and Brahms's *Requiem* is a 9; this stormy, tragic minor-key concerto hits that exact vein.
    6. **`beethoven.op110` (or `beethoven.op131`) — Beethoven: *Piano Sonata No. 31 in A♭*, Op. 110 (1821) / *String Quartet No. 14*, Op. 131 (1826):** Both combine lament (*arioso dolente* / slow C♯ minor fugue) with towering late-Beethoven counterpoint—far closer to your core taste than *Eroica*.
    7. **`shostakovich.op87` — Dmitri Shostakovich: *24 Preludes and Fugues*, Op. 87 (1950–51):** You gave Bach's *WTC I* a 10 and Shostakovich's *Cello Concerto No. 1* a 7; start with No. 4 in E minor, No. 15 in D♭, and the huge No. 24 in D minor.
    8. **`verdi.requiem` — Giuseppe Verdi: *Requiem* (1874):** Completes the great Requiem quartet alongside your 9s for Mozart, Brahms, and Fauré—dramatic where Fauré is serene, with a blazing closing double fugue (*Libera me*).
    9. **`rachmaninoff.symdances` (or `rachmaninoff.isle`) — Rachmaninoff: *Isle of the Dead*, Op. 29 (1909):** Combines your love of Rachmaninoff (8.2) with *Dies irae* lament and dark brooding atmosphere.
    10. **`victoria.requiem` — Tomás Luis de Victoria: *Officium defunctorum* (1605):** You loved Lotti's *Crucifixus* (8) and Pärt's *Cantus* (9); this 6-voice Spanish Renaissance Requiem is pure dark polyphonic mourning.
  - **Composers/repertoire the marks say they would love that the list is thin on:**
    - **North German organ school** between Sweelinck and Bach (**Nicolaus Bruhns**, **Georg Böhm**, **Vincent Lübeck** — all absent!).
    - **French symphonic organ school** after Franck (**Louis Vierne** has only 2 works, **Charles-Marie Widor** only 1, **Maurice Duruflé** 4, **Marcel Dupré** and **Jehan Alain** absent).
    - **Russian contrapuntal/pianistic Romantics** (**Sergei Taneyev** has only 3 works, **Nikolai Medtner** 5 with 0 guides).
  - **Where low scores point to a poor first work or recording, not a dislike:**
    - **Scarlatti (5.3 over 3 works):** `K. 30` ("Cat's Fugue", 5) has no starter recording and `K. 141` (5) is a brittle, percussive toccata. A listener who loves lyrical minor-key keyboard poetry should try **Horowitz or Pletnev** playing **`K. 87` (already their highest Scarlatti at 6), `K. 466`, or `K. 32`** on modern piano rather than clattering harpsichord showpieces.
    - **Debussy (6.0 over 2 works):** Starting Debussy with the austere late *12 Études* (5) before *Préludes Book I* (*La cathédrale engloutie*!) or *La mer* is starting on hard mode.
    - **Beethoven (6.7) & Brahms symphonies (6–7):** Strikingly, *Eroica* (6), Brahms *Symphony No. 4* (6), and Zelenka *Trio Sonata No. 5* (6) are all marked **Favourite** despite 6s! That suggests either early scale drift (from before the 1–10 scale settled) or a tepid recording—not genuine dislike.
    - **Ligeti (5.5):** Scores rose monotonically (`Atmosphères` 4 → `Lux aeterna` 5 → `Musica ricercata` 6 → `Études` 7) as the music became more rhythmic and pianistic. The listener doesn't dislike modern music (Pärt 9, Ravel *Gaspard* 8, Ligeti *Études* 7)—they dislike static sound-mass/aleatoric conceptualism (`Cage 4'33"` = 1).
- **Proposed change:** Use this taste profile to guide both the `nextPicks()` redesign and the next wave of catalogue/guide additions.

### As a course: strong encyclopaedia, missing an explicit sequence and beginner scaffolding

- **Where:** Catalogue default view (`fugue-list/page.html`, `genre.json`), Help popover (`#pop-help`)
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — bridges the gap between "reference catalogue" and "tool for learning classical music history"
- **Work:** medium — change default sort or add a "Learning paths" drawer + beginner glossary
- **Evidence:** `01-first-visit-1440-light.png` shows the cold landing screen: **A–Z order** opens on Adolphe Adam (1841), Adam de la Halle (c. 1282), and John Adams (1985), jumping across 700 years in three rows.
- **Remark:** Someone *could* learn classical music history here if they knew to open Filters → switch Order to **Oldest first** → switch scope to **Top works** → read the 105 guides in order → switch to Lineage and follow Ideas chronologically. But the page never suggests that path!
  - **What a beginner needs that is missing:** (1) a suggested starting order / 20-work gateway path; (2) approximate durations (so they don't accidentally click a 4-hour Wagner opera or 15-hour *Ring* cycle on a Tuesday night); (3) a glossary accessible from the Catalogue too (Lineage already has a rich `glossary.json` of terms like *ricercar*, *stile antico*, *cyclic form*, *passacaglia*, *da capo aria*, yet Catalogue notes and guides use those exact terms without glossary popups!).
  - **What an experienced listener still gains:** The 14,242-entry complete-works lists, the rigorously sourced 282-link Lineage map, the diverging taste analytics, and the Claude-chat CSV export all remain genuinely rewarding even after years of listening.
- **Proposed change:** Default cold visits (when `fll-filters` is unset) to **Oldest first** or **Top 100 rank** (or add a one-line "New to classical music? Try Oldest first + Top works, or follow an idea in Lineage" inside `#pop-help`), and reuse `LINEAGE.glossary` to hyperlink technical terms inside Catalogue guides as well.

---

## Usability

### Report on the eight tasks (carried out in headless Chrome 159)

1. **Task 1 — 40 minutes tonight, no idea what to hear (Catalogue, *What next*, *Surprise me*; cold & with marks):**
   - *Cold (no marks):* Opening the page showed the floating `#pop-help` box (`01-first-visit-1440-light.png`). Clicking **What next** gave a clear empty state (*"Mark works as heard and score them..."*). Clicking **Surprise me** jumped straight to Schubert's *Symphony No. 9 in C (“Great”)* (`schubert.sym9`, ~55–60 min) and opened the row—**1 click, fast**, *except* there is **no duration anywhere on the row**, so I had no way to tell whether I'd just picked a 4-minute prelude or a 60-minute symphony (or a 3-hour opera)!
   - *With owner's marks loaded:* Clicking **What next** (`04-what-next-1440-light.png`) showed 5 suggestions in 1 click (*24 Preludes* Chopin, *Prélude, Choral et Fugue* Franck, *Fantasia and Fugue on B-A-C-H* Reger, *Six Fugues on B-A-C-H* Schumann, *Piano Concerto No. 2* Medtner). Again, zero durations—so knowing which fits into 40 minutes requires outside knowledge (*24 Preludes* ~40 min, Franck ~19 min, Reger ~18 min, Medtner PC2 ~35 min).
2. **Task 2 — Find every fugue from the Baroque era, then only keyboard ones not heard yet:**
   - *Steps:* (1) Click **Filters** → (2) select **Fugue & canon** in Category → (3) click **Baroque** in the era bar = **63 works by 14 composers** (notice: because `narrowing()` automatically exposes complete-works entries inline when a category is selected, even while the top scope button still shows **Highlights** pressed! That's actually very smart, though visually slightly confusing because **Highlights** stays black/active while complete-works entries appear!). Then (4) select **Keyboard** in Form → (5) tick **Only what I have not heard yet** = **30 works by 10 composers** (`05-task2-baroque-keyboard-unheard-fugues-1440.png`).
   - *Hesitation:* Two controls live in different places—**Era** is on the main toolbar strip, while **Form / Category / Unheard** live inside the **Filters** popover—so when you click **Baroque** on the strip, the Filters popover closes on document click! You have to reopen **Filters** to pick Form and Unheard (extra click).
3. **Task 3 — Open a work by Beethoven, read its guide, start a recording, mark it heard and give it a score:**
   - *Steps:* (1) Click **Beethoven** in the left index rail → (2) click **Symphony No. 5 in C minor** row (`1.4 ms` open time!) → read History & Listening guide (`07-task3-beethoven-sym5-open-1440.png`) → (3) scroll past the guide to click **YouTube** (`Carlos Kleiber · Vienna Philharmonic 1974`) → (4) look for the 1–10 score bar — **it isn't there!** (`hasRateBeforeHeard: false`) → (5) click **Heard** → (6) now the 1–10 scale appears; click **9**.
   - *Friction:* 6 steps instead of 4. Having to mark **Heard** *before* the 1–10 score bar even renders is unnecessary friction (scoring a piece implies you heard it!), and the dark `"Scored 9 out of 10"` toast floats directly over buttons `4–7` of the rating scale (`07-task3-beethoven-sym5-open-1440.png`).
4. **Task 4 — Ratings tab: what the owner likes + judge *What to hear next*:**
   - *Steps:* 1 click on **Ratings** (`08-ratings-1440-light.png`). Immediately legible: 95 scored, 7.3 average, median 7; diverging chart shows Franck (+1.2), J.S. Bach (+1.1), Buxtehude (+1.0), Fauré (+1.0), Rachmaninoff (+0.9), Chopin (+0.8) at top, Scarlatti (−2.0) and Ligeti (−1.8) at bottom; **What stands out** cleanly summarizes −1.5 Modern, +1.1 J.S. Bach, −1.8 Ligeti, +1.0 Concertos, +1.0 Lament & requiem.
   - *Judging What to hear next (batches 1 & 2):* Musically, several picks are strong (Chopin *24 Preludes*, Franck *Prélude, Choral et Fugue*, Reger *B-A-C-H*, Fauré *Nocturne No. 6*), **but half the reasons given are demonstrably false or anachronistic** (detailed in the remark below!). Also, a good teacher seeing +1.0 for *Lament & requiem* and 9s for Fauré/Brahms/Mozart Requiems would immediately suggest Duruflé's *Requiem*, Verdi's *Requiem*, or Bach's *Passacaglia BWV 582*—none of which appear in the top 10.
5. **Task 5 — In Lineage, find who shaped Brahms and what he passed on; follow an idea from first step to last and pick a work:**
   - *Steps:* (1) Click **Lineage** (`626 ms`). Immediately hesitated: **there is no composer search or composer dropdown anywhere on the Lineage tab!** (`hasComposerSearch: false`). I had to visually scan the German lands column across 129 dots and scroll down to 1860–1880 to locate **Brahms** (`brahmsHiddenAtRest: false`, luckily visible at 70% zoom, though 18 other composers' labels are hidden at rest). (2) Click **Brahms** (`11-lineage-1440-brahms.png`): panel shows **Shaped by 8** and **Shaped 4**, but each link card is ~550 px tall, so only 1 link fits on screen and reaching *Shaped 4* requires scrolling ~4,400 px inside the drawer. (3) Select **1722: 24-key cycle (8), heard 2 of 8** in `Follow an idea…` (`12-lineage-1440-idea-key-cycle.png`): very smooth! Panel shows progress bar (`2 of 8`), next work button (`J.K.F. Fischer: Ariadne musica`), all 8 numbered steps, and a chronological Listening sequence at the bottom.
   - *Hesitation:* Clicking a work in the `Next:` line opens the Catalogue row, while clicking a work in the `Listening sequence` at the bottom of the same panel jumps straight to YouTube!
6. **Task 6 — You heard something last week and forgot its name. Find it again:**
   - *Steps:* (1) Click **Ratings** → scroll all the way to the bottom to **Listening log** (`~2,200 px` down). It shows weekly bars and a day-by-day list (`Sunday 13 December: Chávez — Sinfonía india`, `Saturday 12 December: Ligeti...`, etc.). Works well *once you remember it's at the bottom of Ratings*!
   - *Hesitation:* A listener looking in the **Catalogue** (`Filters → Your pieces → Heard`) has **no "Recently heard" sort option** (`Order` only has A–Z, Oldest first, Newest first, Top 100 rank), AND in the Listening log clicking the piece title opens YouTube instead of opening the piece's catalogue entry so you can see its note/guide! Also, 16 older marks have no date (`missing_heardAt_count: 16`) so they don't appear in the day-by-day log at all.
7. **Task 7 — Look up a composer outside the top 100 (Medtner) and inside it (Brahms) with complete works; find a late non-curated work:**
   - *Steps:* (1) Type `Medtner` in Search (`0.3 ms` after 160 ms debounce) → shows all 5 curated Medtner works (`Show 4 more` bypassed automatically by narrowing!). (2) Clear search, jump to **Brahms** via rail → click **Complete works: 205 more** (`56.4 ms` expand time!) → displays 21 grouped headings totaling 217 rows, where late non-curated works like **Op. 122 Eleven Chorale Preludes (1896)** appear cleanly under *Chorale preludes*.
   - *Friction:* Searching `Brahms` in the search box shows 60 rows then `Show 179 more by Brahms` in flat order rather than grouped by heading; finding a *late* non-curated work requires either scrolling past 200+ rows or knowing to use the rail instead of Search, because there is no year sort inside a composer's complete works.
8. **Task 8 — Repeat Tasks 1, 3, and 5 at phone width (390 px), taps only:**
   - *Task 1 (phone):* Toolbar (`17-catalogue-390-light.png`) squeezes search to `"Search compose"` beside 4 unlabelled icon buttons (`40×40 px`). Tapping the compass opens **What next** cleanly (`18-phone-390-what-next.png`), though it fills almost the whole screen with no explicit `×` close button.
   - *Task 3 (phone):* Tapping `☰` → **Beethoven** → **Symphony No. 5** → **Heard** → **9** (`19-phone-390-beethoven-open.png`) revealed **three real mobile problems**: (a) the `"guide"` label is hidden on mobile rows (`guideWordVisible: false`, hidden by `.work-title .cat { display: none }`), so you can't tell which works have guides; (b) the 1–10 score buttons shrink to **~23 × 33 px**—uncomfortably tiny for thumbs; (c) scrolling inside the long guide causes the sticky toolbar + sticky `Ludwig van Beethoven` heading (`176 px` combined!) to slice the text in half vertically.
   - *Task 5 (phone):* Lineage toolbar wraps into **3 rows (229 px tall)** (`21-lineage-390-light.png`), `France & Low Countri` clips at the right edge, finding Brahms requires two-dimensional panning with no search box, and tapping Brahms opens a **608 px bottom sheet** (`22-lineage-390-brahms-sheet.png`) that covers **99% of the map** (only 7 px peeks above it!).

### Additional usability checks

- **First visit (cold):** The `#pop-help` popover explains the page clearly (`01-first-visit-1440-light.png`), though it has no `×` close button (you must know to click outside or press Escape) and covers half the first three composers. The **empty Ratings tab** (`02-empty-ratings-1440-light.png`) has clean onboarding copy, *but* displays the entire **"Take your ratings elsewhere"** export section (`Copy for a Claude chat` / `Copy as CSV`) even when there are **0 scores**!
- **Keyboard and screen reader:** Very strong fundamentals overall—**0 unnamed visible buttons**, `role="tablist"` / `role="tab"` / `aria-controls` on the mode tabs, all 129 Lineage SVG nodes have `tabindex="0"`, `role="button"`, and descriptive `aria-label`s, and focus is restored after row redraws (`page.html` line 2209). **Gaps found:** (1) `#catalogueView`, `#ratingsView`, `#lineageView` lack `role="tabpanel"` (the tabs reference them via `aria-controls`, so `tabpanel: 0` is an incomplete ARIA tab pattern); (2) there is **no "Skip to main content" link** (a keyboard user must tab through the header, tabs, and 319 composer links in the left rail before reaching the search bar or first work!); (3) `Escape` closes popovers (`line 2120`) but does not return focus to the trigger button, and does not clear a Lineage selection or close the mobile sheet; (4) `header` landmark count is `320` because every composer uses `<header class="comp-head">` inside `<article>` (acceptable in HTML5, though noisy in some screen-reader landmark lists).
- **Speed:** Impressively snappy for a 1.96 MB zero-dependency file! Cold `DOMContentLoaded` + first paint is sub-second; switching from Highlights to **All** (1,447 rows) took **47.5 ms**; filtering to **Baroque** took **11.9 ms**; opening a row took **1.4 ms**; expanding all **217 Brahms works** took **56.4 ms**; switching to **Lineage** and drawing 129 nodes + 282 curves took **626 ms** (one-time). Zero layout jank or console errors.
- **Wording:**
  - `page.html` lines 3345–3346 still say `"No earlier/later influence is documented well enough for this pilot."` — leftover `"pilot"` wording.
  - `Top works` vs `Highlights` vs `All`: on a first visit, the difference between *Top works* (666) and *Highlights* (758 — only 92 works more!) is barely noticeable and forces two near-identical tiers in the primary switch.

---

### What next gives false and anachronistic reasons

- **Where:** `fugue-list/page.html`, `nextPicks()` (`lines 1755–1809`)
- **Kind:** wrong
- **How sure:** high
- **Gain:** large — restores trust in the page's flagship recommendation feature
- **Work:** small — ~25 lines of JS in `nextPicks()`
- **Evidence:** Screenshot `04-what-next-1440-light.png` and `remarks/antigravity/browser_audit_report.json` (`task1_marked_what_next`). With the owner's marks loaded, the top 10 suggestions include:
  - **Schumann, *Six Fugues on B-A-C-H*:** *"You gave **The Art of Fugue** by J.S. Bach a 10. Schumann took this from J.S. Bach: **The WTC** as daily bread..."* (self-contradictory in one sentence).
  - **Medtner, *Piano Concerto No. 2* (1927):** *"You gave **Piano Concerto No. 2** by Rachmaninoff a 10. **Medtner took this from Rachmaninoff**: Two Russian pianist-composers in exile..."* (Medtner's link is to Rachmaninoff's **PC4**, 1926, and is a `circle` mutual dedication, not taking PC2 from 1901).
  - **Taneyev, *Prelude and Fugue in G♯ minor* (1910):** *"You gave **Piano Concerto No. 2** by Rachmaninoff [1901] a 10. **Rachmaninoff took this from Taneyev**: Strict counterpoint..."* (chronologically impossible—Taneyev's piece is 9 years *after* PC2!).
  - Furthermore, `took` hardcodes `"took this from"` for every non-`reacted` link, even when `L.ideaStatus === "unproven"` or `L.type === "met" / "championed" / "circle"`.
  - Finally, composer-level Lineage links score `s.r * 10 + 3` (**103** for any 10-rated composer), while that composer's own unheard top works score `Math.round(m * 10) - 16` (**68** for Bach at 8.4), so tangential links always drown out a favourite composer's own top works.
- **Remark:** The bug comes from lines 1781–1782 reusing `gave(s) + took` (which refers to `s.w`, whatever work you scored highest by that composer) even when `s.w` is **not** one of the two pieces on link `L` (`a` or `b`).
- **Proposed change:**
  1. Split the reason text cleanly: only say *"X [verb] Y"* using the actual `L.type` (`taught`, `championed`, `studied`, `modelled`, `circle`, `met`) and skipping `L.ideaStatus === "unproven"` when claiming musical transmission.
  2. When matching at the *composer* level (`likedBy[L.from]` / `likedBy[L.to]`, where `s.w` is neither `a` nor `b`), phrase it honestly: *"You rate **Rachmaninoff** highly (up to 10). In Lineage, Rachmaninoff and **Medtner** are linked:"* instead of pretending Medtner took Rachmaninoff's PC2!
  3. Raise a high-rated composer's own unheard top works from `m * 10 - 16` to `m * 10 + 1` so genuine core works by Bach, Rachmaninoff, Franck, and Fauré compete fairly with indirect links.

### Lineage has no way to search or jump to a composer

- **Where:** `fugue-list/genre.json` (missing `text.mapLink`) and `fugue-list/page.html` (Lineage toolbar `#lineageView .lin-bar`, lines 820–839)
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — solves the #1 friction point in Task 5 on both desktop and mobile
- **Work:** small — 1 line in `genre.json` + ~35 lines for a composer select/search in `.lin-bar`
- **Evidence:** `page.html` lines 880–881 already implement `MAPPLACES` and a Catalogue → Lineage jump button whenever `GENRE.text.mapLink` is set, yet `genre.json` omits `mapLink`, so **zero** composers in the Catalogue link to Lineage (`03-catalogue-1440-light.png`, `06-filters-popover-1440.png`). Inside Lineage (`10-lineage-1440-light-rest.png`), `#linIdea` is the only dropdown and there is no composer finder.
- **Remark:** Without either entry point, finding a specific composer on a 129-node, 7-region, 500-year map is a game of Where's Waldo—especially on a 390 px phone.
- **Proposed change:**
  1. Add `"mapLink": "On the Lineage map"` to `text` in `fugue-list/genre.json`.
  2. Add a `<select id="linComp" aria-label="Find a composer">` (or lightweight `<input list="linCompList">`) next to `Follow an idea…` in `.lin-bar`, sorted A–Z with link counts, that calls `linSelect("node", id)` and scrolls the composer into view. See `remarks/antigravity/mockup-3-lineage-toolbar-and-cards.html`.

### Clicking a work title does two opposite things on the Ratings and Lineage tabs

- **Where:** `fugue-list/page.html`, `backlogRow()` (line 1740), `rankList()` (line 1746), `logHtml()` (line 1871), `linIdeaPanel()` Listening sequence (line 3459) vs `nextBlock()` (line 1816) and `linIdeaPanel()` `Next:` button (line 3428)
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — eliminates jarring external-tab surprises and makes the Listening Log useful for revisiting guides and notes
- **Work:** small — switch catalogue-backed items in `rankList`, `logHtml`, `backlogRow`, and `linIdeaPanel` to `data-act="nextopen"` / `revealWork(w.id)` with an explicit small `▶` play icon beside them
- **Evidence:** Inspected directly in `page.html` lines 1740–1872 and 3428–3461, and verified in `browser_audit_report.json` (`task4_ratings_and_what_next.highestLinks` all point to `youtube.com/results`).
- **Remark:** On the Ratings tab, clicking a title under **What to hear next** opens the work in the Catalogue; clicking a nearly identical title right below it under **Your highest**, **Your lowest**, or **Listening log** unexpectedly spawns a YouTube tab! On a Lineage Idea panel, clicking the `Next:` work title at the top opens the Catalogue, while clicking the exact same work in the `Listening sequence` at the bottom spawns YouTube.
- **Proposed change:** Make clicking any catalogue work's title consistently open it in the Catalogue (`revealWork(w.id)`), and add a compact `▶` icon link on the right for direct YouTube playback—matching the Catalogue row's own grammar.

### Empty Ratings tab displays dead Export buttons, and Catalogue lacks a "Recently heard" sort

- **Where:** `fugue-list/page.html`, `renderRatings()` (lines 1900–1905) and `#sortSel` (lines 784–789)
- **Kind:** could be better
- **How sure:** high
- **Gain:** small — cleaner first-visit experience and faster recall for Task 6
- **Work:** small — hide `exportHtml` when `!pieces.some(p => p.heard)` and add a `heard` sort option or shortcut to the Listening log
- **Evidence:** Screenshot `02-empty-ratings-1440-light.png` shows `Copy for a Claude chat` and `Copy as CSV` prominently when 0 works are heard/scored.
- **Proposed change:** Omit `exportHtml` in the `!n && !backlog.length` empty state; replace it with a helpful button `"Browse top works in the Catalogue"`. In `#pop-filters`, when `F.mine === "heard"`, offer a `"Most recently heard"` sort option (or a `"See your Listening log"` link).

### Leftover "pilot" wording in Lineage and incomplete ARIA tabpanel / skip-link support

- **Where:** `fugue-list/page.html` lines 3345–3346 (`"for this pilot"`), lines 734/810/819 (missing `role="tabpanel"`), top of `<body>` (no skip link), line 2120 (`Escape` focus return)
- **Kind:** could be better
- **How sure:** high
- **Gain:** small — polishes voice and brings keyboard/screen-reader navigation up to WCAG best practice
- **Work:** small — 10-line template edit
- **Evidence:** Verified in `page.html` and `browser_audit_report.json` (`landmarks.tabpanel: 0`, `hasSkipLink: false`).
- **Proposed change:** Change lines 3345–3346 to `"No earlier influence is recorded on the map yet."` / `"No later influence is recorded on the map yet."`; add `role="tabpanel" aria-labelledby="mode-catalogue"` (etc.) to `#catalogueView`, `#ratingsView`, `#lineageView`; add a visually hidden `<a class="sr skip" href="#catalogList">Skip to works</a>` at the top of `<body>`; and return focus to the invoking `[data-pop]` button on `Escape`.

---

## Design

### Overall aesthetic verdict

The **"printed catalogue marked with a yellow highlighter"** concept is genuinely successful in light mode (`03-catalogue-1440-light.png`, `07-task3-beethoven-sym5-open-1440.png`, `08-ratings-1440-light.png`). Yellow is disciplined and strictly reserved for user marks (heard noteheads, favourite stars, score pills, progress bars, histogram/diverging bars, and Lineage heard dots & path counts), while active UI controls stay ink. Contrast in light mode is clean (`--ink #15171a` on `--paper #f4f5f2` ≈ 16:1; `--soft #595e62` on `#f4f5f2` ≈ 6.0:1, passing WCAG AA).

**Does the highlighter survive dark mode?** Mostly yes for text and score pills (`14-catalogue-open-row-1440-dark.png`: `#15171a` dark ink on `#f4cb1f` yellow pops beautifully), **but three dark-mode tokens break the spell** (`14-catalogue-open-row-1440-dark.png`, `15-ratings-1440-dark.png`, `16-lineage-1440-dark.png`):
1. **Harsh white borders around yellow fills:** `.hist div`, `.dv-bar`, and `.is-heard .nh ellipse` all use `border/stroke: var(--ink)`, which turns `#15171a` black ink into `#edebe5` bright white outlines around bright yellow bars and noteheads!
2. **Muddy olive dashed bars:** In `15-ratings-1440-dark.png`, `Franck 2` and `Scriabin 2` use `color-mix(in srgb, var(--hl) 45%, var(--paper))`, which mixes yellow with dark `#16181a` into a dull khaki/olive brown.
3. **Glaring white active chips:** In `16-lineage-1440-dark.png`, `Heard layer` (`background: var(--ink)`) turns into a bright off-white block that competes harder for attention than the map itself.

*(Fix demonstrated in `remarks/antigravity/mockup-2-opened-row-and-mobile-rating.html`.)*

---

### Catalogue toolbar clips Late Romantic, Modern and Contemporary at 1440 px, and hides button labels on phone

- **Where:** `fugue-list/page.html` (`.shell`, `.strip`, `.bar-row`, `@media (max-width: 600px)`, lines 69, 109–121, 356–374)
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — fixes the very first visual impression on both desktop and phone
- **Work:** small — CSS layout tweak
- **Evidence:** Screenshots `03-catalogue-1440-light.png` (at 1440 px, `Late Romantic`, `Modern`, and `Contemporary` are faded/clipped off the right edge of `.strip` because the main column is capped at `50rem`) and `17-catalogue-390-light.png` (at 390 px, `"Search compose"` is truncated inside a narrow box beside four unlabelled icon buttons `☰`, sliders, compass, shuffle, while *every* era past `"All eras"` is scrolled off-screen).
- **Remark:** On a 1440 px monitor with ~280 px of unused margin on the right, making the user horizontally scroll to reach Modern or Contemporary is unnecessary friction. And on a 390 px phone, hiding labels on all four toolbar buttons turns *What next* (compass) and *Surprise me* (shuffle) into mystery icons.
- **Proposed change:** Widen the main desktop column slightly (`minmax(0, 56rem)`) and tighten `.eras button` padding so all 8 eras fit cleanly on one line; on phones (`<=600px`), give Search its own full-width top row, place the 4 buttons in a 4-column labelled bar below it, and swap the horizontal era strip for a compact native `<select>` beside `Top | Highlights | All`. **Shown in:** [mockup-1-catalogue-toolbar-and-opening.html](antigravity/mockup-1-catalogue-toolbar-and-opening.html).

### Opened row buries Play and Scoring below the guide, and hides the 1–10 bar until Heard is clicked

- **Where:** `fugue-list/page.html`, `moreHtml()` (lines 1355–1394) and `.scale`, `.acts`, `.comp-head` mobile styles (lines 246–255, 356–374)
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — cuts Task 3 steps, makes mobile scoring usable by thumbs, and eliminates sticky-header text slicing on phones
- **Work:** small — reorder HTML inside `moreHtml()` + add 5×2 mobile grid for `.scale`
- **Evidence:** Screenshots `07-task3-beethoven-sym5-open-1440.png` (Play/Spotify/Heard sit at the bottom below 250 words of guide; `Op. 67` and `1808` are repeated immediately below the row line; dark toast `"Scored 9 out of 10"` obscures buttons `4–7`) and `19-phone-390-beethoven-open.png` (1–10 buttons are cramped into ~23 px widths; `Heard` wraps orphaned onto a second row; sticky `Ludwig van Beethoven` heading + toolbar consume 176 px and slice `"First performed on 22 December 1808..."` horizontally; `"guide"` badge is hidden on mobile rows by `.work-title .cat { display: none }`).
- **Remark:** The most natural workflow when opening a work is: read the one-line note → hit Play → read the Listening guide *while* listening → tap a score 1–10 when finished. Putting the Play & Mark controls *below* the guide forces a round-trip scroll, and hiding the 1–10 scale until `Heard` is clicked adds an unintuitive extra click.
- **Proposed change:**
  1. Place a compact **Listen & Mark box** (starter recording + YouTube / Spotify / IMSLP + Favourite / Heard + always-visible 1–10 score bar where clicking a number auto-marks Heard) **above** the History and Listening guide.
  2. Drop duplicate `cat` and `year` from `.facts` on desktop (keep only when hidden on mobile).
  3. On `<=600px`: render `.scale` as a `5×2` grid of `44 px`-tall buttons, render `.acts` as a clean `2×2` grid, keep a distinct `.gbadge` (`Guide`) visible on mobile rows instead of hiding it with `.cat`, and disable `position: sticky` on `.comp-head` on phones so long guides have the full viewport height.
  4. Anchor `.toast` to the top-right or bottom-right (or fade higher) so it doesn't sit over the 1–10 score buttons.
  - **Shown in:** [mockup-2-opened-row-and-mobile-rating.html](antigravity/mockup-2-opened-row-and-mobile-rating.html).

### Lineage reading panel shows only one link at a time and covers the map

- **Where:** `fugue-list/page.html`, `linCard()` (lines 3205–3230), `LS.guide` default (line 2465), and Lineage mobile CSS (`.lin-bar`, `.lin-panel`)
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — makes Lineage genuinely explorable on desktop and usable on phone
- **Work:** medium — compact card layout with `<details>` + mobile toolbar/sheet tuning
- **Evidence:** Screenshots `10-lineage-1440-light-rest.png` (Guide drawer opens automatically at rest and covers *Iberia & Americas* and *Nordic*), `11-lineage-1440-brahms.png` (Brahms's outbound link to Barber runs straight behind the 368 px floating drawer; only **1** of Brahms's 12 links fits in the 773 px panel), `21-lineage-390-light.png` (3-row toolbar takes 229 px / 27% of the phone screen and clips `"France & Low Countri"`), and `22-lineage-390-brahms-sheet.png` (the mobile bottom sheet spans `y=236` to `y=844`, leaving only **7 px** of the map visible above it!).
- **Remark:** The Lineage map itself has great visual calm when hovered or selected, and sizing yellow dots by works heard is a clever touch (though watch for big dots like Bach's `11` works overlapping adjacent unlabeled dots like Zelenka in `10-lineage-1440-light-rest.png`). What undermines it is the oversized drawer/sheet and 550 px link cards that hide the big picture of *Shaped by* vs *Shaped*.
- **Proposed change:**
  1. Keep the Guide drawer **closed at rest** on desktop (or show a small dismissible 1-line tip banner), so all 7 regions are visible immediately.
  2. In a composer's panel, render each link as a compact ~110 px summary card (`Schumann → Brahms · 1853 · Championed`, one-line idea, piece links) with `<details><summary>Listen for, context & source</summary>`—just like the Idea panel already does!—so 5–6 links fit in view and *Shaped* is immediately reachable.
  3. On `<=600px`, compress `.lin-bar` to 2 rows (~92 px) and cap `.lin-panel` at `55dvh` so 40% of the map stays visible above the sheet.
  - **Shown in:** [mockup-3-lineage-toolbar-and-cards.html](antigravity/mockup-3-lineage-toolbar-and-cards.html).

### Ratings layout polish: asymmetric whitespace and mobile segmented control clipping

- **Where:** `fugue-list/page.html`, `.r-grid`, `.r-h .seg` (lines 280–285, 373)
- **Kind:** could be better
- **How sure:** high
- **Gain:** small — tighter visual balance on desktop and prevents hidden tabs on phone
- **Work:** small — CSS tweak
- **Evidence:** Screenshots `08-ratings-1440-light.png` (left column under the histogram has a tall empty gap while the right diverging chart extends down; `Against your average of 7.3` wraps the 6-button `.seg` onto an awkward right-aligned second row above the underline), `09-ratings-lower-1440-light.png` (another empty void under *What stands out* beside *What to hear next*), and `20-ratings-390-light.png` (`Top works` is clipped off the right edge of `.seg` with no fade hint).
- **Proposed change:** Move **What stands out** directly underneath the histogram in the left column (balancing the tall diverging chart on the right!), put the `.seg` group cleanly below the heading border instead of inside `.r-h`, and apply the same right-edge scroll fade mask (`.more-r`) to `.r-h .seg` on narrow screens.

---

## New ideas

### Compare it with the best

1. **BBC Radio 3 — *Building a Library*** ([bbc.co.uk/programmes/b006tn49](https://www.bbc.co.uk/programmes/b006tn49))
   - *What it does better:* Explains **why** one recording beats another (tempo, acoustic, period vs modern instruments, orchestral balance) rather than naming a performer without rationale.
   - *What this list does better:* Gives you the whole repertoire in one searchable, trackable page with personal scores, progress bars, and historical influence mapping—*Building a Library* is episodic radio/podcast archives with no personal tracking or cross-work structure.
2. **Apple Music Classical** ([classical.apple.com](https://classical.apple.com))
   - *What it does better:* Instant lossless audio playback inside the app, exact movement-by-movement durations, composer portraits, and curated beginner "Story of Classical" audio-guided playlists.
   - *What this list does better:* **Far deeper musical teaching and historical honesty.** Apple Music Classical has nothing remotely like the 282-link sourced Lineage map, the diverging personal taste analytics against your own average, or the honest "disputed / unproven" scholarly flags.
3. **Alex Ross — *The Rest Is Noise* Audio Guide** ([therestisnoise.com/audio](https://www.therestisnoise.com/audio))
   - *What it does better:* Weaves works into a continuous historical narrative with chapter-by-chapter listening sequences and exact timestamped listening cues tied to prose.
   - *What this list does better:* Covers 900 years (not just the 20th century), scales to 319 composers and 14,242 works, and lets the listener log, rate, filter, and analyse their own evolving taste.

### Add approximate durations and a length filter

- **Where:** `fugue-list/data/*.js` (optional `dur` field in minutes on curated works), `page.html` (work row & Filters / What next)
- **Kind:** new idea
- **How sure:** high
- **Gain:** large — directly solves the real-world "I have 40 minutes tonight" decision (Task 1)
- **Work:** medium — populate approximate durations (~1,447 numbers, or start with the 666 top works) and display `~33 min` on the row and inside *What next*
- **Evidence:** Task 1 in headless Chrome showed *Surprise me* opening Schubert's ~60-minute *Great* Symphony with zero indication of length; Wagner's 15-hour *Ring* sits right next to his 20-minute *Siegfried Idyll* with identical visual weight.
- **Remark:** Knowing whether a piece takes 8 minutes or 3 hours is the single most practical piece of metadata a classical listener needs before pressing play.
- **Proposed change:** Add an optional minute duration to curated work tuples (or a separate `data/durations.json` map keyed by `composer.work` so existing tuple shapes don't even break!), show `~33 min` softly beside the year, and add a length filter (`Under 15 min`, `15–45 min`, `Over 45 min`) to Filters and *What next*.

### Add 1-sentence "Why this recording" notes and period-vs-modern tags on starter recordings

- **Where:** `fugue-list/data/*.js` / `data/about/*.json`
- **Kind:** new idea
- **How sure:** medium
- **Gain:** medium — helps listeners understand *what* they are hearing (e.g., harpsichord vs piano, period strings vs Berlin Philharmonic, 1952 mono vs modern stereo)
- **Work:** medium — start with the 105 works that already have guides
- **Evidence:** Comparing against BBC Radio 3 *Building a Library* and observing `bach.wtc1`, `mozart.requiem` (Böhm 1971), and `chopin.sonata2` (Rachmaninoff 1930).
- **Remark:** For Baroque and Classical works especially, the choice between a period-instrument recording (e.g., Gardiner, Koopman, Herreweghe) and a Romantic/modern one (Karajan, Böhm, Richter) changes the listening experience dramatically—and can make or break a listener's score (e.g., Scarlatti on harpsichord vs piano).
- **Proposed change:** Allow an optional brief tag or parenthetical on recordings (e.g., `Karl Böhm · Vienna Philharmonic (1971 — broad, solemn Romantic reading)` alongside `John Eliot Gardiner (1986 — crisp period instruments)`).

### Reuse Lineage's glossary inside Catalogue guides, and add personal listening notes in the UI

- **Where:** `fugue-list/page.html` (`moreHtml()`, `LINEAGE.glossary`)
- **Kind:** new idea
- **How sure:** high
- **Gain:** medium — helps beginners read guides without leaving the page, and lets the owner record *why* they gave *Eroica* a 6 yet favourited it
- **Work:** small — `page.html` already has `linText()` and `glPop`, and the `pieces` DB schema already supports a `note` field (`fugue-list/README.md` line 100)!
- **Evidence:** `fugue-list/README.md` line 100 states `"Your own state: heard, favourites, 1–10 ratings with ratedAt/heardAt, and notes"`, yet there is currently no text input in the opened row to write or edit a personal listening note. And `glossary.json` explains *passacaglia*, *da capo aria*, *leitmotif*, *stile antico*, *tritone*, *ricercar*, etc., only on the Lineage tab.
- **Proposed change:** Add a small collapsible `"Add a note"` field inside the opened row (persisted to `p.note` in the `pieces` DB) so the owner can jot down which recording they heard or what struck them, and run `linText()` (or auto-match glossary terms) on `History` and `Listening guide` paragraphs.

---

## Checks and code

### Automated script findings (`check_data.py` & `check_urls.py`)

Both scripts are saved in `remarks/antigravity/` (`check_data.py`, `check_urls.py`, `browser_audit.py`) alongside their JSON reports (`data_audit_report.json`, `url_check_report.json`, `browser_audit_report.json`).

1. **URL check (`check_urls.py` — 100 Lineage source URLs + 5 YouTube search + 5 IMSLP search):**
   - **YouTube search URLs:** 5/5 resolved (HTTP 200).
   - **IMSLP search URLs:** 5/5 resolved (HTTP 200).
   - **Lineage `source.url` (100 sampled across all 282):** **93 OK**, **5 HTTP 403** (bot-filtered academic/publisher sites, not necessarily dead), **1 confirmed HTTP 404 dead link**, and **1 connection reset**:
     - **Dead 404:** `vanswieten-mozart-sundays` → `https://www.qub.ac.uk/tomita/bmc1996/KV405art.html` (HTTP 404).
     - **Connection dropped:** `telemann-handel-solomon` → `https://tempestadimare.org/the-sincerest-form-of-flatteryand-flowers-handel-telemann-and-a-lifelong-relationships/` (remote closed without response).
2. **Curated works missing from the same composer's complete-works file (`17` works):**
   - **Real bug (unfinished file):** `weber.freischutz`, `weber.clarinet1`, `weber.invitation` (see remark below).
   - **Set vs individual-work structural split (14 works):** `chopin.ballades`, `chopin.nocturnes`, `chopin.etudes`, `chopin.preludes`, `chopin.scherzos`, `chopin.mazurkas`, `chopin.waltzes`, `corelli.op5`, `corelli.op6`, `beethoven.razumovsky`, `beethoven.op102`, `britten.cellosuites`, `franck.chorals`, `gershwin.preludes` — the curated catalogue lists the whole set, while `complete/<id>.js` lists the individual numbers separately without referencing the set. This creates a subtle scoring trap: in `review/marks.json`, the owner marked *both* `chopin.ballades` (curated) AND `chopin.ballade1..4` (complete), double/triple-counting them in Chopin's average!
3. **Curated internal title collision:** `schubert.d959` and `schubert.d664` both have the exact title `"Piano Sonata in A"` (indistinguishable on mobile where `.cat` is hidden!).
4. **IMSLP `freeIfDiedBy: 1971` verified accurate:** Five composers died in 1972–1975 (`milhaud`, `mosolov`, `dallapiccola`, `shostakovich`, `anderson`). Checked against [IMSLP / University of Waterloo Copyright Guide](https://uwaterloo.ca/copyright-at-waterloo/canadian-copyright-term-extension): Canada extended copyright from life+50 to life+70 on 30 December 2022 *non-retroactively*, freezing the Canadian PD cutoff at death `<= 1971`. `genre.json`'s `1971` is legally spot-on!

---

### Weber's complete-works file stops at Op. 49 and omits all three curated works

- **Where:** `fugue-list/data/complete/weber.js` (lines 2–3)
- **Kind:** wrong
- **How sure:** high
- **Gain:** medium — completes a top-50 composer (#42) whose "Complete works" currently lacks his most famous music
- **Work:** small — finish importing Op. 50–81 and the Jähns stage works from Wikipedia
- **Evidence:** `fugue-list/data/complete/weber.js` lines 2–3 literally say: `// First batch: the first 50 rows of the source's "By opus number" table (Op. 1 to Op. 49)... Op. 50–81, the Jähns-catalogue works... are not yet included; the curated works (Op. 65, Op. 73, Der Freischütz) fall in those later rows.`
- **Remark:** Unlike Bellini, Piazzolla, Kodály, Lassus, and Dowland (acknowledged in `README.md`), Weber's half-finished batch was overlooked and is labelled "Complete works" in the UI while missing *Der Freischütz*, *Euryanthe*, *Oberon*, *Clarinet Concertos 1 & 2*, *Invitation to the Dance*, and the *Konzertstück*.
- **Proposed change:** Complete `data/complete/weber.js` through Op. 81 and J. 277 (*Der Freischütz*), J. 291 (*Euryanthe*), J. 306 (*Oberon*), referencing `freischutz`, `clarinet1`, and `invitation` by their curated IDs.

### Dead Lineage source URL on `vanswieten-mozart-sundays` (HTTP 404)

- **Where:** `fugue-list/lineage/links-bach.json` (or `links-classical.json`), link `vanswieten-mozart-sundays`
- **Kind:** wrong
- **How sure:** high
- **Gain:** small — fixes a broken source link
- **Work:** small — replace one URL
- **Evidence:** `remarks/antigravity/url_check_report.json`: `https://www.qub.ac.uk/tomita/bmc1996/KV405art.html` returned HTTP 404 on 2026-12-18.
- **Proposed change:** Replace the dead QUB URL with an archived Wayback Machine link or the Digital Mozart Edition / Wikipedia entry for [Gottfried van Swieten](https://en.wikipedia.org/wiki/Gottfried_van_Swieten) / [Five Fugues, K. 405](https://en.wikipedia.org/wiki/Adagios_and_Fugues,_K._404a). Also check `telemann-handel-solomon` (`tempestadimare.org` dropped the connection).

### Fragile code in `page.html` and `build.mjs`

- **Where:** `fugue-list/build.mjs` (lines 105, 550–618) and `fugue-list/page.html` (lines 1533–1553, 2100–2210, 2521–2896)
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — prevents subtle future breakage as the catalogue, guides, and Lineage grow
- **Work:** small to medium — targeted hardening
- **Evidence:** Direct code inspection of `build.mjs` and `page.html`.
- **Remark:** Four specific fragility points will cost the owner later:
  1. **`build.mjs` `year()` helper (`line 105`):** `parseInt(String(v).replace(/[^0-9]/g, ""), 10)` strips all non-digits before parsing. Currently safe only because every `born` field has a single 4-digit year (`check_data.py` confirmed 0 bad strings today), **but** if a medieval composer is ever given `"c. 1150–1160"` or `"1300/05"`, `year()` silently produces `11501160` and throws them to the bottom of the era! Use `/\d{4}/` match instead.
  2. **Monolithic single-file template drift (`page.html`, 3,737 lines):** Because `page.html` mixes generic catalogue UI, Spotify regex heuristics (`spFit`/`spPick`), Ratings analytics, and **three** separate Lineage layout engines (`region/calm`, `tree`, `focus`) in one inline ES5 script with ~120 shared mutable globals (`F`, `LS`, `LG`, `openRows`, `catDirty`, `linDirty`), a change to one layout mode easily regresses another (for instance, `nextPicks()` had to manually bootstrap `linBuildData()` on line 1775 because Lineage data is lazily initialized). Splitting `page.html` into source partials (CSS, Catalogue JS, Ratings JS, Lineage JS) concatenated by `build.mjs` preserves the zero-dependency single-HTML output while making edits far safer.
  3. **No automated validation of Lineage chronological causality or `fromPiece`/`toPiece` dates in `build.mjs`:** `build.mjs` checks that `fromPiece` and `toPiece` exist in `workIds`, and that `link.year` is a number, *but never checks* whether `from` was dead before a `met`/`taught`/`circle` link, or whether `toPiece` predates `link.year`—which allowed 15+ chronological mismatches (`copland-ginastera-tanglewood`, `debussy-falla-homenaje`, etc.) to pass `--check` silently. Adding a 10-line warning check in `build.mjs` prevents regressions permanently.
  4. **DOM node replacement race in `syncCatalog()` (`page.html` lines 1533–1553 & 2205–2209):** When clicking `Heard` or `Rate`, `toggleWork()` writes asynchronously to the database; when the snapshot fires, `syncCatalog()` replaces the entire `<li class="piece">` via `li.replaceWith(nr)`. Meanwhile, the click handler on lines 2207–2209 tries to restore focus *synchronously* right after `toggleWork()`—before the async snapshot has actually replaced `li`! In `preview.mjs` (`setTimeout(..., 0)`), focus restoration works only when state updates synchronously, and any open transient UI state inside `.work-more` (such as text selection or future personal-note input!) will be wiped when `li.replaceWith(nr)` runs.
- **Proposed change:** Fix `year()` in `build.mjs` to match the first 4-digit year (`String(v).match(/\d{4}/)`), add Lineage date-causality warnings to `validateLineage()` in `build.mjs`, move focus restoration in `page.html` into `syncCatalog()` using `document.activeElement` metadata, and consider splitting `page.html` into build-time partials while still emitting a single self-contained HTML artifact.
