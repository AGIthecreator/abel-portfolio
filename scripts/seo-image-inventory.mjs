/**
 * Inventario local de imágenes en public/ (solo lectura).
 * Uso: node scripts/seo-image-inventory.mjs
 *      node scripts/seo-image-inventory.mjs --json > docs/seo/image-inventory.json
 *
 * No modifica archivos. Usa sharp (devDependency) si está disponible
 * para dimensiones; si no, lista peso y extensión.
 */
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const IMAGE_EXT = new Set([
  ".webp",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".svg",
  ".avif",
  ".ico",
]);

const asJson = process.argv.includes("--json");

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (IMAGE_EXT.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  sharp = null;
}

const referenced = new Set();
async function collectReferences(dir) {
  const skip = new Set(["node_modules", ".next", ".git"]);
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await collectReferences(full);
      continue;
    }
    if (!/\.(tsx?|jsx?|mjs|css|md)$/i.test(entry.name)) continue;
    const text = await fs.readFile(full, "utf8");
    for (const match of text.matchAll(/["'`](\/[a-zA-Z0-9_./-]+\.(?:webp|png|jpe?g|gif|svg|avif))["'`]/gi)) {
      referenced.add(match[1].replace(/\\/g, "/"));
    }
  }
}

await collectReferences(path.join(root, "src"));
await collectReferences(path.join(root, "scripts"));

const files = await walk(publicDir);
const rows = [];

for (const full of files.sort()) {
  const rel = "/" + path.relative(publicDir, full).split(path.sep).join("/");
  const stat = await fs.stat(full);
  const ext = path.extname(full).toLowerCase();
  let width;
  let height;
  let format;
  if (sharp && ext !== ".svg" && ext !== ".ico") {
    try {
      const meta = await sharp(full).metadata();
      width = meta.width;
      height = meta.height;
      format = meta.format;
    } catch {
      /* ignore unreadable */
    }
  }

  const kb = Math.round(stat.size / 1024);
  const usedInCode = referenced.has(rel);
  const heavy = kb >= 400;
  const likelySourceDuplicate =
    /\.(png|PNG|jpg)$/i.test(rel) &&
    (referenced.has(rel.replace(/\.(png|PNG|jpg)$/i, ".webp")) ||
      referenced.has(rel.replace(/\.(png|PNG)$/i, ".webp")));

  rows.push({
    path: rel,
    format: format || ext.replace(".", ""),
    bytes: stat.size,
    kb,
    width: width ?? null,
    height: height ?? null,
    usedInCode,
    heavy,
    likelySourceDuplicate,
    namingHint: /^\/[a-z0-9./-]+$/.test(rel)
      ? "ok-or-mixed"
      : "review-casing-or-spaces",
  });
}

if (asJson) {
  console.log(JSON.stringify({ generatedAt: new Date().toISOString(), count: rows.length, images: rows }, null, 2));
} else {
  console.log(`Imágenes en public/: ${rows.length}`);
  console.log(`Referenciadas en src/scripts: ${rows.filter((r) => r.usedInCode).length}`);
  console.log(`Pesadas (≥400 KB): ${rows.filter((r) => r.heavy).length}`);
  console.log("");
  console.log("path\tkB\tdims\tused\theavy\tsourceDup");
  for (const r of rows) {
    const dims = r.width && r.height ? `${r.width}x${r.height}` : "-";
    console.log(
      `${r.path}\t${r.kb}\t${dims}\t${r.usedInCode ? "yes" : "no"}\t${r.heavy ? "yes" : "no"}\t${r.likelySourceDuplicate ? "yes" : "no"}`,
    );
  }
}
