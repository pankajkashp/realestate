import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const md = readFileSync(resolve(root, "DESIGN.md"), "utf8");

const sections = {};
let current = null;
for (const raw of md.split("\n")) {
  const line = raw.trim();
  const heading = line.match(/^##\s+(.+)$/);
  if (heading) { current = heading[1].trim(); continue; }
  if (!current || !line.startsWith("|") || /^\|\s*-/.test(line)) continue;
  const cells = line.split("|").slice(1, -1).map((c) => c.trim());
  if (cells[0].toLowerCase() === "token") continue;
  (sections[current] ??= {})[cells[0]] = cells[1];
}

const need = ["Color tokens", "Type tokens", "Space tokens", "Motion tokens"];
for (const n of need) if (!sections[n]) throw new Error(`DESIGN.md is missing "## ${n}" table`);

const color = sections["Color tokens"];
const type = sections["Type tokens"];
const space = sections["Space tokens"];
const motion = sections["Motion tokens"];

const v = (prefix, obj) => Object.entries(obj).map(([k, val]) => `  --${prefix}-${k}: ${val};`).join("\n");
const numeric = /^\d+$/;

const css = `@theme static {
  --color-*: initial;
${v("color", color)}
${Object.entries(space).filter(([k]) => numeric.test(k)).map(([k, val]) => `  --spacing-${k}: ${val};`).join("\n")}
  --radius-base: ${space.radius};
  --radius-pill: ${space.pill};
  --container-content: ${space["max-w"]};
  --text-display: ${type.display};
  --text-display--line-height: ${type["display-lh"]};
  --text-h2: ${type.h2};
  --text-h2--line-height: ${type["h2-lh"]};
  --text-h3: ${type.h3};
  --text-body: ${type.body};
  --text-body--line-height: ${type["body-lh"]};
  --text-label: ${type.label};
  --tracking-label: ${type["label-tracking"]};
  --ease-out-soft: ${motion.ease};
}

:root {
${v("space", space)}
${v("type", type)}
  --motion-ease: ${motion.ease};
  --motion-reveal: ${motion["reveal-duration"]}s;
  --bg: var(--color-sand);
  --fg: var(--color-ink);
  --muted: var(--color-umber);
  --line: var(--color-line-day);
}
`;

const ts = `export const tokens = ${JSON.stringify({ color, type, space, motion }, null, 2)} as const;

export const motion = {
  ease: ${JSON.stringify(motion["ease-gsap"])},
  revealDuration: ${Number(motion["reveal-duration"])},
  revealStagger: ${Number(motion["reveal-stagger"])},
  revealY: ${Number(motion["reveal-y"])},
  scrub: ${Number(motion.scrub)},
  lenisLerp: ${Number(motion["lenis-lerp"])},
} as const;
`;

mkdirSync(resolve(root, "lib"), { recursive: true });
writeFileSync(resolve(root, "app/tokens.css"), css);
writeFileSync(resolve(root, "lib/tokens.ts"), ts);
console.log(`tokens: ${Object.keys(color).length} colors, ${Object.keys(type).length} type, ${Object.keys(space).length} space, ${Object.keys(motion).length} motion`);
