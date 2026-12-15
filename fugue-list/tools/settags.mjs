// Applies category tags and stars to the curated data files.
// Usage: node tools/settags.mjs <tags.json> [stars.json]
//   tags.json:  { "composer.work": "tag tag …" }   (category + dance keys only; replaces the work's tags)
//   stars.json: [ "composer.work", … ]              (works that get the "top" star; all others lose it)
// The highlight flag "e" is kept as it is.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const tags = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const stars = process.argv[3] ? new Set(JSON.parse(fs.readFileSync(process.argv[3], "utf8"))) : null;
const seen = new Set();
const FORMS = JSON.parse(fs.readFileSync(path.join(root, "genre.json"), "utf8")).forms.map((f) => f[0]);
const FORM_FLAGS = new RegExp(`, "(${FORMS.join("|")})", "([^"]*)", `);
for (const f of fs.readdirSync(path.join(root, "data")).filter((f) => f.endsWith(".js"))) {
  const p = path.join(root, "data", f);
  let comp = null;
  const lines = fs.readFileSync(p, "utf8").split("\n").map((line) => {
    const cm = line.match(/^\["([a-z0-9]+)", "/);
    if (cm) { comp = cm[1]; return line; }
    const wm = line.match(/^\s+\["([a-z0-9]+)", /);
    if (!wm || !comp) return line;
    const id = comp + "." + wm[1];
    return line.replace(FORM_FLAGS, (m, form, fl) => {
      seen.add(id);
      const old = fl.split(/\s+/).filter(Boolean);
      const out = [];
      const star = stars ? stars.has(id) : old.includes("top");
      if (old.includes("e") || star) out.push("e"); // a starred work is always a highlight
      if (star) out.push("top");
      const t = id in tags ? tags[id].split(/\s+/).filter(Boolean) : old.filter((x) => x !== "e" && x !== "top");
      out.push(...t);
      return `, "${form}", "${out.join(" ")}", `;
    });
  });
  fs.writeFileSync(p, lines.join("\n"));
}
const missing = Object.keys(tags).filter((k) => !seen.has(k)).concat(stars ? [...stars].filter((k) => !seen.has(k)) : []);
if (missing.length) { console.error("not found: " + missing.join(", ")); process.exit(1); }
console.log(`applied tags to ${Object.keys(tags).length} works${stars ? `, ${stars.size} stars` : ""}`);
