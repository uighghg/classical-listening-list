// Writes short Markdown digests of the data to ../review/, for a reader who can't run the page
// (another assistant reviewing the list, or anyone on GitHub).
// Usage: node tools/digest.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "..", "review");
const read = (...p) => fs.readFileSync(path.join(root, ...p), "utf8");
const json = (...p) => JSON.parse(read(...p));

const genre = json("genre.json");
const eraName = Object.fromEntries(genre.eras.map((e) => [e[0], e[1] + " (" + e[2] + ")"]));
const composers = []; // {id, name, short, born, died, nat, blurb, works, era}
const complete = {}; // id -> number of entries
const ctx = {
  ERA(era, comps) { for (const c of comps) composers.push({ id: c[0], name: c[1], short: c[2], born: c[3], died: c[4], nat: c[5], blurb: c[6], works: c[7], era }); },
  COMPLETE(id, groups) { complete[id] = groups.reduce((n, g) => n + g[3].length, 0); },
};
vm.createContext(ctx);
const run = (dir) => { for (const f of fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".js")).sort()) vm.runInContext(read(dir, f), ctx); };
run("data");
run(path.join("data", "complete"));

const byId = Object.fromEntries(composers.map((c) => [c.id, c]));
const rank = Object.fromEntries(json("data", "ranking.json").ids.map((id, i) => [id, i + 1]));
const about = {};
for (const f of fs.readdirSync(path.join(root, "data", "about"))) about[f.replace(/\.json$/, "")] = json("data", "about", f);
const formName = Object.fromEntries((genre.forms || []).map((f) => [f[0], f[1]]));

const places = json("lineage", "places.json");
const bridges = Object.fromEntries((places.bridges || []).map((b) => [b.id, b]));
const links = [];
for (const f of fs.readdirSync(path.join(root, "lineage")).filter((f) => /^links-.*\.json$/.test(f)).sort()) for (const l of json("lineage", f).links) links.push(Object.assign({ file: f }, l));
const ideasFile = json("lineage", "ideas.json");
const ideas = Array.isArray(ideasFile) ? ideasFile : ideasFile.ideas;
const families = json("lineage", "families.json").families;
const linkCount = {};
for (const l of links) for (const k of [l.from, l.to]) linkCount[k] = (linkCount[k] || 0) + 1;

const life = (c) => (c.born == null ? "" : " (" + c.born + "–" + (c.died == null ? "" : c.died) + ")");
const cats = json("data", "categories.json");
const catLegend = (cats.categories || []).map((c) => "`" + c[0] + "` " + c[1]).concat((cats.dances || []).map((d) => "`" + d[0] + "` " + d[1])).join(" · ");
const isTop = (w) => /(^| )top( |$)/.test(w[5] || "");
const isHi = (w) => /(^| )e( |$)/.test(w[5] || "");
const cell = (s) => String(s == null ? "" : s).replace(/\[\[(?:[^\]|]*\|)?([^\]]+)\]\]/g, "$1").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const who = (id) => (byId[id] ? byId[id].short : bridges[id] ? bridges[id].name + " (bridge)" : id);
const head = (title, lines) => "# " + title + "\n\n" + "Written by `fugue-list/tools/digest.mjs` from the data files. Do not edit by hand.\n\n" + lines.join("\n") + "\n";
const write = (name, text) => { fs.writeFileSync(path.join(out, name), text); console.log(name.padEnd(22) + (text.length / 1024).toFixed(0).padStart(5) + " KB"); };
fs.mkdirSync(out, { recursive: true });

// 1. composers.md
{
  const L = [];
  const totalCurated = composers.reduce((n, c) => n + c.works.length, 0);
  const totalComplete = Object.values(complete).reduce((a, b) => a + b, 0);
  const guides = Object.values(about).reduce((n, a) => n + Object.keys(a).length, 0);
  L.push(`${composers.length} composers · ${totalCurated} curated works (${composers.reduce((n, c) => n + c.works.filter(isTop).length, 0)} top works, ${composers.reduce((n, c) => n + c.works.filter(isHi).length, 0)} highlights) · ${totalComplete} complete-works entries for ${Object.keys(complete).length} composers · ${guides} work guides · ${links.length} Lineage links in ${ideas.length} ideas.`);
  L.push("", "Columns: **rank** is the place in Charles H. Smith's top 100 (blank outside it); **curated** is the number of hand-picked works with a note; **top** is how many of those are starred; **complete** is the size of the complete-works list; **guides** is the number of works with a History and Listening guide; **links** is the number of Lineage links to or from the composer.");
  for (const era of genre.eras) {
    const list = composers.filter((c) => c.era === era[0]);
    L.push("", `## ${eraName[era[0]]}: ${list.length} composers`, "", "| id | composer | life | nationality | rank | curated | top | complete | guides | links |", "|---|---|---|---|---|---|---|---|---|---|");
    for (const c of list) L.push(`| ${c.id} | ${cell(c.name)} | ${c.born == null ? "" : c.born + "–" + (c.died == null ? "" : c.died)} | ${cell(c.nat)} | ${rank[c.id] || ""} | ${c.works.length} | ${c.works.filter(isTop).length} | ${complete[c.id] || ""} | ${about[c.id] ? Object.keys(about[c.id]).length : ""} | ${linkCount[c.id] || ""} |`);
  }
  write("composers.md", head("Composers in the list", L));
}

