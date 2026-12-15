// Flags complete-works entries that look like a curated work of the same composer (fuzzy title match).
// Usage: node tools/dupcheck.mjs [composerId …]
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
const STOP = new Set("in no nos op the of and for a an major minor flat sharp de la le les der die das und von for with on".split(" "));
const toks = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/♭/g, "b").replace(/♯/g, "#")
  .replace(/[^a-z0-9#]+/g, " ").split(" ").filter((t) => t && !STOP.has(t));
const nums = (s) => (String(s).match(/\d+/g) || []).join(",");
let n = 0;
for (const [cid, groups] of Object.entries(X)) {
  const cur = C[cid][7];
  for (const g of groups) for (const e of g[3]) {
    if (cur.some((w) => w[0] === e[0])) continue; // a reference
    const te = new Set(toks(e[1]));
    for (const w of cur) {
      const tw = toks(w[1]);
      if (!tw.length) continue;
      const shared = tw.filter((t) => te.has(t)).length;
      const sim = shared / Math.max(tw.length, te.size);
      const cat = (x) => String(x || "").toLowerCase().replace(/[\s.,]/g, "");
      const sameCat = cat(e[2]) && cat(e[2]) === cat(w[2]);
      const titleNums = nums(e[1]) === nums(w[1]);
      if (sameCat || (sim >= 0.75 && titleNums && (!w[2] || !e[2]))) {
        console.log(`${cid}: complete "${e[0]}" ${e[1]} [${e[2]}]  ~  curated "${w[0]}" ${w[1]} [${w[2]}]`); n++;
      }
    }
  }
}
console.log(n ? `${n} possible duplicates` : "no likely duplicates");
