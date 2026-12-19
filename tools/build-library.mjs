// Scans public/library/<category>/ and writes src/content/library.json.
// Runs automatically before `dev` and `build`. Just drop files in and push to GitHub.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const LIB = path.join(ROOT, "public", "library");
const CATS = ["books", "docs", "comics", "videos", "stories"];
const IMG = /\.(jpe?g|png|webp|gif|avif)$/i;
const VIDEO = /\.(mp4|webm|mov|m4v|ogv)$/i;
const AUDIO = /\.(mp3|m4a|wav|ogg)$/i;
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const pretty = (n) => n.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase());
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return null; } };

function frontmatter(file) {
  const raw = fs.readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  if (m) for (const line of m[1].split("\n")) { const i = line.indexOf(":"); if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  const body = raw.replace(/^---\n[\s\S]*?\n---\n/, "");
  if (!meta.title) { const h = body.match(/^#\s+(.+)$/m); if (h) meta.title = h[1].trim(); }
  if (!meta.description) { const p = body.split(/\n\n/).find((b) => b.trim() && !b.startsWith("#")); if (p) meta.description = p.replace(/[*_>#`]/g, "").trim().slice(0, 180); }
  return meta;
}

const items = [];
for (const cat of CATS) {
  const dir = path.join(LIB, cat);
  if (!fs.existsSync(dir)) continue;
  const rel = (...p) => ["library", cat, ...p].join("/").replace(/\\/g, "/");
  const cp = (c) => (c.startsWith("img/") || c.startsWith("http") ? c : rel(c));
  const side = (file) => readJson(path.join(dir, file.replace(/\.[^.]+$/, "") + ".json")) ?? {};
  const tagsOf = (t) => (Array.isArray(t) ? t : typeof t === "string" ? t.split(",").map((s) => s.trim()).filter(Boolean) : []);
  const common = (name, full, extra) => ({ category: cat, id: `${cat}-${slug(name)}`, addedAt: fs.statSync(full).mtimeMs, ...extra });

  for (const name of fs.readdirSync(dir).sort(natural)) {
    const full = path.join(dir, name);
    if (name.startsWith(".") || name === "README.md") continue;
    const stat = fs.statSync(full);

    // Link lists: [{ "title", "url", "description" }] -> YouTube / Vimeo / any web link
    if (name === "links.json") {
      for (const l of readJson(full) ?? []) {
        const yt = l.url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
        const vm = l.url.match(/vimeo\.com\/(\d+)/);
        const embed = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : vm ? `https://player.vimeo.com/video/${vm[1]}` : null;
        items.push(common(l.title, full, { id: `${cat}-${slug(l.title)}`, title: l.title, description: l.description ?? "", author: l.author ?? "", tags: tagsOf(l.tags), kind: embed ? "embed" : "link", src: embed ?? l.url, href: l.url, cover: l.cover ? cp(l.cover) : yt ? `https://img.youtube.com/vi/${yt[1]}/hqdefault.jpg` : null }));
      }
      continue;
    }
    if (name.endsWith(".json")) continue; // sidecar metadata

    // A folder of images = one comic / photo story (pages in natural order)
    if (stat.isDirectory()) {
      const pages = fs.readdirSync(full).filter((f) => IMG.test(f)).sort(natural);
      if (!pages.length) continue;
      const meta = readJson(path.join(full, "meta.json")) ?? readJson(path.join(dir, name + ".json")) ?? {};
      items.push(common(name, full, { title: meta.title ?? pretty(name), description: meta.description ?? `${pages.length} pages`, author: meta.author ?? "", tags: tagsOf(meta.tags), kind: "images", src: rel(name, pages[0]), cover: rel(name, meta.cover ?? pages[0]), pages: pages.map((p) => rel(name, p)) }));
      continue;
    }

    const ext = path.extname(name).toLowerCase();
    const meta = { ...(ext === ".md" ? frontmatter(full) : {}), ...side(name) };
    const base = { title: meta.title ?? pretty(name), description: meta.description ?? "", author: meta.author ?? "", tags: tagsOf(meta.tags), src: rel(name), cover: meta.cover ? cp(meta.cover) : null, size: stat.size };
    const kind = ext === ".pdf" ? "pdf" : ext === ".md" || ext === ".txt" ? "markdown" : VIDEO.test(name) ? "video" : AUDIO.test(name) ? "audio" : IMG.test(name) ? "images" : "file";
    if (IMG.test(name) && fs.existsSync(path.join(dir, name.replace(/\.[^.]+$/, "")))) continue;
    items.push(common(name, full, { ...base, kind, ...(kind === "images" ? { pages: [rel(name)], cover: rel(name) } : {}) }));
  }
}
// Drop images that are used as covers by another item
const covers = new Set(items.map((i) => i.cover).filter(Boolean));
const out = items.filter((i) => !(i.kind === "images" && i.pages?.length === 1 && covers.has(i.src) && i.src !== i.cover));
out.sort((a, b) => b.addedAt - a.addedAt);
fs.mkdirSync(path.join(ROOT, "src", "content"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "src", "content", "library.json"), JSON.stringify({ generatedAt: new Date().toISOString(), items: out }, null, 1));
console.log(`library: ${out.length} item(s)`);
