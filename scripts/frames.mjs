import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import ffmpeg from "ffmpeg-static";
import sharp from "sharp";

const run = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(resolve(root, "scripts/frames.config.json"), "utf8"));
const srcRoot = resolve(root, "assets-src");
const SETS = ["desktop", "mobile"];
const VIDEO = [".mp4", ".mov", ".webm", ".m4v"];
const IMAGE = [".png", ".jpg", ".jpeg", ".webp"];
const only = process.argv.slice(2);

const findVideo = (dir, set) => {
  if (!existsSync(dir)) return null;
  const f = readdirSync(dir).find((n) => basename(n, extname(n)).toLowerCase() === set && VIDEO.includes(extname(n).toLowerCase()));
  return f ? join(dir, f) : null;
};

const countFrames = async (file) => {
  const out = await run(ffmpeg, ["-i", file], { maxBuffer: 1 << 20 }).catch((e) => e);
  const text = String(out.stderr ?? "");
  const d = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const f = text.match(/([\d.]+) fps/);
  if (!d || !f) return 0;
  return Math.round((+d[1] * 3600 + +d[2] * 60 + +d[3]) * +f[1]);
};

const listImages = (dir) => (existsSync(dir) ? readdirSync(dir).filter((n) => IMAGE.includes(extname(n).toLowerCase())).sort() : []);

const dirBytes = (dir) => (existsSync(dir) ? readdirSync(dir).reduce((s, n) => s + statSync(join(dir, n)).size, 0) : 0);

const fresh = (dir) => {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
};

async function exportSequence(seq, set, manifest) {
  const dir = join(srcRoot, seq.src);
  let file = findVideo(dir, set);
  let crop = false;
  if (!file && set === "mobile") {
    file = findVideo(dir, "desktop");
    crop = Boolean(file);
  }
  if (!file) return console.log(`  skip ${seq.id}/${set}: no video in assets-src/${seq.src}/`);

  const { width, quality } = config.sets[set];
  const count = seq.frames[set];
  const tmp = mkdtempSync(join(tmpdir(), `tower-${seq.id}-`));
  const total = await countFrames(file);
  const k = total > 1 ? (count - 1) / (total - 1) : 1;
  const pickExpr = `select=eq(n\\,0)+gt(floor(n*${k})\\,floor((n-1)*${k}))`;
  const vf = [k < 1 ? pickExpr : null, crop ? "crop=ih*9/16:ih" : null, `scale=${width}:-2:flags=lanczos`].filter(Boolean).join(",");
  try {
    await run(ffmpeg, ["-v", "error", "-i", file, "-vf", vf, "-vsync", "0", join(tmp, "%05d.png")]);
  } catch (e) {
    rmSync(tmp, { recursive: true, force: true });
    throw e;
  }

  const all = readdirSync(tmp).filter((n) => n.endsWith(".png")).sort();
  if (all.length === 0) throw new Error(`no frames decoded from ${file}`);
  const n = Math.min(count, all.length);
  const out = resolve(root, "public/frames", seq.id, set);
  fresh(out);

  let meta = null;
  for (let i = 0; i < n; i++) {
    const pick = all[Math.round((i * (all.length - 1)) / Math.max(1, n - 1))];
    const img = sharp(join(tmp, pick));
    meta ??= await img.metadata();
    await img.webp({ quality, effort: 6 }).toFile(join(out, `frame-${String(i + 1).padStart(4, "0")}.webp`));
  }
  rmSync(tmp, { recursive: true, force: true });

  const bytes = dirBytes(out);
  manifest.sequences[seq.id] ??= {};
  manifest.sequences[seq.id][set] = { count: n, width: meta.width, height: meta.height, bytes, path: `/frames/${seq.id}/${set}`, v: Date.now().toString(36) };
  if (crop) console.log(`  note ${seq.id}/mobile: cropped from desktop video (add a 9:16 mobile video for best result)`);
}

async function exportImages(group, set, manifest) {
  const base = join(srcRoot, group.src);
  let files = listImages(join(base, set));
  let from = join(base, set);
  if (files.length === 0) {
    from = existsSync(join(base, "desktop")) ? join(base, "desktop") : base;
    files = listImages(from);
  }
  if (files.length === 0) return console.log(`  skip ${group.id}/${set}: no images in assets-src/${group.src}/`);

  const out = resolve(root, "public/img", group.id, set);
  fresh(out);
  const items = [];
  for (const f of files) {
    const name = basename(f, extname(f)).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const info = await sharp(join(from, f)).resize({ width: group.width[set], withoutEnlargement: true }).webp({ quality: group.quality, effort: 6 }).toFile(join(out, `${name}.webp`));
    items.push({ name, width: info.width, height: info.height, src: `/img/${group.id}/${set}/${name}.webp?v=${Date.now().toString(36)}` });
  }
  manifest.images[group.id] ??= {};
  manifest.images[group.id][set] = { items, bytes: dirBytes(out) };
}

const mb = (b) => (b / 1024 / 1024).toFixed(2);

async function main() {
  const manifestPath = resolve(root, "lib/media.manifest.json");
  const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : { sequences: {}, images: {} };
  manifest.sequences ??= {};
  manifest.images ??= {};

  for (const seq of config.sequences) {
    if (only.length && !only.includes(seq.id)) continue;
    console.log(`sequence ${seq.id}`);
    for (const set of SETS) await exportSequence(seq, set, manifest);
  }
  for (const group of config.images) {
    if (only.length && !only.includes(group.id)) continue;
    console.log(`images ${group.id}`);
    for (const set of SETS) await exportImages(group, set, manifest);
  }

  manifest.generatedAt = new Date().toISOString();
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

  console.log("\nSize report");
  console.log("item".padEnd(18) + "desktop MB".padStart(12) + "mobile MB".padStart(12) + "frames d/m".padStart(14));
  const total = { desktop: 0, mobile: 0 };
  const line = (name, d, m, extra = "") => {
    total.desktop += d?.bytes ?? 0;
    total.mobile += m?.bytes ?? 0;
    console.log(name.padEnd(18) + mb(d?.bytes ?? 0).padStart(12) + mb(m?.bytes ?? 0).padStart(12) + extra.padStart(14));
  };
  for (const [id, s] of Object.entries(manifest.sequences)) line(id, s.desktop, s.mobile, `${s.desktop?.count ?? 0}/${s.mobile?.count ?? 0}`);
  for (const [id, s] of Object.entries(manifest.images)) line(id, s.desktop, s.mobile, `${s.desktop?.items.length ?? 0}/${s.mobile?.items.length ?? 0}`);
  let ok = true;
  for (const set of SETS) {
    const pass = total[set] <= config.budgetMB[set] * 1024 * 1024;
    ok &&= pass;
    console.log(`TOTAL ${set}: ${mb(total[set])} MB of ${config.budgetMB[set]} MB  ${pass ? "OK" : "OVER BUDGET"}`);
  }
  if (!ok) {
    console.log("Over budget: lower frame counts in scripts/frames.config.json or quality, then run again.");
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
