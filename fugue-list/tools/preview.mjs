// Local preview of the built pages, outside claude.ai.
// Wraps <slug>.html and <slug>-friends.html in the same document skeleton the Artifact tool adds, injects a stub
// claude.ai runtime (a "db" kept in this browser's localStorage, no Spotify), and serves them (copies land in preview/).
// Run `node build.mjs` first; after a rebuild, just reload the page.
// Usage: node tools/preview.mjs [port]   (default 8765) -> main page http://localhost:<port>/
//        and the friend copy at http://localhost:<port+1>/ (a separate origin, as on claude.ai)
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const G = JSON.parse(fs.readFileSync(path.join(root, "genre.json"), "utf8"));
const port = Number(process.argv[2]) || 8765;
const outDir = path.join(root, "preview");
fs.mkdirSync(outDir, { recursive: true });

const SKELETON_HEAD = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n';
const STUB = `<script>
/* Preview only: a stand-in for the claude.ai runtime. "db" collections live in localStorage ("preview-db:<name>"). */
(function () {
  var KEY = "preview-db:", listeners = {};
  function readAll(n) { try { return JSON.parse(localStorage.getItem(KEY + n)) || {}; } catch (e) { return {}; } }
  function writeAll(n, d) { try { localStorage.setItem(KEY + n, JSON.stringify(d)); } catch (e) {} }
  function emit(n) {
    var d = readAll(n), snap = { docs: Object.keys(d).map(function (id) { return { id: id, data: function () { return JSON.parse(JSON.stringify(d[id])); } }; }) };
    (listeners[n] || []).forEach(function (f) { try { f(snap); } catch (e) {} });
  }
  function change(n, fn) { var d = readAll(n); fn(d); writeAll(n, d); setTimeout(function () { emit(n); }, 0); return Promise.resolve(); }
  var db = { collection: function (n) { return {
    doc: function (id) { return {
      set: function (v) { return change(n, function (d) { d[id] = JSON.parse(JSON.stringify(v)); }); },
      update: function (v) { return change(n, function (d) { d[id] = Object.assign({}, d[id] || {}, JSON.parse(JSON.stringify(v))); }); },
      "delete": function () { return change(n, function (d) { delete d[id]; }); }
    }; },
    onSnapshot: function (cb) { (listeners[n] = listeners[n] || []).push(cb); setTimeout(function () { emit(n); }, 0); return function () {}; }
  }; } };
  window.claude = { use: function (name) { return Promise.resolve(name === "db" ? db : null); } };
})();
</script>
`;
// Re-wrapped from the built files on every request, so `node build.mjs` + reload is enough (no restart).
const PAGES = { "index.html": [`${G.slug}.html`, true], "friends.html": [`${G.slug}-friends.html`, false] };
function wrap(dst) {
  const [src, stub] = PAGES[dst];
  const p = path.join(root, src);
  if (!fs.existsSync(p)) return null;
  const html = SKELETON_HEAD + (stub ? STUB : "") + fs.readFileSync(p, "utf8") + "\n</body></html>";
  fs.writeFileSync(path.join(outDir, dst), html);
  return html;
}
for (const dst of Object.keys(PAGES)) if (!wrap(dst)) { console.error(`missing ${PAGES[dst][0]}: run node build.mjs first`); process.exit(1); }
// The friend copy gets its own port (port + 1), so it has its own origin and localStorage, as a separate artifact
// does on claude.ai. On one shared origin it would read the main page's local cache and show its marks.
function serve(page) {
  return (req, res) => {
    const u = new URL(req.url, "http://x").pathname;
    if (u !== "/" && u !== "/index.html" && u !== "/" + page) { res.writeHead(404); res.end("not found"); return; }
    const html = wrap(page);
    res.writeHead(html ? 200 : 404, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
    res.end(html || "not built: run node build.mjs");
  };
}
http.createServer(serve("index.html")).listen(port, () => console.log(`preview: main page http://localhost:${port}/ (stub db in this browser)`));
http.createServer(serve("friends.html")).listen(port + 1, () => console.log(`preview: friend copy http://localhost:${port + 1}/ (its own origin, like a separate artifact)`));
