import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ffmpeg from "ffmpeg-static";
import sharp from "sharp";
import { readFileSync } from "node:fs";

const run = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "assets-src");
const css = readFileSync(resolve(root, "app/tokens.css"), "utf8");
const c = (name) => css.match(new RegExp(`--color-${name}: ([^;]+);`))[1];

const force = process.argv.includes("--force");
const skip = (file) => existsSync(file) && !force;

const hex = (name) => "0x" + c(name).replace("#", "");

const video = async (dir, name, w, h, secs, a, b) => {
  mkdirSync(join(src, dir), { recursive: true });
  if (skip(join(src, dir, `${name}.mp4`))) return;
  const g = `gradients=s=${w}x${h}:r=30:d=${secs}:c0=${hex(a)}:c1=${hex(b)}:n=2:speed=0.004:type=linear`;
  await run(ffmpeg, ["-v", "error", "-y", "-f", "lavfi", "-i", g, "-pix_fmt", "yuv420p", join(src, dir, `${name}.mp4`)]);
};

const still = async (dir, name, w, h, a, b) => {
  mkdirSync(join(src, dir), { recursive: true });
  if (skip(join(src, dir, `${name}.png`))) return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(join(src, dir, `${name}.png`));
};

for (const [d, a, b] of [["a1-sky", "sand", "stone"], ["a2-tower", "stone", "dusk"], ["a34-inside", "dusk", "umber"]]) {
  await video(d, "desktop", 1920, 1080, 8, a, b);
  await video(d, "mobile", 1080, 1920, 8, a, b);
}
for (const [n, a, b] of [["1-full", c("sand"), c("stone")], ["2-top", c("stone"), c("umber")], ["3-middle", c("umber"), c("dusk")], ["4-bottom", c("dusk"), c("ink")], ["5-slab", c("amber"), c("dusk")]]) await still("a5-layers", n, 2400, 1600, a, b);
for (const [n, a, b] of [["day", c("sand"), c("amber")], ["dusk", c("amber"), c("dusk")], ["night", c("dusk"), c("ink")]]) await still("a6-daynight", n, 2400, 1350, a, b);
console.log(force ? "test media rewritten" : "test media written where missing (use --force to overwrite)");