// 2. top-works.md
{
  const L = ["The starred works: what the list says a newcomer should hear first from each composer (at most 5 for a composer with a big body of work, 2 otherwise). Composers are in ranking order, then A–Z. “guide” marks a work with a History and Listening guide in `fugue-list/data/about/`."];
  const order = composers.slice().sort((a, b) => (rank[a.id] || 999) - (rank[b.id] || 999) || a.short.localeCompare(b.short));
  for (const c of order) {
    const tops = c.works.filter(isTop);
    if (!tops.length) continue;
    L.push("", `## ${c.name}${life(c)}${rank[c.id] ? " · no. " + rank[c.id] : ""}`, "", cell(c.blurb), "");
    for (const w of tops) L.push(`- **${cell(w[1])}**${w[2] ? ", " + cell(w[2]) : ""} (${[w[3], formName[w[4]] || w[4]].filter(Boolean).join(", ")})${about[c.id] && about[c.id][w[0]] ? " · guide" : ""}: ${cell(w[6])}${w[7] && w[7].length ? " *Recording: " + cell(w[7][0]) + ".*" : ""}`);
  }
  write("top-works.md", head("Top works", L));
}

// 3. curated-works.md
{
  const L = ["Every curated work, one line each: `id | title | catalogue | year | form | flags`. Flags: `e` is a highlight, `top` is a starred top work, the rest are categories and dance types from `fugue-list/data/categories.json`. The notes and recordings are in `fugue-list/data/*.js`.", "", "The flag keys and the labels the page shows for them: " + catLegend + "."];
  for (const era of genre.eras) {
    L.push("", `## ${eraName[era[0]]}`);
    for (const c of composers.filter((c) => c.era === era[0])) {
      L.push("", `### ${c.name} (\`${c.id}\`)`, "", "```");
      for (const w of c.works) L.push([w[0], w[1], w[2], w[3], w[4], w[5]].join(" | "));
      L.push("```");
    }
  }
  write("curated-works.md", head("Curated works", L));
}

// 4. lineage.md
{
  const L = [];
  const n = (k, v) => links.filter((l) => l[k] === v).length;
  L.push(`${links.length} links between ${Object.keys(places.places).length} placed composers and ${Object.keys(bridges).length} bridge figures, grouped into ${ideas.length} ideas in ${families.length} families.`);
  L.push("", `Confidence: documented ${n("confidence", "documented")}, accepted ${n("confidence", "accepted")}, disputed ${n("confidence", "disputed")}. Links where the contact is real but the passing-on of the idea is not shown (\`ideaStatus: unproven\`): ${n("ideaStatus", "unproven")}.`);
  L.push("", "The full records, with what to listen for, the context and the source of each link, are in `fugue-list/lineage/links-*.json`.");
  L.push("", "## Families", "");
  for (const f of families) L.push(`- **${cell(f.name)}** (\`${f.id}\`): ${cell(f.summary)}`);
  L.push("", "## Ideas", "");
  const linkById = Object.fromEntries(links.map((l) => [l.id, l]));
  for (const i of ideas) {
    L.push(`### ${cell(i.name)} (\`${i.id}\`, ${i.family})`, "", cell(i.summary), "");
    if (i.origin && i.origin.note) L.push("Origin: " + cell(i.origin.note), "");
    for (const [id, text] of Object.entries(i.steps || {})) { const l = linkById[id]; L.push(`- ${l ? who(l.from) + " → " + who(l.to) + " (" + l.year + ")" : id}: ${cell(text)}`); }
    L.push("");
  }
  L.push("## All links", "", "| from | to | year | type | confidence | idea | source |", "|---|---|---|---|---|---|---|");
  for (const l of links.slice().sort((a, b) => a.year - b.year)) L.push(`| ${who(l.from)} | ${who(l.to)} | ${l.year} | ${l.type} | ${l.confidence}${l.ideaStatus === "unproven" ? ", idea unproven" : ""} | ${cell(l.idea)} | ${cell(l.source && l.source.note)} |`);
  write("lineage.md", head("Lineage: how ideas travelled", L));
}

