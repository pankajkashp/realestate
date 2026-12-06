import { tokens } from "./tokens";

const c = tokens.color;

export const themes = {
  day: { "--bg": c.sand, "--fg": c.ink, "--muted": c.umber, "--line": c["line-day"] },
  dusk: { "--bg": c.dusk, "--fg": c.sand, "--muted": c.stone, "--line": c.line },
  night: { "--bg": c.ink, "--fg": c.sand, "--muted": c.stone, "--line": c.line },
} as const;

export type ThemeName = keyof typeof themes;
