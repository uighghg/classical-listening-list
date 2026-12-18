// Listening-list build: validates the catalogue and the Lineage data, then writes the page and its friend copy.
// Usage: node build.mjs                 -> validate + write <slug>.html and <slug>-friends.html
//        node build.mjs --check         -> validate only
//        node build.mjs --check --quiet -> validate, print errors only
//        node build.mjs --check --only=<artistId> -> validate the curated data plus that one complete-works file
// Inputs: genre.json, data/*.js (ERA calls), data/complete/<id>.js (COMPLETE calls), data/categories.json,
//         data/ranking.json (optional), legacy-links.json (optional), lineage/*.json (optional until phase 2), page.html.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(root, "data");
const completeDir = path.join(dataDir, "complete");
const lineageDir = path.join(root, "lineage");
const readJson = (p, fallback) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : fallback);
const quiet = process.argv.includes("--quiet");
const onlyArg = process.argv.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.slice(7) : null;

// ---------- genre ----------
const G = readJson(path.join(root, "genre.json"));
if (!G) { console.error("ERRORS:\n  genre.json is missing"); process.exit(1); }
const ERAS = (G.eras || []).map((e) => e[0]);
const FORMS = (G.forms || []).map((f) => f[0]);
const errors = [];
const warn = [];
const req = (cond, msg) => { if (!cond) errors.push(msg); };
req(G.name && G.slug && G.eyebrow, "genre.json: name, slug and eyebrow are required");
req(/^[a-z0-9-]+$/.test(G.slug || ""), "genre.json: slug must be lowercase letters, digits and hyphens");
req(ERAS.length > 0 && FORMS.length > 0, "genre.json: eras and forms are required");
req(Array.isArray(G.groups) && G.groups.length > 0, "genre.json: groups are required");
for (const g of G.groups || []) {
  for (const f of g.forms || []) req(FORMS.includes(f), `genre.json group ${g.id}: unknown form ${f}`);
  for (const e of g.eras || []) req(ERAS.includes(e), `genre.json group ${g.id}: unknown era ${e}`);
}
const TERM_KEYS = ["artist", "artists", "work", "works", "piece", "pieces", "recording", "recordings", "form", "forms"];
for (const k of TERM_KEYS) req(/^[A-Za-z][A-Za-z -]*$/.test((G.terms || {})[k] || ""), `genre.json terms.${k}: one or more plain words (letters, spaces, hyphens)`);
const T = G.text || {};
for (const k of ["searchPlaceholder", "intro", "footer", "friendsNote", "promptSubject"]) req(typeof T[k] === "string" && T[k], `genre.json text.${k} is required`);
for (const k of ["catalogue", "ratings", "lineage"]) req(T.headings && T.headings[k], `genre.json text.headings.${k} is required`);
// Optional wording and behaviour for lists whose entries are not people (techniques, say).
// toHear: false leaves the To hear bookmark out of the page (for a list where everything not yet heard is still to hear).
for (const k of ["searchArtist", "sortByName", "toHear"]) if (G[k] != null) req(typeof G[k] === "boolean", `genre.json ${k}: true or false`);
if (G.defaultSort != null) req(["az", "old", "new"].includes(G.defaultSort), `genre.json defaultSort: "az", "old" or "new"`);
for (const k of ["since", "topOne", "topMany", "worksBy", "mapLink", "brand"]) if (T[k] != null) req(typeof T[k] === "string" && T[k], `genre.json text.${k}: a non-empty string`);
const LT_KEYS = ["title", "intro1", "intro2", "reading", "dotNote", "inbound", "outbound", "noInbound", "noOutbound", "workedIn", "heard", "bridge", "bridgeNote", "heardLayer", "story", "spine", "postIn", "postOut", "postNone", "workIn", "workOut", "workGuide"];
if (T.lineage != null) {
  if (typeof T.lineage !== "object" || Array.isArray(T.lineage)) errors.push("genre.json text.lineage: an object of wording overrides");
  else for (const [k, v] of Object.entries(T.lineage)) {
    if (!LT_KEYS.includes(k)) errors.push(`genre.json text.lineage.${k}: unknown key (known: ${LT_KEYS.join(", ")})`);
    else if (typeof v !== "string" || !v) errors.push(`genre.json text.lineage.${k}: a non-empty string`);
  }
}
if (G.completeMax != null) req(Number.isInteger(G.completeMax) && G.completeMax > 0, "genre.json completeMax: a positive whole number (the complete-works size above which the build warns)");
const COMPLETE_MAX = Number.isInteger(G.completeMax) && G.completeMax > 0 ? G.completeMax : 210;
if (G.scores) req(G.scores.label && G.scores.site && /^https:\/\//.test(G.scores.search || "") && typeof G.scores.freeIfDiedBy === "number", "genre.json scores: label, site, search (https URL) and freeIfDiedBy are required, or set scores to null");

// ---------- categories ----------
const CATS = readJson(path.join(dataDir, "categories.json"), { groups: [], categories: [], dances: [] });
CATS.dances = CATS.dances || [];
const catKeys = CATS.categories.map((c) => c[0]);
const danceKeys = CATS.dances.map((d) => d[0]);
const tagVocab = new Set([...catKeys, ...danceKeys]);
const curatedVocab = new Set(["e", "top", ...tagVocab]);
const words = (s) => String(s || "").split(/\s+/).filter(Boolean);
if (danceKeys.length && !catKeys.includes("dance")) errors.push('categories.json: dance types need a "dance" category (the page files every dance under it)');
if (/"TODO/.test(fs.readFileSync(path.join(root, "genre.json"), "utf8"))) errors.push("genre.json still has TODO values; fill them in");

// ---------- load ----------
const byEra = Object.fromEntries(ERAS.map((e) => [e, []]));
const complete = {}; // artistId -> { file, groups }
const ctx = {
  ERA(era, comps) {
    if (!byEra[era]) throw new Error("Unknown era " + era + " (add it to genre.json eras)");
    byEra[era].push(...comps);
  },
  COMPLETE(id, groups) {
    if (complete[id]) throw new Error("Two complete-works files for " + id);
    complete[id] = { file: ctx.__file, groups };
  },
};
vm.createContext(ctx);
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js")).sort()) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), "utf8"), ctx, { filename: f });
}
if (fs.existsSync(completeDir)) {
  for (const f of fs.readdirSync(completeDir).filter((f) => f.endsWith(".js") && (!only || f === only + ".js")).sort()) {
    ctx.__file = "complete/" + f;
    try {
      vm.runInContext(fs.readFileSync(path.join(completeDir, f), "utf8"), ctx, { filename: "complete/" + f });
    } catch (e) {
      console.error(`ERRORS:\n  complete/${f}: ${e.message}`);
      process.exit(1);
    }
  }
}

const compIds = new Set();
const compById = {};
const tagCount = {};
const bump = (t) => (tagCount[t] = (tagCount[t] || 0) + 1);
let works = 0, essentials = 0, tops = 0, withRecs = 0, completeWorks = 0;
const year = (v) => (v == null ? NaN : typeof v === "number" ? v : parseInt((String(v).match(/\d{3,4}/) || [""])[0], 10));
const normCat = (s) => String(s || "").toLowerCase().replace(/[\s.,]/g, "").replace(/^(op|opus)/, "op");
const normTitle = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

// ---------- curated catalogue ----------
for (const era of ERAS) {
  for (const c of byEra[era]) {
    const [id, name, short, born, died, nat, blurb, list, sq] = c;
    const where = `${era}/${id}`;
    if (!/^[a-z0-9]+$/.test(id)) errors.push(`${where}: bad ${G.terms.artist} id`);
    if (compIds.has(id)) errors.push(`${where}: duplicate ${G.terms.artist} id`);
    compIds.add(id);
    compById[id] = c;
    if (!name || !short || !nat || !blurb) errors.push(`${where}: missing ${G.terms.artist} field`);
    if (!Array.isArray(list) || !list.length) errors.push(`${where}: no ${G.terms.works}`);
    if (sq != null && typeof sq !== "string") errors.push(`${where}: bad search name`);
    if (id !== "anon" && isNaN(year(born))) errors.push(`${where}: bad birth year`);
    const wids = new Set();
    let stars = 0;
    for (const w of list || []) {
      const [wid, title, cat, yr, form, flags, note, recs, q] = w;
      const ww = `${where}.${wid}`;
      if (w.length < 8 || w.length > 9) errors.push(`${ww}: tuple length ${w.length}`);
      if (!/^[a-z0-9]+$/.test(wid)) errors.push(`${ww}: bad ${G.terms.work} id`);
      if (wids.has(wid)) errors.push(`${ww}: duplicate ${G.terms.work} id`);
      wids.add(wid);
      if (!title) errors.push(`${ww}: no title`);
      if (typeof cat !== "string" || typeof yr !== "string") errors.push(`${ww}: catalogue/year must be strings`);
      if (!FORMS.includes(form)) errors.push(`${ww}: bad form ${form}`);
      if (typeof flags !== "string") errors.push(`${ww}: flags must be a string`);
      const fl = words(flags);
      for (const t of fl) if (!curatedVocab.has(t)) errors.push(`${ww}: unknown flag "${t}"`);
      if (new Set(fl).size !== fl.length) errors.push(`${ww}: repeated flag`);
      if (fl.includes("top") && !fl.includes("e")) errors.push(`${ww}: starred (top) but not a highlight (e)`);
      if (typeof note !== "string") errors.push(`${ww}: note must be a string`);
      if (!Array.isArray(recs)) errors.push(`${ww}: recordings must be an array`);
      if (q != null && typeof q !== "string") errors.push(`${ww}: bad search override`);
      if (/"/.test(title + note + (recs || []).join(""))) warn.push(`${ww}: straight double quote`);
      works++;
      if (fl.includes("e")) essentials++;
      if (fl.includes("top")) { tops++; stars++; }
      countTags(fl);
      if (recs && recs.length) withRecs++;
    }
    c.__stars = stars;
  }
  byEra[era].sort((a, b) => year(a[3]) - year(b[3]) || a[1].localeCompare(b[1]));
}

function countTags(fl) {
  let danced = false;
  for (const t of fl) {
    if (tagVocab.has(t)) bump(t);
    if (danceKeys.includes(t)) danced = true;
  }
  if (danced && !fl.includes("dance")) bump("dance");
}

// ---------- complete works ----------
const completeOut = {};
const groupOf = {}; // "artist.work" -> group label for curated works referenced from a complete file
for (const [cid, { file, groups }] of Object.entries(complete)) {
  const where = file;
  const c = compById[cid];
  if (!c) { errors.push(`${where}: unknown ${G.terms.artist} "${cid}"`); continue; }
  if (!Array.isArray(groups) || !groups.length) { errors.push(`${where}: no groups`); continue; }
  const curated = new Map(c[7].map((w) => [w[0], w]));
  const curatedByCat = new Map();
  const curatedByTitle = new Map();
  for (const w of c[7]) {
    if (w[2] && /\d/.test(w[2])) curatedByCat.set(normCat(w[2]), w[0]);
    curatedByTitle.set(normTitle(w[1]), w[0]);
  }
  const ids = new Set();
  const cats = new Map();
  const labels = new Set();
  const outGroups = [];
  let n = 0;
  for (const g of groups) {
    const [label, gform, gtags, entries] = g || [];
    const gw = `${where} [${label}]`;
    if (!label || typeof label !== "string") errors.push(`${gw}: group needs a heading`);
    if (labels.has(label)) errors.push(`${gw}: duplicate group heading`);
    labels.add(label);
    if (!FORMS.includes(gform)) errors.push(`${gw}: bad group form ${gform}`);
    if (typeof gtags !== "string") errors.push(`${gw}: group tags must be a string`);
    for (const t of words(gtags)) if (!tagVocab.has(t)) errors.push(`${gw}: unknown tag "${t}"`);
    if (!Array.isArray(entries) || !entries.length) { errors.push(`${gw}: no entries`); continue; }
    const outEntries = [];
    for (const e of entries) {
      if (!Array.isArray(e) || e.length < 4 || e.length > 6) { errors.push(`${gw}: entry must be [id, title, catalogue, year, form?, tags?]: ${JSON.stringify(e).slice(0, 80)}`); continue; }
      const [wid, title, cat, yr, form, tags] = e;
      const ww = `${gw} ${wid}`;
      if (!/^[a-z0-9]+$/.test(wid)) errors.push(`${ww}: bad id`);
      if (ids.has(wid)) errors.push(`${ww}: duplicate id in file`);
      ids.add(wid);
      if (curated.has(wid)) { groupOf[cid + "." + wid] = label; outEntries.push(wid); continue; }
      if (!title || typeof title !== "string") errors.push(`${ww}: no title`);
      if (typeof cat !== "string" || typeof yr !== "string") errors.push(`${ww}: catalogue/year must be strings`);
      if (form != null && form !== "" && !FORMS.includes(form)) errors.push(`${ww}: bad form ${form}`);
      if (tags != null && typeof tags !== "string") errors.push(`${ww}: tags must be a string`);
      for (const t of words(tags)) {
        const k = t.replace(/^-/, "");
        if (!tagVocab.has(k)) errors.push(`${ww}: unknown tag "${t}"`);
        if (t.startsWith("-") && !words(gtags).includes(k)) warn.push(`${ww}: removes "${k}" which the group does not set`);
      }
      if (/"/.test(String(title))) warn.push(`${ww}: straight double quote`);
      if (cat && /\d/.test(cat)) {
        const k = normCat(cat);
        if (curatedByCat.has(k)) errors.push(`${ww}: same catalogue number as curated "${curatedByCat.get(k)}"; reuse that id instead`);
        if (cats.has(k)) warn.push(`${ww}: same catalogue number as ${cats.get(k)}`);
        cats.set(k, wid);
      }
      if (curatedByTitle.has(normTitle(title))) errors.push(`${ww}: same title as curated "${curatedByTitle.get(normTitle(title))}"; reuse that id instead`);
      const eff = new Set(words(gtags));
      for (const t of words(tags)) t.startsWith("-") ? eff.delete(t.slice(1)) : eff.add(t);
      countTags([...eff]);
      n++;
      const row = [wid, title, cat, yr];
      if ((form && form !== gform) || (tags && words(tags).length)) row.push(form && form !== gform ? form : "");
      if (tags && words(tags).length) row.push(words(tags).join(" "));
      outEntries.push(row);
    }
    outGroups.push([label, gform, words(gtags).join(" "), outEntries]);
  }
  if (n > COMPLETE_MAX) warn.push(`${where}: ${n} entries (aim for about ${COMPLETE_MAX === 210 ? 200 : COMPLETE_MAX} at most)`);
  completeWorks += n;
  completeOut[cid] = outGroups;
  c.__complete = n;
}

// ---------- ranking and stars ----------
const ranking = readJson(path.join(dataDir, "ranking.json"), null);
const ranked = new Set(ranking ? ranking.ids : []);
if (!ranking) warn.push("no data/ranking.json yet: every list includes a reputable top-100 ranking (skill reference catalogue-research.md, \"Finding the ranking\")");
if (ranking) {
  for (const id of ranking.ids) if (!compById[id]) errors.push(`ranking.json: unknown ${G.terms.artist} "${id}" (every ranked ${G.terms.artist} must be in the catalogue)`);
  const seenRank = new Set();
  for (const id of ranking.ids) { if (seenRank.has(id)) errors.push(`ranking.json: "${id}" is ranked twice`); seenRank.add(id); }
  for (const k of ["source", "sortLabel", "title", "note", "rest", "tip"]) req(typeof ranking[k] === "string", `ranking.json: ${k} is required`);
}
const STARS = Object.assign({ big: 5, small: 2, bigWorks: 30 }, G.stars || {});
for (const c of Object.values(compById)) {
  const big = ranked.has(c[0]) || c.__complete > 0 || c[7].length >= STARS.bigWorks;
  const limit = big ? STARS.big : STARS.small;
  if (c.__stars > limit) errors.push(`${c[0]}: ${c.__stars} starred ${G.terms.works}; limit is ${limit} (${big ? "big" : "small"} body of work)`);
}

// ---------- work index (curated + complete) ----------
const workIds = new Set();
const workYear = {};
for (const e of ERAS) for (const c of byEra[e]) for (const w of c[7]) { workIds.add(c[0] + "." + w[0]); workYear[c[0] + "." + w[0]] = w[3]; }
for (const [cid, gs] of Object.entries(completeOut)) for (const g of gs) for (const e of g[3]) if (Array.isArray(e)) { workIds.add(cid + "." + e[0]); workYear[cid + "." + e[0]] = e[3]; }

// ---------- legacy links (pieces saved before a work existed in the catalogue) ----------
const legacy = readJson(path.join(root, "legacy-links.json"), { link: {}, part: {} });
for (const kind of ["link", "part"]) {
  for (const [doc, wid] of Object.entries(legacy[kind] || {})) if (!workIds.has(wid)) errors.push(`legacy-links ${kind}: ${doc} -> unknown ${G.terms.work} ${wid}`);
}

// ---------- optional work guides: data/about/<artistId>.json = {"<workId>": {"history": "…", "listen": "…"}} ----------
// Shown under a work's "About this piece" (History, Listening guide). Lists without data/about build exactly as before.
const about = {};
const aboutDir = path.join(dataDir, "about");
if (fs.existsSync(aboutDir)) for (const f of fs.readdirSync(aboutDir).filter((f) => f.endsWith(".json"))) {
  const cid = f.slice(0, -5), obj = readJson(path.join(aboutDir, f), {});
  if (!compById[cid]) { errors.push(`about/${f}: unknown ${G.terms.artist} "${cid}"`); continue; }
  for (const [wid, a] of Object.entries(obj)) {
    const key = cid + "." + wid, where = `about/${f} ${wid}`;
    if (!workIds.has(key)) { errors.push(`${where}: unknown ${G.terms.work}`); continue; }
    if (!a || typeof a !== "object" || (!a.history && !a.listen)) { errors.push(`${where}: needs history and/or listen`); continue; }
    for (const k of Object.keys(a)) if (!["history", "listen"].includes(k)) errors.push(`${where}: unknown field ${k}`);
    for (const k of ["history", "listen"]) if (a[k] != null && (typeof a[k] !== "string" || !a[k].trim())) errors.push(`${where}: ${k} must be non-empty text`);
    if (/"/.test((a.history || "") + (a.listen || ""))) warn.push(`${where}: straight double quote`);
    about[key] = { h: a.history || "", l: a.listen || "" };
  }
}

// ---------- Lineage ----------
const LIN = { version: 1, regions: (G.lineage && G.lineage.regions) || [], sides: (G.lineage && G.lineage.sides) || [], crossing: (G.lineage && G.lineage.crossing) || null, yearPx: (G.lineage && G.lineage.yearPx) || null, yearPxBefore: (G.lineage && G.lineage.yearPxBefore) || null, viaLabel: (G.lineage && G.lineage.viaLabel) || null, layout: (G.lineage && G.lineage.layout) || null, groups: (G.lineage && G.lineage.groups) || [], places: {}, bridges: [], families: [], ideas: [], glossary: [], links: [] };
// Optional keys, added only when set so other lists' data stays as it was.
for (const k of ["yearScale", "focus", "colourModes"]) if (G.lineage && G.lineage[k] != null) LIN[k] = G.lineage[k];
const linStats = { byType: {}, perNode: {} };
// Optional sides: [[id, label, [regionIds]], …], 2 or 3 of them. Every region belongs to exactly one side, and a
// side's regions are contiguous in lineage.regions, so each side is one band of columns on the map.
if (LIN.sides.length) {
  const order = LIN.regions.map((r) => r[0]);
  const seenSide = new Set(), owner = {};
  if (LIN.sides.length < 2 || LIN.sides.length > 3) errors.push(`genre.json lineage.sides: give 2 or 3 sides (the page has 3 side tints)`);
  for (const s of LIN.sides) {
    if (!Array.isArray(s) || s.length !== 3 || !Array.isArray(s[2])) { errors.push(`genre.json lineage.sides: each side is [id, label, [regionIds]]`); continue; }
    const [sid, label, regs] = s;
    if (!/^[a-z0-9]+$/.test(sid || "") || seenSide.has(sid)) errors.push(`genre.json lineage.sides: bad or duplicate side id "${sid}"`);
    seenSide.add(sid);
    if (!label) errors.push(`genre.json lineage.sides ${sid}: label is required`);
    for (const r of regs) {
      if (!order.includes(r)) errors.push(`genre.json lineage.sides ${sid}: unknown region "${r}"`);
      else if (owner[r]) errors.push(`genre.json lineage.sides: region "${r}" is in both ${owner[r]} and ${sid}`);
      else owner[r] = sid;
    }
    const idx = regs.map((r) => order.indexOf(r)).filter((i) => i >= 0).sort((a, b) => a - b);
    if (idx.length && idx[idx.length - 1] - idx[0] !== idx.length - 1) errors.push(`genre.json lineage.sides ${sid}: its regions must sit next to each other in lineage.regions`);
  }
  for (const r of order) if (!owner[r]) errors.push(`genre.json lineage.sides: region "${r}" is in no side`);
  if (LIN.crossing && typeof LIN.crossing !== "object") errors.push(`genre.json lineage.crossing: must be {label, summary}`);
} else if (LIN.crossing) errors.push(`genre.json lineage.crossing needs lineage.sides`);
// Optional vertical scale: [desktop, phone] pixels per year (default [3.4, 3], right for centuries; a list
// spanning about a century reads better at roughly 10–16).
if (LIN.yearPx != null && !(Array.isArray(LIN.yearPx) && LIN.yearPx.length === 2 && LIN.yearPx.every((v) => typeof v === "number" && v >= 1 && v <= 40)))
  errors.push(`genre.json lineage.yearPx: give [desktop, phone] pixels per year, each a number from 1 to 40`);
// Optional slower stretch before a year: [year, desktop, phone], for a few sparse early centuries above a dense recent one.
if (LIN.yearPxBefore != null && !(Array.isArray(LIN.yearPxBefore) && LIN.yearPxBefore.length === 3 && LIN.yearPxBefore.every((v) => typeof v === "number") &&
    LIN.yearPxBefore[1] >= 0.3 && LIN.yearPxBefore[1] <= 40 && LIN.yearPxBefore[2] >= 0.3 && LIN.yearPxBefore[2] <= 40))
  errors.push(`genre.json lineage.yearPxBefore: give [year, desktop, phone], the two pixel values each from 0.3 to 40`);
// Optional "via": who carried each link, for maps whose dots are not people. Setting viaLabel makes via required.
// Optional tree layout (no lifespans; dots at the first year) and dot groups (colours, at most 8).
if (LIN.layout != null && LIN.layout !== "tree" && LIN.layout !== "focus") errors.push(`genre.json lineage.layout: "tree", "focus" or leave it out`);
// Optional piecewise time scale: [[fromYear, desktop px/yr, phone px/yr], …] with rising years.
if (LIN.yearScale != null) {
  const ys = LIN.yearScale;
  if (!Array.isArray(ys) || !ys.length || ys.some((s) => !Array.isArray(s) || s.length !== 3 || s.some((v) => typeof v !== "number") || s[1] < 0.3 || s[1] > 40 || s[2] < 0.3 || s[2] > 40))
    errors.push(`genre.json lineage.yearScale: give [[fromYear, desktop, phone], …], pixel values each from 0.3 to 40`);
  else for (let i = 1; i < ys.length; i++) if (ys[i][0] <= ys[i - 1][0]) errors.push(`genre.json lineage.yearScale: years must rise (${ys[i - 1][0]} then ${ys[i][0]})`);
}
// Focus layout: lineage.focus = {id, left: [label, subline], right: [label, subline], spineWidth?: [desktop, phone]}.
if (LIN.layout === "focus") {
  const f = LIN.focus;
  const pair = (v) => Array.isArray(v) && v.length === 2 && v.every((x) => typeof x === "string");
  if (!f || typeof f !== "object" || !/^[a-z0-9]+$/.test(f.id || "")) errors.push(`genre.json lineage.focus: {id, left, right} is required for layout "focus"`);
  else {
    if (!pair(f.left) || !pair(f.right)) errors.push(`genre.json lineage.focus: left and right are [label, subline]`);
    if (f.spineWidth != null && !(Array.isArray(f.spineWidth) && f.spineWidth.length === 2 && f.spineWidth.every((v) => typeof v === "number" && v >= 120 && v <= 400)))
      errors.push(`genre.json lineage.focus.spineWidth: [desktop, phone], each 120–400 px`);
  }
} else if (LIN.focus != null) errors.push(`genre.json lineage.focus needs lineage.layout "focus"`);
// Colour switch: {default?: family|place|channel|quiet, place?: [[id, label, [regionIds]], …] (up to 5)}.
if (LIN.colourModes != null) {
  const cm = LIN.colourModes, regs = new Set(LIN.regions.map((r) => r[0]));
  if (typeof cm !== "object" || Array.isArray(cm)) errors.push(`genre.json lineage.colourModes: an object {default, place}`);
  else {
    if (cm.default != null && !["family", "place", "channel", "quiet"].includes(cm.default)) errors.push(`genre.json lineage.colourModes.default: family, place, channel or quiet`);
    if (cm.default === "place" && !(cm.place && cm.place.length)) errors.push(`genre.json lineage.colourModes.default "place" needs colourModes.place`);
    if (cm.place != null) {
      if (!Array.isArray(cm.place) || !cm.place.length || cm.place.length > 5) errors.push(`genre.json lineage.colourModes.place: 1–5 [id, label, [regionIds]] groups (the page has 5 link colours)`);
      else {
        const seen = {};
        for (const g of cm.place) {
          if (!Array.isArray(g) || g.length !== 3 || !/^[a-z0-9]+$/.test(g[0] || "") || !g[1] || !Array.isArray(g[2])) { errors.push(`genre.json lineage.colourModes.place: each group is [id, label, [regionIds]]`); continue; }
          for (const r of g[2]) { if (!regs.has(r)) errors.push(`genre.json lineage.colourModes.place ${g[0]}: unknown region "${r}"`); else if (seen[r]) errors.push(`genre.json lineage.colourModes.place: region "${r}" is in two groups`); seen[r] = g[0]; }
        }
        for (const r of regs) if (!seen[r]) warn.push(`genre.json lineage.colourModes.place: region "${r}" is in no group (its links stay grey)`);
      }
    }
  }
}
if (!Array.isArray(LIN.groups) || LIN.groups.length > 8 || LIN.groups.some((g) => !Array.isArray(g) || g.length !== 2 || !/^[a-z0-9]+$/.test(g[0] || "") || !g[1]))
  errors.push(`genre.json lineage.groups: up to 8 [id, label] pairs`);
if (LIN.viaLabel != null && (typeof LIN.viaLabel !== "string" || !LIN.viaLabel)) errors.push(`genre.json lineage.viaLabel: a short label such as "Carried by"`);
if (fs.existsSync(lineageDir)) {
  const pb = readJson(path.join(lineageDir, "places.json"), { places: {}, bridges: [] });
  LIN.places = pb.places || {};
  LIN.bridges = pb.bridges || [];
  LIN.families = readJson(path.join(lineageDir, "families.json"), { families: [] }).families || [];
  LIN.ideas = readJson(path.join(lineageDir, "ideas.json"), { ideas: [] }).ideas || [];
  LIN.glossary = readJson(path.join(lineageDir, "glossary.json"), { glossary: [] }).glossary || [];
  for (const f of fs.readdirSync(lineageDir).filter((f) => /^links-.*\.json$/.test(f)).sort()) {
    const d = readJson(path.join(lineageDir, f));
    for (const l of d.links || []) { l.__file = f; LIN.links.push(l); }
  }
  validateLineage();
}
function validateLineage() {
  const regionIds = new Set(LIN.regions.map((r) => r[0]));
  const nodes = new Set();
  for (const [cid, pl] of Object.entries(LIN.places)) {
    if (!compById[cid]) errors.push(`lineage places: "${cid}" is not a ${G.terms.artist} in the catalogue`);
    if (!regionIds.has(pl.region)) errors.push(`lineage places ${cid}: unknown region "${pl.region}" (genre.json lineage.regions)`);
    if (!pl.born || !pl.worked) errors.push(`lineage places ${cid}: born and worked are required`);
    if (pl.peak != null && typeof pl.peak !== "number") errors.push(`lineage places ${cid}: peak must be a year (number)`);
    if (pl.group != null && !LIN.groups.some((g) => g[0] === pl.group)) errors.push(`lineage places ${cid}: group "${pl.group}" is not in genre.json lineage.groups`);
    if (LIN.groups.length && pl.group == null && LIN.layout !== "focus") warn.push(`lineage places ${cid}: no group (its dot stays grey)`);
    if (pl.focusSide != null && !["in", "out"].includes(pl.focusSide)) errors.push(`lineage places ${cid}: focusSide must be "in" or "out"`);
    const isFocus = LIN.layout === "focus" && LIN.focus && LIN.focus.id === cid;
    if ((pl.posts != null || pl.spineLabels != null) && !isFocus) errors.push(`lineage places ${cid}: posts and spineLabels belong only to the focus person (genre.json lineage.focus.id)`);
    if (isFocus && pl.posts != null) {
      const c = compById[cid], b = c ? year(c[3]) : NaN, d = c ? year(c[4]) : NaN, paras = Array.isArray(pl.story) ? pl.story.length : 0;
      if (!Array.isArray(pl.posts) || !pl.posts.length) errors.push(`lineage places ${cid}: posts must be a list of {name, from, to, story?}`);
      else pl.posts.forEach((p, i) => {
        const w = `lineage places ${cid} post ${i + 1}`;
        if (!p || !p.name || typeof p.from !== "number" || typeof p.to !== "number" || p.to <= p.from) { errors.push(`${w}: needs name, from and to (years, to after from)`); return; }
        if (i === 0 && !isNaN(b) && p.from < b) errors.push(`${w}: starts before ${cid} was born`);
        if (!isNaN(d) && p.to > d + 1) errors.push(`${w}: ends after ${cid} died`);
        if (i && pl.posts[i - 1] && p.from !== pl.posts[i - 1].to) errors.push(`${w}: must start where the post before it ends (${pl.posts[i - 1].to})`);
        if (p.story != null && (!Array.isArray(p.story) || p.story.some((k) => !Number.isInteger(k) || k < 1 || k > paras))) errors.push(`${w}: story is a list of paragraph numbers, 1–${paras}`);
      });
    }
    if (isFocus && pl.spineLabels != null) {
      if (typeof pl.spineLabels !== "object" || Array.isArray(pl.spineLabels)) errors.push(`lineage places ${cid}: spineLabels is {workId: "short label"}`);
      else for (const [wid, lab] of Object.entries(pl.spineLabels)) {
        if (!workIds.has(cid + "." + wid)) errors.push(`lineage places ${cid}: spineLabels "${wid}" is not one of its curated ${G.terms.works}`);
        if (typeof lab !== "string" || !lab.trim()) errors.push(`lineage places ${cid}: spineLabels "${wid}" needs a label`);
      }
    }
    nodes.add(cid);
  }
  for (const b of LIN.bridges) {
    if (!/^[a-z0-9]+$/.test(b.id || "")) errors.push(`lineage bridge: bad id ${b.id}`);
    if (compById[b.id]) errors.push(`lineage bridge ${b.id}: already a ${G.terms.artist} in the catalogue; use places instead`);
    if (!regionIds.has(b.region)) errors.push(`lineage bridge ${b.id}: unknown region "${b.region}"`);
    for (const k of ["name", "born", "role", "bornIn", "worked"]) if (b[k] == null || b[k] === "") errors.push(`lineage bridge ${b.id}: ${k} is required`);
    if (b.peak != null && typeof b.peak !== "number") errors.push(`lineage bridge ${b.id}: peak must be a year (number)`);
    if (b.group != null && !LIN.groups.some((g) => g[0] === b.group)) errors.push(`lineage bridge ${b.id}: group "${b.group}" is not in genre.json lineage.groups`);
    if (b.focusSide != null && !["in", "out"].includes(b.focusSide)) errors.push(`lineage bridge ${b.id}: focusSide must be "in" or "out"`);
    nodes.add(b.id);
  }
  const gkeys = new Set();
  for (const g of LIN.glossary) { gkeys.add(g.term.toLowerCase()); for (const a of g.aliases || []) gkeys.add(String(a).toLowerCase()); }
  const glossRefs = (txt, where) => { for (const m of String(txt || "").matchAll(/\[\[([^\]]+)\]\]/g)) if (!gkeys.has(m[1].split("|")[0].toLowerCase())) errors.push(`${where}: glossary term "${m[1]}" is not in glossary.json`); };
  // Optional per-person story (places and bridges): story = [paragraph, …], storySources = [{note, url?}, …].
  const storyCheck = (o, where) => {
    if (o.storyTitle != null && (typeof o.storyTitle !== "string" || !o.storyTitle.trim())) errors.push(`${where}: storyTitle must be non-empty text`);
    if (o.story != null) {
      if (!Array.isArray(o.story) || !o.story.length || o.story.some((p) => typeof p !== "string" || !p.trim())) errors.push(`${where}: story must be a list of non-empty paragraphs`);
      else o.story.forEach((p, i) => glossRefs(p, `${where} story ${i + 1}`));
    }
    if (o.storySources != null) {
      if (!Array.isArray(o.storySources) || o.storySources.some((x) => !x || typeof x.note !== "string" || !x.note)) errors.push(`${where}: storySources must be a list of {note, url?}`);
      else for (const x of o.storySources) if (x.url && !/^https:\/\//.test(x.url)) errors.push(`${where}: storySources url must start with https://`);
    }
    if (o.story != null && o.storySources == null) warn.push(`${where}: story has no storySources`);
  };
  for (const [cid, pl] of Object.entries(LIN.places)) storyCheck(pl, `lineage places ${cid}`);
  for (const b of LIN.bridges) storyCheck(b, `lineage bridge ${b.id}`);
  const famIds = new Set(LIN.families.map((f) => f.id));
  for (const f of LIN.families) glossRefs(f.summary, `lineage family ${f.id}`);
  if (LIN.families.length > 5) errors.push(`lineage families: at most 5 (the page has 5 family colours)`);
  const ideaIds = new Set(LIN.ideas.map((i) => i.id));
  const TYPES = ["taught", "treatise", "studied", "modelled", "championed", "met", "circle", "family", "reacted"];
  const CONF = ["documented", "accepted", "disputed"];
  const ids = new Set();
  const tagUse = {};
  for (const l of LIN.links) {
    const w = `lineage ${l.__file} ${l.id}`;
    if (!/^[a-z0-9-]+$/.test(l.id || "")) errors.push(`${w}: bad link id`);
    if (ids.has(l.id)) errors.push(`${w}: duplicate link id`);
    ids.add(l.id);
    for (const k of ["from", "to"]) if (!nodes.has(l[k])) errors.push(`${w}: ${k} "${l[k]}" has no place or bridge entry`);
    if (!TYPES.includes(l.type)) errors.push(`${w}: type must be one of ${TYPES.join(", ")}`);
    if (!CONF.includes(l.confidence)) errors.push(`${w}: confidence must be documented, accepted or disputed`);
    if (l.ideaStatus && !["accepted", "unproven"].includes(l.ideaStatus)) errors.push(`${w}: ideaStatus must be accepted or unproven`);
    if (typeof l.year !== "number") errors.push(`${w}: year must be a number`);
    if (!l.idea) errors.push(`${w}: idea is required`);
    if (l.via != null && (typeof l.via !== "string" || !l.via)) errors.push(`${w}: via must be a non-empty string`);
    if (LIN.viaLabel && !l.via) errors.push(`${w}: via is required (genre.json lineage.viaLabel is set): name who carried the link`);
    if (l.fromPiece && l.toPiece && !l.listenFor) errors.push(`${w}: listenFor is required when the link has a piece on each side`);
    else if ((l.fromPiece || l.toPiece) && !l.listenFor) warn.push(`${w}: no listenFor for its piece`);
    if (l.type === "reacted" && !l.context) errors.push(`${w}: a reacted link needs context`);
    if (l.confidence === "disputed" && !l.dispute) errors.push(`${w}: a disputed link needs a dispute line`);
    if (!l.source || !l.source.note) errors.push(`${w}: source.note is required`);
    if (l.source && l.source.url && !/^https:\/\//.test(l.source.url)) errors.push(`${w}: source.url must start with https://`);
    if (!Array.isArray(l.tags) || !l.tags.length || l.tags.length > 3) errors.push(`${w}: 1–3 tags`);
    for (const t of l.tags || []) { if (!ideaIds.has(t)) errors.push(`${w}: tag "${t}" is not an idea in ideas.json`); tagUse[t] = (tagUse[t] || 0) + 1; }
    for (const [k, end] of [["fromPiece", "from"], ["toPiece", "to"]]) {
      const p = l[k]; if (!p) continue;
      if (p.external) { if (!p.title || typeof p.year !== "number" || !p.q) errors.push(`${w}: external ${k} needs title, year (number) and q`); continue; }
      if (p.composer !== l[end]) warn.push(`${w}: ${k} is by ${p.composer}, not the link's ${end} (${l[end]}); fine only when the work was published under another name`);
      if (!workIds.has(p.composer + "." + p.work)) errors.push(`${w}: ${k} ${p.composer}.${p.work} is not in the catalogue`);
    }
    for (const k of ["idea", "listenFor", "context", "dispute"]) glossRefs(l[k], w);
    linStats.byType[l.type] = (linStats.byType[l.type] || 0) + 1;
    for (const k of ["from", "to"]) linStats.perNode[l[k]] = (linStats.perNode[l[k]] || 0) + 1;
  }
  for (const i of LIN.ideas) {
    const w = `lineage idea ${i.id}`;
    if (!i.name || !i.summary) errors.push(`${w}: name and summary are required`);
    if (LIN.families.length && !famIds.has(i.family)) errors.push(`${w}: family "${i.family}" is not in families.json`);
    if ((tagUse[i.id] || 0) < 2) errors.push(`${w}: needs at least 2 links (has ${tagUse[i.id] || 0})`);
    const o = i.origin || {};
    if (o.composer && !workIds.has(o.composer + "." + o.work)) errors.push(`${w}: origin ${o.composer}.${o.work} is not in the catalogue`);
    if (!o.composer && !o.text) errors.push(`${w}: origin needs {composer, work, note} or {text}`);
    glossRefs(i.summary, w); glossRefs(o.note || o.text, w);
    for (const [lid, txt] of Object.entries(i.steps || {})) {
      const L = LIN.links.find((x) => x.id === lid);
      if (!L) errors.push(`${w}: step "${lid}" is not a link`);
      else if (!(L.tags || []).includes(i.id)) errors.push(`${w}: step "${lid}" is not tagged with this idea`);
      glossRefs(txt, w);
    }
  }
  for (const id of Object.keys(LIN.places)) if (!linStats.perNode[id] && LIN.links.length) warn.push(`lineage: ${id} has no links yet`);
  if (LIN.layout === "focus" && LIN.focus && LIN.focus.id) {
    const F = LIN.focus.id;
    if (!LIN.places[F]) errors.push(`genre.json lineage.focus.id "${F}" has no entry in lineage/places.json`);
    else {
      /* The same side rule as the page: more links into the focus person puts someone on the left ("in"). */
      const side = {}, all = Object.keys(LIN.places).concat(LIN.bridges.map((b) => b.id)), ent = (id) => LIN.places[id] || LIN.bridges.find((b) => b.id === id) || {};
      for (const id of all) {
        if (id === F) continue;
        const fs_ = ent(id).focusSide;
        const i = LIN.links.filter((l) => l.from === id && l.to === F).length, o = LIN.links.filter((l) => l.from === F && l.to === id).length;
        side[id] = fs_ === "in" ? -1 : fs_ === "out" ? 1 : i > o ? -1 : o > i ? 1 : 0;
      }
      for (const l of LIN.links) if (l.from !== F && l.to !== F && side[l.from] && side[l.to] && side[l.from] !== side[l.to])
        warn.push(`lineage ${l.id}: ${l.from} and ${l.to} sit on opposite sides of the focus person, so this link crosses the spine (set focusSide on one of them)`);
    }
  }
  for (const l of LIN.links) delete l.__file;
  LIN.links.sort((a, b) => a.year - b.year || a.from.localeCompare(b.from) || a.to.localeCompare(b.to));
}

// ---------- report ----------
const composers = ERAS.reduce((n, e) => n + byEra[e].length, 0);
if (!quiet) {
  console.log(`${G.terms.artists} ${composers} · curated ${G.terms.works} ${works} · complete-works entries ${completeWorks} · highlights ${essentials} · starred ${tops} · with ${G.terms.recordings} ${withRecs}`);
  if (Object.keys(about).length) console.log(`work guides (data/about): ${Object.keys(about).length}`);
  for (const e of ERAS) console.log(`  ${e.padEnd(13)} ${String(byEra[e].length).padStart(3)} ${G.terms.artists} ${String(byEra[e].reduce((n, c) => n + c[7].length, 0)).padStart(4)} curated ${G.terms.works}`);
  console.log("categories: " + catKeys.map((k) => `${k} ${tagCount[k] || 0}`).join(" · "));
  if (danceKeys.length) console.log("dances:     " + danceKeys.map((k) => `${k} ${tagCount[k] || 0}`).join(" · "));
  const files = Object.keys(completeOut);
  if (files.length) console.log("complete:   " + files.map((k) => `${k} ${compById[k].__complete}`).join(" · "));
  if (LIN.links.length || Object.keys(LIN.places).length) {
    console.log(`lineage: ${Object.keys(LIN.places).length} ${G.terms.artists} placed · ${LIN.bridges.length} bridge figures · ${LIN.links.length} links · ${LIN.ideas.length} ideas · ${LIN.glossary.length} glossary terms · ${LIN.families.length} families`);
    console.log("  link types: " + Object.entries(linStats.byType).map(([k, v]) => `${k} ${v}`).join(" · "));
    if (LIN.sides.length) {
      const sideOf = {}; LIN.sides.forEach((s) => s[2].forEach((r) => (sideOf[r] = s[1])));
      const regOf = (id) => (LIN.places[id] || (LIN.bridges.find((b) => b.id === id) || {})).region;
      const dir = {};
      for (const l of LIN.links) { const a = sideOf[regOf(l.from)], b = sideOf[regOf(l.to)]; if (a && b && a !== b) dir[`${a} → ${b}`] = (dir[`${a} → ${b}`] || 0) + 1; }
      const n = Object.values(dir).reduce((x, y) => x + y, 0);
      console.log(`  crossings: ${n} of ${LIN.links.length} links` + (n ? " (" + Object.entries(dir).map(([k, v]) => `${k} ${v}`).join(" · ") + ")" : ""));
    }
  }
  if (warn.length) console.log("warnings:\n  " + warn.join("\n  "));
}
if (errors.length) {
  console.error("ERRORS:\n  " + errors.join("\n  "));
  process.exit(1);
}
if (only) {
  if (!complete[only]) { console.error(`ERRORS:\n  no file data/complete/${only}.js, or it does not call COMPLETE("${only}", …)`); process.exit(1); }
  console.log(`ok: ${only} has ${compById[only].__complete} complete-works entries`);
  process.exit(0);
}
if (process.argv.includes("--check")) process.exit(0);

// ---------- write ----------
const data = ERAS.map((e) => [e, byEra[e].map((c) => c.slice(0, 9).filter((x, i) => i < 8 || x != null))]);
const tpl = fs.readFileSync(path.join(root, "page.html"), "utf8");
const safe = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const escHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const STAR = '<span class="topmark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z" fill="currentColor"/></svg></span>';

function lineageBlock() {
  const arr = (xs) => "[\n" + xs.map((x) => JSON.stringify(x)).join(",\n") + "\n]";
  const body = "var LINEAGE = {\n" +
    `"version": 1,\n"regions": ${JSON.stringify(LIN.regions)},\n` +
    (LIN.sides.length ? `"sides": ${JSON.stringify(LIN.sides)},\n"crossing": ${JSON.stringify(LIN.crossing || {})},\n` : "") +
    (LIN.yearPx ? `"yearPx": ${JSON.stringify(LIN.yearPx)},\n` : "") +
    (LIN.yearPxBefore ? `"yearPxBefore": ${JSON.stringify(LIN.yearPxBefore)},\n` : "") +
    (LIN.viaLabel ? `"viaLabel": ${JSON.stringify(LIN.viaLabel)},\n` : "") +
    (LIN.layout ? `"layout": ${JSON.stringify(LIN.layout)},\n` : "") +
    ["yearScale", "focus", "colourModes"].map((k) => (LIN[k] != null ? `"${k}": ${JSON.stringify(LIN[k])},\n` : "")).join("") +
    (LIN.groups.length ? `"groups": ${JSON.stringify(LIN.groups)},\n` : "") +
    `"places": {\n${Object.entries(LIN.places).map(([k, v]) => JSON.stringify(k) + ":" + JSON.stringify(v)).join(",\n")}\n},\n` +
    `"bridges": ${arr(LIN.bridges)},\n"families": ${arr(LIN.families)},\n"ideas": ${arr(LIN.ideas)},\n"glossary": ${arr(LIN.glossary)},\n"links": ${arr(LIN.links)}\n};`;
  return "<!-- ===================== LINEAGE DATA =====================\n" +
    "     Everything the Lineage tab shows comes from this block, generated by build.mjs from lineage/*.json.\n" +
    "     places{} for each catalogue id (region, born, worked), bridges[] (people outside the catalogue),\n" +
    "     families[] (colour groups), ideas[] (stories; steps keyed by link id), glossary[] ([[term]] in texts),\n" +
    "     links[] (one per idea passed on). -->\n" +
    '<script id="lineage-data">\n' + body.replace(/<\/(script)/gi, "<\\/$1") + "\n</script>\n" +
    "<!-- =================== END LINEAGE DATA =================== -->";
}

function render(friends) {
  const genre = {
    name: G.name, friends: !!friends, terms: G.terms, eras: G.eras, forms: G.forms, groups: G.groups,
    sortAs: G.sortAs || {}, scores: G.scores || null,
    ranking: ranking ? { ids: ranking.ids, title: ranking.title, note: ranking.note, rest: ranking.rest, tip: ranking.tip } : null,
    text: { headings: T.headings, promptSubject: T.promptSubject },
  };
  // Optional settings go in only when set, so lists that don't use them build exactly as before.
  for (const k of ["searchArtist", "sortByName", "defaultSort", "toHear"]) if (G[k] != null) genre[k] = G[k];
  for (const k of ["since", "topOne", "topMany", "worksBy", "lineage", "mapLink"]) if (T[k] != null) genre.text[k] = T[k];
  const fills = {
    __GENRE__: genre, __CATALOG__: data, __COMPLETE__: completeOut, __GROUPOF__: groupOf, __CATS__: CATS,
    __LINK__: legacy.link || {}, __PART__: legacy.part || {}, __ABOUT__: about,
  };
  // Wording first (so catalogue text can never be read as a token), then the data.
  let out = tpl;
  if (!ranking) out = out.replace(/\s*<option value="rank">%%rankSort%%<\/option>/, "");
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // brand: the short name in the page's top line (text.brand), or the list's full name.
  const tokens = { title: escHtml(G.name), brand: escHtml(T.brand || G.name), eyebrow: escHtml(G.eyebrow), searchPlaceholder: escHtml(T.searchPlaceholder), rankSort: escHtml(ranking ? ranking.sortLabel : ""),
    intro: T.intro.replace(/\{star\}/g, STAR) + (friends ? " " + T.friendsNote : ""), footer: T.footer,
    lineagePlacement: escHtml(T.lineagePlacement || "placed in the region where they did their main work") };
  for (const k of TERM_KEYS) { tokens[k] = G.terms[k]; tokens[cap(k)] = cap(G.terms[k]); }
  out = out.replace(/%%([A-Za-z]+)%%/g, (m, k) => {
    if (!(k in tokens)) throw new Error("template token without a value: " + m);
    return tokens[k];
  });
  for (const [ph, v] of Object.entries(fills)) {
    if (!out.includes(ph)) throw new Error("template placeholder missing: " + ph);
    out = out.replace(ph, () => safe(v));
  }
  if (!out.includes("__LINEAGE__")) throw new Error("template placeholder missing: __LINEAGE__");
  out = out.replace("__LINEAGE__", () => lineageBlock());
  return out;
}

for (const [friends, file] of [[false, `${G.slug}.html`], [true, `${G.slug}-friends.html`]]) {
  const out = render(friends);
  fs.writeFileSync(path.join(root, file), out);
  console.log(`wrote ${file} (${(out.length / 1024).toFixed(0)} KB)`);
}