// 5. marks.md: the owner's marks, when a snapshot of them is in ../review/marks.json
if (fs.existsSync(path.join(out, "marks.json"))) {
  const snap = JSON.parse(fs.readFileSync(path.join(out, "marks.json"), "utf8"));
  const legacy = json("legacy-links.json");
  const workOf = {}; // "composer.work" -> {c, w}
  for (const c of composers) for (const w of c.works) workOf[c.id + "." + w[0]] = { c, w };
  const rows = Object.entries(snap.pieces).map(([id, p]) => {
    const part = !p.cat && !legacy.link[id] && legacy.part[id];
    const key = p.cat || legacy.link[id] || part || "";
    const hit = workOf[key] || (byId[key.split(".")[0]] ? { c: byId[key.split(".")[0]], w: null } : null);
    return { id, p, key, part: !!part, c: hit && hit.c, w: hit && hit.w };
  }).sort((a, b) => b.p.rating - a.p.rating || (a.c ? a.c.short : a.p.composer).localeCompare(b.c ? b.c.short : b.p.composer) || a.p.title.localeCompare(b.p.title));
  const mean = (list) => (list.reduce((n, r) => n + r.p.rating, 0) / list.length).toFixed(1);
  const day = (ms) => (ms ? new Date(ms).toISOString().slice(0, 10) : "");
  const table = (title, groups) => {
    const lines = ["", `## ${title}`, "", "| | works | average | against the overall average |", "|---|---|---|---|"];
    for (const [name, list] of groups) if (list.length) lines.push(`| ${cell(name)} | ${list.length} | ${mean(list)} | ${(mean(list) - mean(rows) >= 0 ? "+" : "") + (mean(list) - mean(rows)).toFixed(1)} |`);
    return lines;
  };
  const L = [`A snapshot of the owner's marks on the live page, taken on ${snap.exported}: ${rows.length} works heard and scored from 1 to 10, average ${mean(rows)}, ${rows.filter((r) => r.p.fav).length} favourites. The same data, in the form the local preview can load, is in \`review/marks.json\`.`];
  const rated = rows.map((r) => r.p.ratedAt).filter(Boolean).sort();
  L.push("", `It shows what the owner has heard and how they liked it, so use it to judge whether the list's suggestions fit them. The scores were given between ${day(rated[0])} and ${day(rated[rated.length - 1])}, and the list began as a list of fugues, so it is not a picture of their whole taste.`);
  L.push(...table("By era", genre.eras.map((e) => [e[1], rows.filter((r) => r.c && r.c.era === e[0])])));
  L.push(...table("By form (curated works only)", (genre.forms || []).map((f) => [f[1], rows.filter((r) => r.w && r.w[4] === f[0])])));
  L.push(...table("By category (curated works only)", (cats.categories || []).map((k) => [k[1], rows.filter((r) => r.w && new RegExp("(^| )" + k[0] + "( |$)").test(r.w[5] || ""))])));
  const byComp = {};
  for (const r of rows) (byComp[r.c ? r.c.short : r.p.composer] = byComp[r.c ? r.c.short : r.p.composer] || []).push(r);
  L.push(...table("By composer (two works or more)", Object.entries(byComp).filter((e) => e[1].length > 1).sort((a, b) => mean(b[1]) - mean(a[1]) || b[1].length - a[1].length)));
  L.push("", "## Every work heard", "", "“fav” is a favourite. “work” is the id of the curated work (`composer.work`); “part of” means the mark is on one movement or section of it; a blank form means the work is in the complete-works list, not among the curated ones. “heard” is blank where the mark is older than the date field.", "", "| score | fav | composer | title | work | era | form | heard |", "|---|---|---|---|---|---|---|---|");
  for (const r of rows) L.push(`| ${r.p.rating} | ${r.p.fav ? "fav" : ""} | ${cell(r.c ? r.c.short : r.p.composer)} | ${cell(r.p.title)} | ${r.part ? "part of " : ""}${r.key} | ${r.c ? genre.eras.find((e) => e[0] === r.c.era)[1] : ""} | ${r.w ? formName[r.w[4]] || r.w[4] : ""} | ${day(r.p.heardAt)} |`);
  write("marks.md", head("The owner's marks", L).replace("from the data files", "from `review/marks.json` and the data files"));
}
