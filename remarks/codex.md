# A first hearing worth coming back to

Codex · GPT-6 · 17 December 2026 · checkout `a4998a9`

Node 24.22.3 passed validation and built both editions. I used the main local preview in headless Chromium at 1440 × 900 and 390 × 844, with touch emulation on the phone, in light and dark. I loaded the 95 local marks from `review/marks.json` in isolated browser contexts. Any trial scores stayed there. Taste inferences come solely from those marks.

**External facts — not checked.** The proxy returned CONNECT 403 on all 52 [source requests](codex/sources.json) and all 100 [music and score searches](codex/links.json). No external pages opened. Musical descriptions below refer to what the repository says or to proposed listening exercises. I could not verify historical claims or recordings, compare outside guides firsthand, or play audio. I did not test the live artifact, connected Spotify, physical devices, a running screen reader, or every guide or score. Chromium registered no web fonts, so judge the spacing here with fallback type.

## The verdict

The strongest lesson here is buried in a side panel. After a 10 for Bach you can open a prelude by Chopin and ask where the fugue went. The list gives you a musical reason to care about the order of two works.

It is excellent for a curious listener with a name in mind. The notes, persistent index and small marks reward returning. A beginner gets hundreds of first choices and little help choosing a starting point. Someone with forty minutes gets no reliable answer about length. The biggest risk for an experienced reader is that a careful distinction about evidence disappears precisely where the page gives advice.

I would keep the printed page, the long guides and the single file. Give the listener a small decision at the top and a specific sound to recognise at the other end.

## Ten changes in order

