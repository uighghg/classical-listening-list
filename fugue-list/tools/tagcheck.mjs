// Lists complete-works entries whose title suggests a tag they don't carry (or carry a dance type their title doesn't suggest),
// plus catch-all entries that aren't real pieces ("Other songs", "Motets and …"). Review by hand: these are hints, not errors.
// Usage: node tools/tagcheck.mjs [composerId …]
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = {}, X = {};
const ctx = { ERA(e, comps) { for (const c of comps) C[c[0]] = c; }, COMPLETE(id, groups) { X[id] = groups; } };
vm.createContext(ctx);
for (const f of fs.readdirSync(path.join(root, "data")).filter((f) => f.endsWith(".js"))) vm.runInContext(fs.readFileSync(path.join(root, "data", f), "utf8"), ctx);
const only = process.argv.slice(2);
for (const f of fs.readdirSync(path.join(root, "data/complete")).filter((f) => f.endsWith(".js"))) {
  if (only.length && !only.includes(f.replace(/\.js$/, ""))) continue;
  vm.runInContext(fs.readFileSync(path.join(root, "data/complete", f), "utf8"), ctx);
}
const words = (s) => String(s || "").split(/\s+/).filter(Boolean);
const tagsOf = (g, e) => {
  const t = new Set(words(g[2]));
  for (const w of words(e[5])) w.startsWith("-") ? t.delete(w.slice(1)) : t.add(w);
  return t;
};
// title pattern -> tag it suggests
const HINTS = [
  ["lament", /requiem|lament|elegy|elegie|élégie|elegia|trauer|funeral|funèbre|funebre|in memoriam|tombeau|threnody|totenfeier|epitaph|dirge/i],
  ["sacred", /\bmass\b|\bmesse\b|\bmissa\b|motet|psalm|magnificat|te deum|stabat|ave maria|\brequiem\b|oratorio|kyrie|\bcredo\b|vespers|litany|liturg|pater noster|salve regina|ave verum|tantum ergo|miserere|anthem|hymn|chorale prelude|cantique|o salutaris|offertor|benedictus|agnus dei|passion\b/i],
  ["waltz", /waltz|walzer|valse|valzer/i],
  ["mazurka", /mazurk/i],
  ["polonaise", /polonais|polacca/i],
  ["minuet", /minuet|menuet|menuett|minuetto/i],
  ["polka", /polka|galop/i],
  ["tarantella", /tarantel|saltarell/i],
  ["landler", /ländler|landler|deutsche tänze|german dance/i],
  ["spanish", /bolero|fandango|\bjota\b|habanera|seguidill|sevillan|malague/i],
  ["tango", /\btango/i],
  ["ragtime", /\brag\b|ragtime|cake-?walk/i],
  ["fugue", /fugue|fuga\b|fughetta|\bcanons?\b|ricercar/i],
  ["variations", /variation|variazion|passacaglia|chaconne|ciaccona|ground\b/i],
  ["ballet", /\bballet\b|ballett/i],
];
const DANCE_RE = Object.fromEntries(HINTS.filter(([k]) => ["waltz", "mazurka", "polonaise", "minuet", "polka", "tarantella", "landler", "spanish", "tango", "ragtime"].includes(k)));
const CATCHALL = /^(other|various|miscellaneous|misc\.|further|additional|\d+ other)\b|\band other\b|^(motets|partsongs|songs|choruses|pieces|works)( and| for|$)/i;
let n = 0;
for (const [cid, groups] of Object.entries(X)) {
  const cur = new Set((C[cid]?.[7] || []).map((w) => w[0]));
  const out = [];
  for (const g of groups) for (const e of g[3]) {
    if (cur.has(e[0])) continue;
    const t = tagsOf(g, e), title = e[1];
    if (CATCHALL.test(title)) out.push(`catch-all  ${e[0]}: ${title}`);
    for (const [tag, re] of HINTS) if (re.test(title) && !t.has(tag)) out.push(`missing ${tag.padEnd(10)} ${e[0]}: ${title}  [${[...t].join(" ")}]`);
    for (const [tag, re] of Object.entries(DANCE_RE)) if (t.has(tag) && !re.test(title) && !re.test(g[0])) out.push(`check ${tag.padEnd(12)} ${e[0]}: ${title}  [${g[0]}]`);
  }
  if (out.length) { console.log(`== ${cid}`); for (const l of out) console.log("  " + l); n += out.length; }
}
console.log(n + " hints");
