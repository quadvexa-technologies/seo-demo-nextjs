import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FORBIDDEN = [
  new RegExp("F:\\\\New" + " folder", "i"),
  new RegExp("C:\\\\Users\\\\Sky" + "tron", "i"),
  new RegExp("quadvexa@" + "gmail\\.com", "i"),
  new RegExp("sh" + "pat_|re_" + "[A-Za-z0-9_]{16,}|gh" + "p_[A-Za-z0-9]{20,}"),
];

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", ".next", "node_modules"].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(ROOT);
const forbiddenHits = [];
const brokenLinks = [];
const linkRe = /!?\[[^\]]*\]\(([^)]+)\)/g;

for (const f of files) {
  const rel = path.relative(ROOT, f);
  if (/\.(md|ts|tsx|mjs|js|json|css|yml|yaml|txt)$/i.test(f)) {
    const txt = fs.readFileSync(f, "utf8");
    for (const pat of FORBIDDEN) {
      if (pat.test(txt)) forbiddenHits.push({ rel, pat: String(pat) });
    }
    if (f.endsWith(".json")) JSON.parse(txt);
    if (f.endsWith(".md")) {
      for (const m of txt.matchAll(linkRe)) {
        const tgt = (m[1] || "").trim();
        if (!tgt || tgt.startsWith("http://") || tgt.startsWith("https://") || tgt.startsWith("mailto:") || tgt.startsWith("#")) continue;
        const pOnly = tgt.split("#")[0];
        if (pOnly && !fs.existsSync(path.resolve(path.dirname(f), pOnly))) {
          brokenLinks.push({ rel, tgt });
        }
      }
    }
  }
}

if (forbiddenHits.length || brokenLinks.length) {
  console.error(JSON.stringify({ status: "FAIL", forbiddenHits, brokenLinks }, null, 2));
  process.exit(1);
}
console.log(JSON.stringify({ status: "PASS", checkedFiles: files.length, brokenLinks: 0, forbiddenHits: 0 }, null, 2));