1. [Give the first visit a playable pair](#tonight) with a rough time budget and one question.
2. [Tell the truth about the recommendation](#reasons), especially which work supplied the evidence.
3. [Make a star a way in](#stars). Name the first track in large sets.
4. [Give more listeners a teacher](#guides). Commission the next guides by listening problem.
5. [Let people find a composer on the map](#map) and fix the Brahms hit target.
6. [Make the listening route visible](#path) when a historical story branches.
7. [Say when a recording is only a search](#recordings). Fill the most costly gaps first.
8. [Separate full works from parts](#parts) in filters and counts.
9. [Put the cue and recording together](#row) on a narrow screen.
10. [Offer a keyboard route past the index](#keyboard). The search field is currently stop 323 on desktop.

## The three big bets

### A short course through the catalogue

- **Where:** Catalogue, What next and the eight era filters
- **Kind:** new idea
- **How sure:** high
- **Gain:** large — a reason to return for lesson two
- **Work:** large — write and audition short paired lessons
- **Evidence:** [First visit](codex/1440-fresh.png), [curated works](../review/curated-works.md)
- **Remark:** Era order gives a chronology. A course also needs a question that changes as you go. An alphabet beginning with Adam puts a ballet before the first chant, and a rank cannot explain why one should follow the other.
- **Proposed change:** Pilot four sittings with two stops apiece. Start with `anon.dies` and `josquin.avemaria` (when does a new voice enter?). Move to `monteverdi.orfeo` and `mozart.figaro` (who is speaking, and can two people want different things at once?). Try `chopin.preludes` and `franck.pcf` (what makes an ending feel final?), then `shostakovich.op87` and `kapustin.op82` (does the beat make following a second voice easier?). Commission one excerpt, one cue and one return question per stop. These are teaching comparisons, with no claims of transmission. Let a beginner hear before learning terminology, and a returning listener compare another performance.

### Give repeat hearings a place of their own

- **Where:** Ratings → Listening log and the work panel
- **Kind:** new idea
- **How sure:** medium
- **Gain:** large — distinguish a change of mind from a change of performance
- **Work:** large — optional dated entries, export and migration tests
- **Evidence:** [Log](codex/1440-log.png), [marks](../review/marks.md) for `beethoven.sym3`, `brahms.sym4`, `bach.goldberg`
- **Remark:** Two symphonies are favourites with sixes. That is valuable information. A piece can matter to this listener even on a day when it gives little pleasure. The log records when it was marked heard. It cannot answer “Which performance made me reconsider?”
- **Proposed change:** Add “Heard again” with an optional recording, movement, date and a one-line “What changed?” Keep the existing work score and favourite independent. Never turn repeat plays into extra votes in composer averages. Pilot with the two Gould entries already listed for Goldberg. Keep the deliberate absence of a backlog.

### A listening edition of Lineage

- **Where:** Lineage → Follow an idea, beginning with `key-cycle`
- **Kind:** new idea
- **How sure:** high
- **Gain:** large — turn documented research into an ear-training exercise
- **Work:** large — editorial selection, branching and recording cues
- **Evidence:** [First stop](codex/1440-idea.png), [last cards](codex/390-end.png), [route mock-up](codex/path.html)
- **Remark:** Following every source makes a fine research session. Hearing every endpoint of eight links is a very different commitment. Three of the last arrows land on the same Kapustin set.
- **Proposed change:** Give each idea a short listening order alongside the full map. Start with one pair from Bach, one prelude from Chopin and one pair from Shostakovich. Ask the reader to predict the next key, then reveal the existing explanation. Offer Fischer as a look back and the three strands leading to Kapustin as an advanced comparison. Save progress by stable work and movement identifiers. A historical link still needs its own source and confidence.

## Contents

### Fact sample and limits

**Not checked externally.** I attempted 33 works, three per era file across all eight eras, and 15 Lineage records. **0 verified, 0 refuted, 33 works and 15 links unresolved.** The work requests were searches, the link requests used each record's own source URL. The [access log](codex/sources.json) names every attempt. The [sample](codex/audit.json) contains the titles, dates, catalogue numbers, link IDs, URLs and paired works. All 33 work rows agree with their *derived* summary and all 30 link endpoints resolve locally. Neither result independently confirms a date, key, attribution, legend or influence.

Here is my editorial reading of the 15 records, grouped by the question I would take to the source. All historical claims in this table are **not checked**. The same qualification applies throughout the report to every musical and biographical premise drawn from the list.

| Link IDs in `fugue-list/lineage/links-*.json` | Internal evidence and next check |
|---|---|
| `fischer-bach-ariadne` | Step 1 says 1722, the example opens Book II, 1742. The context explains the two dates. Put that explanation beside the play link. |
| `bach-chopin-preludes`, `chopin-scriabin-op11` | 1838 against 1839 and 1896 against 1888–96. Label encounter, completion and range. Check the letter and actual order of keys separately. |
| `bach-hindemith-ludus`, `bach-shostakovich-op87` | The summary promises every major and minor key. The Hindemith step itself describes twelve notes. Mark a change of rule. Distinguish the 1950 event from the 1951 work. |
| `bach-kapustin-op82`, `scriabin-kapustin-op82`, `shostakovich-kapustin-op82` | All land on Op. 82. The latter two name the same publisher biography. Check how far it supports the precise musical comparisons beyond listing models. |
| `bach-schumann-fugues`, `bach-reger-alpha` | Both use `bach.aof`. The Schumann idea talks about the WTC, the Reger text broad admiration. Which claim does the named source support about this specific pair? |
| `bach-franck-pcf`, `rachmaninoff-medtner-dedications` | An accepted model and a documented circle become the same verb in What next. The latter points to Concerto 4. |
| `zelenka-bach-dresden`, `buxtehude-bach-passacaglia` | Keep “unproven” for the idea and “disputed” for the other link visible wherever reused. These are good tests of a summary. |
| `schumann-brahms-neuebahnen` | The source note identifies article, issue and day. Preserve “championed” when showing a paired piece. Verify the quotation and the musical comparison separately. |

<a id="reasons"></a>
### A good pick with the wrong reason

- **Where:** What next, `page.html` lines 1755–1805, `rachmaninoff-medtner-dedications`
- **Kind:** wrong
- **How sure:** high
- **Gain:** large — trust in every recommendation
- **Work:** small — separate the score, link and interpretation in the copy
- **Evidence:** [Fifth suggestion](codex/1440-medtner.png), [source records](codex/audit.json), [marks](../review/marks.md)
- **Remark:** The 10 really is for Rachmaninoff **No. 2**. The link starts at **No. 4**, is typed `circle`, and describes reciprocal dedications. “Medtner took this from Rachmaninoff” silently changes both the premise and the strength of the claim. The same template handles every type except `reacted`. The historical dedications are **not checked**.
- **Proposed change:** “You gave Rachmaninoff’s Second Concerto 10. Try Medtner’s Second. The connection in Lineage is with Rachmaninoff’s **Fourth**. Read about the two dedications.” For indirect matches always name the actual endpoint. Show “Compare these works” for unproven ideas and preserve disputed status. Test both directions of a link.

<a id="stars"></a>
### Give each large star a small entrance

- **Where:** `data/3-baroque-b.js` Bach, `5-romantic-a.js` Chopin, `7-modern-b.js` Sorabji and Cage, `8-contemporary.js` Pärt
- **Kind:** taste
- **How sure:** high
- **Gain:** large — someone can act on a star tonight
- **Work:** medium — add a starting movement to the longest sets
- **Evidence:** [Starred works](../review/top-works.md), [first random pick](codex/1440-random.png), [phone draw](codex/390-markedrandom.png)
- **Remark:** A star currently means both “important” and “hear first”. `bach.brandenburg`, `chopin.ballades`, `sorabji.opus` and `kapustin.op82` ask very different things of someone who presses play. Sorabji's own note says four hours. I would keep the composer. Cage's three stars give no order at all.
- **Proposed change:** Keep Smith's ranking and caps. Add “Start with No. 5, first movement. When does the accompanist take over?” to Brandenburg. Offer Ballade 1 before the set, one named prelude and fugue before Op. 82, and an auditioned excerpt before Sorabji. Lead Cage with `sonatas` and the sound of the altered piano. For this listener surface `part.cantus` ahead of `part.fratres` on a first-hearing route, keeping the catalogue stars intact.

### Where I would widen the list

- **Where:** [Composer table](../review/composers.md), [works](../review/curated-works.md), `lineage/places.json`
- **Kind:** could be better
- **How sure:** medium
- **Gain:** large — hear an unfamiliar tradition twice before judging it
- **Work:** medium — paired notes and recordings first, research new names separately
- **Evidence:** [Recount by form](codex/audit.json), composer rows for `sor`, `barrios`, `price`, `smyth`, `chin`, `takemitsu`
- **Remark:** Medieval has 9 composers and 19 curated works, Classical 17 composers, Modern 81. Of 1,447 works, only 23 are solo instrument outside Keyboard, against 294 Keyboard and 343 Orchestral. Sor and Barrios each have one. The nationality column gives one Japanese and one South Korean entry, and the Mexican selections for Chávez and Márquez offer one work each. These labels measure the catalogue's framing, not cultural identity. The more striking omission is often a second encounter.
- **Proposed change:** Pair Sor's `mozart` with Barrios's `catedral` for a guitar lesson. Promote `price.pc` alongside `price.sym1` and `smyth.mass` alongside `smyth.wreckers`. Pair `chin.vc` with `chin.etudes` and `takemitsu.november` with `takemitsu.requiem`. Research further listening by composers working in Africa and East Asia before expanding already deep keyboard lists. I have no externally verified new composer entries to submit.

### The first holes I would research in the map

- **Where:** `lineage/places.json`, `data/8-contemporary.js` → `gubaidulina.offertorium`, [ideas](../review/lineage.md)
- **Kind:** could be better
- **How sure:** medium
- **Gain:** medium — continue beyond familiar endpoints
- **Work:** large — establish evidence before placing any new arrow
- **Evidence:** [Composer link counts](../review/composers.md), [catalogue](../review/curated-works.md). External history **not checked**.
- **Remark:** 122 of 319 composers are placed. The catalogue itself invites the reader to ask about Bach in *Offertorium*. A listener who just scored the Musical Offering cannot pursue that question on the map. Duruflé is another dead end for someone arriving via a requiem.
- **Proposed change:** Prioritise Gubaidulina, Duruflé, Pärt, Lili Boulanger and Strozzi. First look for a composer statement or score analysis identifying the theme in *Offertorium*. For the others research named teachers, editions and documented performances. Keep a shared text, dedication or resemblance as a listening comparison until transmission can be sourced. I propose no new factual edge or confidence grade without that evidence.

### Trade an adjective for a listening test

- **Where:** `data/7-modern-a.js` → `price.pc`, `7-modern-b.js` → `bacewicz.strings`, `8-contemporary.js` → `saariaho.amour`, `6-late.js` → `bortkiewicz.pc1`
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — make short notes useful before pressing play
- **Work:** small — audition and edit these four first
- **Evidence:** The quoted rows above and `part.cantus`, whose note supplies a scale, five speeds and a bell. Sound details **not checked**.
- **Remark:** “Lyrical and dance-filled” and “Driving, bright and Baroque in spirit” can swap pieces too easily. “A troubadour loves a countess he has never seen” gives a plot. “Lush and lyrical, in the Rachmaninoff tradition” tells me whose shadow to hear.
- **Proposed change:** Test these prompts against the recordings. Price — “Where does the singing line turn into a dance? Try to catch the change without a movement break.” Bacewicz — “Follow the lowest strings. Do they drive the beat or answer the tune?” Saariaho — “With your eyes shut, what makes the lovers sound far apart?” Bortkiewicz — “When the piano takes a long melody, which orchestral voice would you miss if it fell silent?”

<a id="guides"></a>
### A guide earns its space when I know where to put my ear

- **Where:** `fugue-list/data/about/<composer>.json`, ten full History and Listening pairs below
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — help a listener recover their place without a score
- **Work:** medium — add a cue to each guide and commission five more
- **Evidence:** [Guide files](../fugue-list/data/about/), [Beethoven open](codex/1440-fifth.png). Text assessment only. History, sound and recording timings **not checked**.
- **Remark:** The strongest guides turn a story into a prediction. The weakest leave the listener doing analysis on the first pass. Keep the detail. Give it a simple first pass and a demanding second one.
- **Proposed change:** Put a movement or sung word and one action before the long guide. Here is my edit sheet.

| Guide | What earns its place | What I would change |
|---|---|---|
| `handel.zadok` | Best first lesson. The coronation sets the scale. Waiting for the first word is a task anyone can do. | Ask “When would you have brought the choir in?” Let the reader guess before showing the minute estimate. |
| `beethoven.sym5` | The cold four-hour concert is memorable. The oboe interruption and drum bridge are easy to relocate. | Put “Play III and IV together” by the recording. Compare the return of III after hearing the finale once. |
| `schubert.death` | The letter gives emotional stakes. The cello in variation two is a precise handhold. | Offer the song first, then ask which part of the song survives in the quartet. |
| `bach.bminor` | The history of reworking pays off in the return of the Gratias. The two Credo texts make useful track labels. | Start with the two adjacent Credo sections. Save the long-distance memory test for a return. |
| `bach.goldberg` | Excellent handling of the sleepless-count story as doubtful. The bass gives the ear a job. | The short note says “every third variation is a canon”. The guide labels 30 a quodlibet. Reconcile them with “Listen for canons at 3, 6 and every third variation through 27. What takes their place at 30?” Verify before changing. |
| `mozart.pc20` | The first solo entrance makes a clear comparison with the opening. The cadenza story creates curiosity. | Explain where to wait for the cadenza. Soften “no tune at all” to “Try holding on to the offbeat string rhythm until the piano enters.” |
| `mozart.figaro` | Politics and stage business give the ensembles a reason to exist. Counting arrivals in Act II is excellent. | Start with the duet and ask for the first interruption. Give the first sung words for locating the track. |
| `brahms.vc` | Joachim in History and double stops explained in plain language. The oboe and violin invite comparison. | Ask the reader to hum the oboe line before the soloist enters. Flag which cadenza the starter actually uses after checking it. |
| `bach.brandenburg` | The dedication and changing line-ups are a good frame. The guide moves through four concertos so quickly it reads like an inventory. | Lead with No. 5. Have the listener notice when the other players drop away and when they return. Keep the other examples for comparison. |
| `mozart.sym41` | The nickname is hedged and C–D–F–E is concrete. Counting five simultaneous themes is the hardest first assignment here. | Ask for just the four long notes at the start of IV and one return in another register. Save identifying all five for an advanced pass. |

**Next commissions, in order.** `durufle.requiem` for chant inside harmony, `shostakovich.op87` for finding one answer to Bach, `gubaidulina.offertorium` for following a disappearing theme, `strozzi.lagrime` for hearing words change the pace, and `price.pc` for finding sections without track breaks. These cross the current top-21 boundary for a reason. Each teaches a different listening skill.

<a id="recordings"></a>
### Tell me what the triangle will find

- **Where:** Catalogue → play triangle, recordings and score, `page.html` lines 969–989
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — fewer wrong first performances and fewer abandoned starts
- **Work:** small for wording, large for auditioning
- **Evidence:** [Coverage](codex/audit.json), [Beethoven row](codex/1440-fifth.png), [search probes](codex/links.json). Recording existence, dates and quality **not checked**.
- **Remark:** 599 of 1,447 curated works have at least one recording. Just 366 of 666 starred works do. The introduction promises more. `beethoven.sym5` supplies Kleiber, orchestra and year, a useful search for a multi-movement guide. `shostakovich.op87` starts with “Tatiana Nikolayeva” without a year. `kapustin.op82` ends the path with none. The two Gould years for Goldberg make an attractive comparison. I cannot tell whether the result plays the intended edition.
- **Proposed change:** Replace “Play on YouTube” with “Search YouTube for this recording” or “Search YouTube for this work”. Say “Find sheet music on IMSLP” so Score cannot mean a rating. Keep Spotify's deliberate exact-match fallback. First check a continuous III–IV for Kleiber, a specific cycle and track for Nikolayeva, then add a verified Kapustin pair. Supply ensemble, soloist, release identifier and recording versus issue year wherever they disambiguate a choice.

### Ten unheard works for this listener

- **Where:** [Marks](../review/marks.md), [curated titles and flags](../review/curated-works.md), Ratings → What to hear next
- **Kind:** taste
- **How sure:** medium
- **Gain:** large — test what the listener likes while finding music they might otherwise miss
- **Work:** small — use the existing entries
- **Evidence:** 95 scores, mean 7.3. Concertos average 8.3 over 10, Lament & requiem 8.3 over 8, Fugue & canon 7.6 over 32 in the curated summary. The ten IDs below have no heard entry in the supplied snapshot. Musical premises are catalogue descriptions, **not checked** against recordings.
- **Remark:** The strong combination is a line one can follow under pressure, a soloist against a mass of sound, or a lament with a clear shape. A fugue label alone predicts less than one might think. The initial fugue project, repeated sets and movement marks bias the sample. The single contemporary 9 cannot speak for an era.
- **Proposed change:** Interleave familiar and exploratory choices. Stop after any two and ask which moment the listener wants back.

| Order | Work | Why now and what to try |
|---|---|---|
| 1 | Franck · Prélude, Choral et Fugue `franck.pcf` | Op. 18 is a favourite 9. Try to recognise the chorale when the fugue gathers it in. |
| 2 | Duruflé · Requiem `durufle.requiem` | Fauré, Mozart and Brahms requiems all earned 9. Follow the chant, then compare the effect of the surrounding harmony. |
| 3 | Bach · “St Anne” `bach.bwv552` | BWV 542 got 10. Follow just the slow opening subject through the changes of pace described in Lineage. |
| 4 | Price · Piano Concerto in One Movement `price.pc` | Rachmaninoff 2 got 10 and Tchaikovsky 1 got 9. Test whether a singing solo line still works without the familiar movement divisions. |
| 5 | Shostakovich · 24 Preludes and Fugues `shostakovich.op87` | WTC I and II got 10 and 9. Hear just a pair, then compare where the next key goes. A better experiment than writing off Modern at 5.8. |
| 6 | Strozzi · Lagrime mie `strozzi.lagrime` | Only one curated Song score. Carry the lament preference into a single voice. Listen for a word that makes time seem to stop. |
| 7 | Medtner · Piano Concerto No. 2 `medtner.pc2` | Rachmaninoff 2 and 3 both scored highly. Listen for when the piano leads and when it blends. The recommendation survives correcting its explanation. |
| 8 | Lili Boulanger · Psalm 130 `lboulanger.psalm130` | Handel's Dixit is a favourite 9, Zadok a 5. Try a darker choral arc and notice whether the solo voices change the weight of the choir. |
| 9 | Chopin · 24 Preludes `chopin.preludes` | The Ballades and Nocturnes both got 9. Ask how little time it takes to establish a character. Try three adjacent pieces. |
| 10 | Gubaidulina · Offertorium `gubaidulina.offertorium` | The Musical Offering is a favourite even at 7. Combine that theme with the strong concerto preference. Try to notice the first missing note. |

### Give a low score a second question

- **Where:** Ratings → Composer and Era, `review/marks.md`
- **Kind:** taste
- **How sure:** medium
- **Gain:** medium — avoid shutting off a whole period
- **Work:** small — one comparison prompt
- **Evidence:** [Ratings](codex/1440-ratings.png), [marked works](../review/marks.md), [Cage and Ligeti choices](../review/top-works.md)
- **Remark:** Cage's 1 belongs to `433`. Ligeti ranges from 4 for Atmosphères to 7 for the Études. Three Scarlatti sonatas at 5–6 give a stronger negative signal than one Cage score. The marks do not identify which performance was heard. A bad recording remains a hypothesis.
- **Proposed change:** Try Cage's prepared-piano `sonatas` before deciding about Cage. Offer a second performance of Goldberg, with the two Gould entries as options. Ask “Was it the pace, the sound or the piece?” The thin areas I would build for this listener are chant-based organ and choir pairings, solo laments, and concertos beyond the familiar names. Start with `durufle.motets`, `strozzi.chesi` and the sole Bortkiewicz entry `bortkiewicz.pc1`.

## Usability

Actions below count deliberate clicks or taps and a select change as one each. Scrolling, reading and returning to a clean test state are excluded. The browser runner scrolled controls into view and centred map targets where needed. These are interaction counts, not a timed test of someone finding a dot unaided.

<a id="tonight"></a>
### 1. Forty minutes and no plan

- **Where:** Catalogue, What next, Surprise me
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — turn indecision into an evening of listening
- **Work:** medium — rough durations for selected recordings and a fallback pair
- **Evidence:** [First visit](codex/1440-fresh.png), [empty Ratings](codex/1440-empty.png), [first choice](codex/1440-firstpick.png), [with marks](codex/1440-tonight.png), [random](codex/1440-random.png), [mock-up](codex/tonight.html)
- **Remark:** First visit explained the notehead and score well. Empty Ratings tells me how to get started, then offers export. What next (one click) asks for ratings. Surprise me (one) gave Bach's Mass in B minor. With marks those buttons gave five reasons and Schubert's String Quintet respectively. Neither draw told me if it fit. I settled on Ravel → Boléro (two clicks in either state) because its note actually estimates fifteen minutes. Finding that required already knowing where to look.
- **Proposed change:** Give a new reader the Adams and Ravel pair in the mock-up, with a second pass for the remaining time. For a returning listener offer 10, 20, 40 or unrestricted minutes. Treat unknown length explicitly. Keep Surprise me beside What next.

### 2. Baroque fugues, then unheard keyboard ones

- **Where:** Catalogue → Baroque, Filters → Category and Form, All
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — a reliable answer to a precise query
- **Work:** medium — refine the existing category
- **Evidence:** [Form controls](codex/1440-filters.png), [category and form](codex/1440-options.png), [63 results](codex/1440-baroque.png), [42 keyboard](codex/1440-fugues.png), [30 unheard keyboard](codex/1440-filtered.png), `data/categories.json`
- **Remark:** Baroque → Filters → Fugue & canon → close → All (five actions) gave 63 works by 14 composers. Filters → Keyboard → only unheard → close (four) left 30 by 10. All matters because Highlights is the default. The results include Fourteen Canons and Canonic Variations. The tag deliberately includes strict imitation. I could not get “every fugue” alone. Searching titles would lose works with a fugue inside.
- **Proposed change:** Keep the broad category and add scope choices “Fugue”, “Canon”, “Other imitation” and “Contains a fugal movement”. Show which movement qualifies. Distinguish sets from individual fugues in the count.

### 3. Hear and rate Beethoven

- **Where:** Catalogue → Beethoven → `beethoven.sym5`
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — fewer surprises on the way to a recording
- **Work:** small — relabel and align actions
- **Evidence:** [Open guide](codex/1440-fifth.png), [Heard](codex/1440-heard.png), [8 selected](codex/1440-score.png)
- **Remark:** Five actions — composer, title, triangle, Heard, 8. The guide opens with the title. The triangle launched a Kleiber/Vienna/1974 YouTube search in a new tab. Chromium returned a network error, so playback failed. I then tested the marking flow with a disposable 8. The row and composer count updated. The score scale is invisible until Heard, which made me pause.
- **Proposed change:** Put “Mark heard to score 1–10” beside Heard before the first score. Keep the user's choice explicit even when opening a player. [Compact layout](codex/work.html).

### 4. What do the scores say, and is the teaching good?

- **Where:** Ratings, then What to hear next
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — avoid mistaking repeated exposure for breadth
- **Work:** medium — diversify the first five and label the reason
- **Evidence:** [Ratings](codex/1440-ratings.png), [first recommendations](codex/1440-next.png), [last recommendation](codex/1440-medtner.png)
- **Remark:** One click and a scroll. Two further clicks on Form and Category exposed the concerto and lament patterns. The initial chart surfaced Franck (+1.2 on two) above Bach (+1.1 on twelve). Dashes mark small samples, explained below. The five picks were Chopin, Franck, Reger, Schumann and Medtner. The quoted 10s check out. Four use Bach, despite a two-per-source limit, because that limit counts individual works. The first two fit extremely well. Reger's existing 6.5 and the 6 for Liszt's B-A-C-H make two consecutive name-motif exercises a poor bet. Schumann's WTC wording also needs a bridge from the Art of Fugue.
- **Proposed change:** Offer one direct continuation, one contrast, one familiar composer, one unexplored form and a wildcard. Replace one B-A-C-H exercise with Duruflé and one with Price. Label “Because of this work” versus “Because of this composer”. See [the Medtner case](#reasons).

<a id="path"></a>
### 5. Brahms and a whole idea

- **Where:** Lineage → Brahms, Guide → 24-key cycle
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — keep the musical thread through a branching history
- **Work:** medium — separate the next stop from earlier gaps
- **Evidence:** [Brahms](codex/1440-brahms.png), [idea](codex/1440-idea.png), [end](codex/1440-end.png), [mock-up](codex/path.html)
- **Remark:** Lineage and the dot are two actions once located. I also zoomed twice and tried the label. The panel lists eight incoming names including Schumann, Clara Schumann and Handel, then four outgoing — Dvořák, Wolf, Barber and Schoenberg. Guide → 24-key cycle → eight disclosures → In catalogue on Kapustin took eleven more actions. I followed Fischer to Bach, Bach to Chopin, Chopin to Scriabin, the Bach branches to Hindemith and Shostakovich, and all three Kapustin approaches. I chose Op. 82. “Next” took the earliest unheard work, Fischer, although I had already heard both Bach books. The story is ordered by events, the listening list by works, and the last three links converge.
- **Proposed change:** Say “Earlier gap · Fischer” and “Continue from Bach · Chopin”. Show a branch selector and one shared destination. Keep the eight source disclosures available. Use “Step event” and “Work heard here” for the two dates.

### 6. Find last week's forgotten title

- **Where:** Ratings → Listening log → Thursday 10 December
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — recover the entry and its notes
- **Work:** small — add a catalogue action
- **Evidence:** [Log](codex/1440-log.png), the Buxtehude title's YouTube search destination
- **Remark:** One tab click and scrolling found the Passacaglia, scored 8. I expected its title to reopen the notes. It points out to YouTube. The dates and “16 more have no date” are admirably candid. The recent ten were enough here. Older dates need Show all 79.
- **Proposed change:** Use the title for “Open in catalogue” and an adjacent labelled triangle for search, matching Catalogue. Keep the date and scroll position when returning.

### 7. From a small entry to late Beethoven

- **Where:** Composer index → Kapustin and Beethoven → Complete works
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — find a period within a prolific career
- **Work:** medium — display a year sort within a composer
- **Evidence:** [Expanded list](codex/1440-works.png), [late work](codex/1440-late.png), `data/complete/beethoven.js` → `woo196`
- **Remark:** In All, one index click showed Kapustin's two works. Beethoven → Complete works → Es muss sein! took three clicks and a long scan to Canons. The non-curated entry says WoO 196, 1826. “Newest first” in Filters orders composers. I wanted it to order this list. The grouped view is useful once I know the genre.
- **Proposed change:** Beside “205 more” offer “By group / By year”. Keep approximate dates and ranges visible. For a partial list such as Weber use “Further works · partial” and state the coverage.

### 8. Taps at 390 px

- **Where:** Mobile Catalogue, Beethoven, Lineage
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — discover the routes without hover
- **Work:** medium — prioritise labels, map search and the playing action
- **Evidence:** [First visit](codex/390-fresh.png), [cold suggestions](codex/390-coldnext.png), [first draw](codex/390-random.png), [marked draw](codex/390-markedrandom.png), [first Ravel](codex/390-firstpick.png), [marked Ravel](codex/390-tonight.png), [Beethoven](codex/390-fifth.png), [Heard](codex/390-heard.png), [score](codex/390-score.png), [Brahms](codex/390-brahms.png), [last step](codex/390-end.png)
- **Remark:** With taps only for activation, the index costs one extra tap. Ravel took three fresh and three marked. Compass and shuffle each took one. The draws were Shostakovich 10 and Arriaga's three quartets. The first help names What next while the button shows only a compass. Beethoven took six taps including the blocked play attempt and the trial score. The phone sheet gave a legible Brahms card after two taps with the map positioned. Guide, idea, eight disclosures and Kapustin took eleven more. I could follow the text easily but lost sight of the route underneath. Automated scrolling understates the difficulty of locating Brahms by touch.
- **Proposed change:** Give What next a visible short label, make the first-visit instructions collapsible, and put “Find composer” before map zoom. In the sheet keep a one-line path position and the return to map within reach.

<a id="keyboard"></a>
### The keyboard takes the long way round

- **Where:** Catalogue index and search, Lineage nodes, `page.html` around 1341 and 2795
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — reach the first work without hundreds of keystrokes
- **Work:** small — skip links and deliberate focus movement
- **Evidence:** [Index focus](codex/1440-focus.png), [after jumping](codex/1440-afterjump.png), [open row](codex/1440-keyopen.png), [keyboard map](codex/1440-keymap.png)
- **Remark:** Tab moved through the three tabs, then Adam, Adam de la Halle, Adams and Adès. At 1440 the visible sequential controls before search included 319 composer links. Enter on Beethoven scrolled correctly, but Tab went to Bellini. Enter on a focused title opened the guide. The visible outline worked. The accessibility tree named Heard, the title and YouTube with Kleiber. The title's accessible name included “guide” but omitted the top-work distinction conveyed by weight and a nested tooltip. Enter on the focused Brahms group opened its card. Its name includes dates and link count but omits heard state. I did not verify spoken output or every focus sequence.
- **Proposed change:** Add “Skip to search” and “Skip to results” at the top. On keyboard activation focus the destination heading programmatically. Add visually hidden “Top work” and an accessible heard description to the map. Give the panel a jump back to its selected node.

<a id="parts"></a>
### Ninety-five scores on ninety-three works

- **Where:** Catalogue → Filters and Ratings, `page.html` lines 1124, 1256–57, 1585–1601, 1668
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — explain an apparent contradiction without losing movement marks
- **Work:** medium — distinguish partial, whole and untouched
- **Evidence:** [Both filters](codex/1440-both.png), [form](codex/1440-forms.png), [category](codex/1440-categories.png), [snapshot](../review/marks.md)
- **Remark:** Select Heard and “Only what I have not heard yet” together, then All. One result survives, `zelenka.trio`. No. 5 has a mark and the set does not. Heard includes parts, the negative filter tests only the whole. The Kyrie and Ricercar also have marks alongside their parents, accounting for the difference between 95 scores and 93 catalogue works. The chart includes complete-list pieces, so Keyboard has 47 scores versus 35 in the curated summary and Fugue & canon 42 versus 32. The snapshot and interface answer different questions.
- **Proposed change:** Label the states “Untouched / Heard in part / Heard in full”. Explain “95 scores across 93 works, including separately scored movements.” Put “Includes further works” above the chart. Retain all original IDs and scores.

## Design

Screenshots with the supplied marks, using the same two viewport sizes throughout.

| Tab | Desktop light | Desktop dark | Phone light | Phone dark |
|---|---|---|---|---|
| Catalogue | [1440](codex/1440-catalogue.png) | [1440](codex/1440-catalogue-dark.png) | [390](codex/390-catalogue.png) | [390](codex/390-catalogue-dark.png) |
| Ratings | [1440](codex/1440-ratings.png) | [1440](codex/1440-ratings-dark.png) | [390](codex/390-ratings.png) | [390](codex/390-ratings-dark.png) |
| Lineage | [1440](codex/1440-lineage.png) | [1440](codex/1440-lineage-dark.png) | [390](codex/390-lineage.png) | [390](codex/390-lineage-dark.png) |

### A quieter first screen

- **Where:** Catalogue toolbar and first-visit help, Ratings overview
- **Kind:** taste
- **How sure:** medium
- **Gain:** large — make choosing the most visible action
- **Work:** medium — change the first-visit hierarchy
- **Evidence:** [Desktop](codex/1440-fresh.png), [phone](codex/390-fresh.png), [phone suggestions](codex/390-next.png), [design study 1](codex/tonight.html)
- **Remark:** The index, thin rules and weight of the composer names give the page the intended printed rhythm. The conspicuous thing on a fresh phone is a large instruction sheet that describes controls by names the toolbar hides. The search placeholder cuts off and the next era peeks in. A returning reader gets space back. On desktop Ratings the histogram and composer comparison work beautifully side by side, but the shorter histogram leaves a deep blank shelf above “What stands out”. On the phone suggestions sit below both charts.
- **Proposed change:** Give a new reader one short prompt, a labelled What next and “How to mark a work” disclosure. Keep the era strip horizontally scrollable with an explicit continuation cue. Use the spare desktop chart space for the strongest observation with its sample size. Put “Jump to suggestions” next to the mobile average.

<a id="row"></a>
### Put the first cue beside the first play action

- **Where:** Expanded work, guide and scoring scale
- **Kind:** could be better
- **How sure:** high
- **Gain:** large — listen while reading without losing the title
- **Work:** medium — reorder the narrow layout
- **Evidence:** [Desktop guide](codex/1440-fifth.png), [phone guide](codex/390-fifth.png), [phone scale](codex/390-score.png), [design study 2](codex/work.html)
- **Remark:** Desktop Beethoven fits the guide, recording and actions into a pleasant narrow column, with enough air to follow the prose. The phone retains readable type and wraps titles sensibly. By the time the named recording and score scale appear the work title is above the screen. The sticky composer alone cannot tell me which symphony I am rating. Ten adjacent numbers leave little room for a thumb.
- **Proposed change:** Pin a short work title while its panel is active. Put the named recording, first cue and Heard at the top. Keep the full guide available and remember the reader's expansion preference. On narrow screens use two rows of five large score choices with a clear selected value.

<a id="map"></a>
### A label should win over a line

- **Where:** Lineage → German lands, `page.html` lines 2795–2802
- **Kind:** wrong
- **How sure:** high
- **Gain:** large — select the person whose name is under the pointer
- **Work:** medium — separate the hit areas and add a name jump
- **Evidence:** [At rest](codex/1440-lineage.png), [60%](codex/1440-out.png), [125%](codex/1440-in.png), [desktop target](codex/1440-target.png), [phone target](codex/390-target.png), [hover](codex/1440-hover.png), [result](codex/1440-misclick.png), [phone sheet](codex/390-idea.png), [design study 3](codex/path.html)
- **Remark:** At the initial 70% desktop view, the faint web leaves the heard names readable. At 60% it is a useful overview but I lose names. At 125% centre the Brahms label and click its middle. The browser hit a transparent 12-unit rectangle from Richard Strauss's lifeline. The panel opened Strauss twice in independent runs. The dot opened Brahms. Zoom makes the territory larger while the text stays small. On the phone, 100% starts me in Italy with only part of the neighbouring region in view. The open sheet leaves scant map for connecting a numbered step to an arrow.
- **Proposed change:** Draw all lifeline targets behind all dots and labels, preserving the existing keyboard groups. Test label centres at several zooms. Add composer lookup and let readers switch between map and the compact path in the study. Keep type and family names in the reading card, because colour alone cannot reliably separate the faint crossings.

### Protect the meaning of yellow in both themes

- **Where:** `page.html` palette, notehead at 185, flash at 204–205, Ratings bars
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — tell navigation from a saved mark
- **Work:** small — change two tokens and add a shape cue
- **Evidence:** [Unheard random selection](codex/390-random.png), [dark Catalogue](codex/390-catalogue-dark.png), [dark Ratings](codex/390-ratings-dark.png), [dark map](codex/1440-lineage-dark.png)
- **Remark:** Surprise me flashes an unheard row with the highlighter for 1.6 seconds. The notehead stays hollow. Elsewhere the filled shape, number and pressed state reinforce each other well. Dark mode preserves that distinction, although the histogram becomes the brightest object by far. Calculated from the declared sRGB tokens against paper, soft text is about 6.0 to 1 in light and 7.3 in dark. The empty notehead stroke is only 1.84 and 2.36 respectively. Yellow on light paper alone is 1.26, so the ink edge matters. These are colour-pair measurements, not a whole-page accessibility certification.
- **Proposed change:** Use an ink margin rule and neutral wash for the arrival flash, including reduced motion. Give empty noteheads a dedicated stroke with at least 3 to 1 contrast. Preserve the shape and score numerals. Label dashed small samples directly with “2 scores” where space allows.

## New ideas

### Compare two hearings without opening a new system

- **Where:** Work → Other recordings, beginning with `bach.goldberg`
- **Kind:** new idea
- **How sure:** medium
- **Gain:** medium — teach performance choices to listeners who already know the piece
- **Work:** small — two named searches and one comparison question
- **Evidence:** `data/3-baroque-b.js` lists Gould 1955 and 1981. Release details **not checked**.
- **Remark:** A second recording under “more” looks interchangeable. The same performer listed twice is a ready-made experiment in what the listener notices.
- **Proposed change:** Offer “Compare the opening aria”. Ask the reader to follow just the bass, then choose which reading made it easier to follow. Reveal the two labels again after the comparison. Keep responses local unless the reader saves a note.

### A second reading of a low score

- **Where:** Ratings → What stands out
- **Kind:** new idea
- **How sure:** medium
- **Gain:** medium — turn an average into a question
- **Work:** small — add a contrast selected from existing marks
- **Evidence:** [Category comparison](codex/1440-categories.png), [marks](../review/marks.md)
- **Remark:** Minimalism leads at +1.7 with one example. That work is also a lament and canon. Any of those three features might explain the 9.
- **Proposed change:** Beside that bar ask “Was it the repetition, the falling line, or the memorial mood?” Offer `part.spiegel`, `bach.passacaglia` and `takemitsu.requiem` as three listening tests. Treat the outcome as a prompt for conversation. These pieces differ in several ways.

### Outside guides still to compare

- **Where:** First lesson, movement guide and Lineage
- **Kind:** new idea
- **How sure:** low
- **Gain:** medium — benchmark how quickly a newcomer can hear something specific
- **Work:** medium — repeat one exercise on each service
- **Evidence:** **Not checked.** [BBC Ten Pieces](https://www.bbc.co.uk/teach/ten-pieces), [Keeping Score](https://www.keepingscore.org/) and [Classic FM](https://www.classicfm.com/) each returned a proxy refusal. [Request log](codex/sources.json).
- **Remark:** I cannot rank unopened guides or claim what they do better. The local baseline is a named cue on opening Beethoven, a personal score in the same row, and a route to related works. Its obvious gap is getting from a cue to the right moment in a recording.
- **Proposed change:** Compare the same short assignment where available — find an orchestral interruption, hear it twice and explain what changes. Count actions to sound, whether a newcomer needs notation, and whether a previous hearing can shape the next choice. A replayable cue is the first feature I would prototype here. Keep the local advantages of a persistent catalogue and personal history.

## Checks and code

### Counts that look contradictory

- **Where:** `tools/digest.mjs` line 19, `build.mjs` around 195–231, `data/complete/`
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — distinguish genuine omissions from intentional reuse
- **Work:** small — label both counts and report filing exceptions
- **Evidence:** [Audit script](codex/audit.mjs), [full findings](codex/audit.json), `data/complete/weber.js` opening comment
- **Remark:** 14,242 group entries include 957 filings of already curated IDs. That leaves 13,285 additions and 14,732 distinct work IDs including the 1,447 curated. The audit found zero malformed or repeated IDs. Normalised title plus catalogue within composer found three collision pairs — Cage's Two Pieces and Haikai and Rossini's Tantum ergo. Different dates and blank numbers make them candidates only. Seventeen curated IDs lack an exact filing among composers with complete lists. Many are sets such as Chopin's Ballades with individual entries. Weber explicitly omits the later section containing all three curated works. The works remain available in Catalogue.
- **Proposed change:** Print “14,242 placements, including 957 curated works” in the digest. Track sets with an explicit membership list. Start Weber with `freischutz`, `clarinet1` and `invitation` under the correct headings using the existing IDs. Never merge by title alone.

### Date differences need a meaning

- **Where:** `build.mjs` curated-ID early return, `lineage/links-*.json`, `page.html` → `linIdeaWorks`
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — avoid stale metadata and misleading chronologies
- **Work:** medium — declare which date is being compared
- **Evidence:** [Audit dates and eventVsWork](codex/audit.json), [24-key first step](codex/1440-idea.png). Historical corrections **not checked**.
- **Remark:** Reused IDs skip the later metadata checks. I found 226 differing nonempty year strings in filings. Many are range versus single year, but `beethoven.cello3` says 1807 and 1808, `rstrauss.ariadne` 1912 and 1916. The audit also flagged 128 event versus destination comparisons using the first four-digit year, including ranges and strings without a match. Lineage places inherit catalogue life dates. No independent second set of birth dates exists there. A link can precede its illustration for good reason.
- **Proposed change:** Warn on conflicting literal single years before the filing shortcut. Prefer an ID-only reference for reused entries if the format evolves. Give the path separate labels for encounter, composition, revision and example. Review the flags manually before changing any date.

### Rendering cost and a small regression suite

- **Where:** Catalogue view switching, `page.html` → `refreshCatalog`, Lineage hit testing, filter predicates
- **Kind:** could be better
- **How sure:** high
- **Gain:** medium — catch slow or misleading interactions without changing the one-file design
- **Work:** medium — preserve focus and update fewer rows
- **Evidence:** [Browser probe](codex/browser.py), [Brahms error](codex/1440-misclick.png), [partial hearing case](codex/1440-both.png)
- **Remark:** Three local desktop reloads took 1,280, 1,225 and 810 ms from reload to a title control plus the marked count. Switching All/Highlights through two animation frames took 650, 319 and 410 ms. First row opening took 77, 50 and 87 ms. Over 60 requested scroll frames the catalogue moved 720 px with two intervals over 32 ms, maximum 35 ms. The map moved 533 px with one, maximum 51 ms, reaching the scroll limit. These include browser and layout overhead on one cloud machine. Switching the list was the obvious pause. No phone speed inference follows.
- **Proposed change:** Profile the list switch before changing architecture. Retain stable composer sections and focus where possible. Add tests for the centre of a visible map label, the part-only filter intersection, and the precise wording of an indirect recommendation. The browser script reports current behaviour so a human can compare it after a change.

### Link checks and reproduction

- **Where:** `page.html` YouTube and IMSLP link builders, local preview
- **Kind:** could be better
- **How sure:** high
- **Gain:** small — distinguish a broken link from a blocked network
- **Work:** small — repeat from an allowed network and listen to a sample
- **Evidence:** [100 generated URLs and responses](codex/links.json), [probe](codex/links.py), [external source probe](codex/sources.py)
- **Remark:** Fifty rendered rows supplied one YouTube and one IMSLP search each. All 100 had the intended host and a nonempty query. All 100 requests stopped at the proxy. Zero destinations confirmed working, zero confirmed dead, 100 unresolved. A successful search response would still say little about the right performance or edition.
- **Proposed change:** Retain a structural URL check offline. On an allowed connection inspect the returned work, performer, movement and score edition by hand. Record a failed search separately from a missing recording.

Run the following from the repository root. The Python browser checks use Playwright and system Chromium. The network probes use curl and overwrite only their own JSON reports. The application itself still needs only Node.

```bash
cd fugue-list
node build.mjs --check
node build.mjs
node tools/preview.mjs
```

In a second terminal at the root, with the preview running:

```bash
node remarks/codex/audit.mjs > remarks/codex/audit.json
python remarks/codex/browser.py
python remarks/codex/links.py
python remarks/codex/sources.py
```

The build produced both editions with 34 warnings. The two one-sided links `bach-vanswieten-berlin` and `bach-zelter-singakademie` lack a listening cue. The build's two-sided requirement is stricter. The `fanny-mendelssohn-songs` attribution warning has an explicit explanation in the record. None was a build failure.
