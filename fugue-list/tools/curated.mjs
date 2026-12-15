// Prints an artist's curated works: id | title | catalogue | year | form | flags
// Usage: node tools/curated.mjs <artistId>
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const id = process.argv[2];
let found = null;
const ctx = { ERA(era, comps) { for (const c of comps) if (c[0] === id) found = c; } };
vm.createContext(ctx);
for (const f of fs.readdirSync(path.join(root, "data")).filter((f) => f.endsWith(".js"))) vm.runInContext(fs.readFileSync(path.join(root, "data", f), "utf8"), ctx);
if (!found) { console.error("unknown id " + id); process.exit(1); }
console.log(`${found[1]} (${found[3]}–${found[4] ?? ""}), ${found[7].length} curated works:`);
for (const w of found[7]) console.log([w[0], w[1], w[2], w[3], w[4], w[5]].join(" | "));
