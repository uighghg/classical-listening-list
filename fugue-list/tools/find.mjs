// Finds works by an artist whose title or catalogue number matches a pattern, in the curated list and the
// complete-works list. Prints the id to use in Lineage pieces: {composer: "<artistId>", work: "<workId>"}.
// Usage: node tools/find.mjs <artistId>:<regex> [<artistId>:<regex> …]     e.g. node tools/find.mjs bach:"well-tempered|wtc"
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = {}, X = {};
const ctx = { ERA(e, comps) { for (const c of comps) C[c[0]] = c; }, COMPLETE(id, groups) { X[id] = groups; } };
vm.createContext(ctx);
for (const f of fs.readdirSync(path.join(root, "data")).filter((f) => f.endsWith(".js"))) vm.runInContext(fs.readFileSync(path.join(root, "data", f), "utf8"), ctx);
const cdir = path.join(root, "data/complete");
if (fs.existsSync(cdir)) for (const f of fs.readdirSync(cdir).filter((f) => f.endsWith(".js"))) vm.runInContext(fs.readFileSync(path.join(cdir, f), "utf8"), ctx);
let bad = false;
for (const arg of process.argv.slice(2)) {
  const i = arg.indexOf(":"), id = arg.slice(0, i), rx = new RegExp(arg.slice(i + 1), "i");
  const c = C[id];
  if (!c) { console.error(`unknown id ${id}`); bad = true; continue; }
  for (const w of c[7]) if (rx.test(`${w[1]} ${w[2]}`)) console.log(`${id}.${w[0]} | ${w[1]} | ${w[2]} | ${w[3]}`);
  for (const g of X[id] || []) for (const e of g[3]) if (Array.isArray(e) && rx.test(`${e[1]} ${e[2]}`)) console.log(`${id}.${e[0]} [complete: ${g[0]}] | ${e[1]} | ${e[2]} | ${e[3]}`);
}
process.exit(bad ? 1 : 0);
