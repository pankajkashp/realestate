export type Block = { label: string; area: string; kind?: "media" | "text" | "ui" | "accent" };

export const desktopWires: Record<string, Block[]> = {
  sky: [
    { label: "A1 canvas · full bleed", area: "1 / 1 / 7 / 13", kind: "media" },
    { label: "Brand", area: "1 / 1 / 2 / 3", kind: "text" },
    { label: "Book Visit", area: "1 / 11 / 2 / 13", kind: "accent" },
    { label: "Headline · 2 lines", area: "4 / 1 / 6 / 9", kind: "text" },
  ],
  tower: [
    { label: "A2 canvas + A5 layers", area: "1 / 1 / 7 / 9", kind: "media" },
    { label: "Floor labels", area: "2 / 9 / 6 / 13", kind: "text" },
  ],
  inside: [
    { label: "A3+A4 canvas · full bleed", area: "1 / 1 / 7 / 13", kind: "media" },
    { label: "Room tag", area: "6 / 1 / 7 / 4", kind: "ui" },
  ],
  daynight: [
    { label: "A6 stills blend", area: "1 / 1 / 6 / 13", kind: "media" },
    { label: "07:00 · 18:30 · 22:00 + slider", area: "6 / 1 / 7 / 13", kind: "ui" },
  ],
  area: [
    { label: "SVG map · routes", area: "1 / 1 / 7 / 8", kind: "media" },
    { label: "Places + [DISTANCE]", area: "2 / 8 / 6 / 13", kind: "text" },
  ],
  units: [
    { label: "Tabs", area: "1 / 1 / 2 / 9", kind: "ui" },
    { label: "Unit cards × 3", area: "2 / 1 / 5 / 9", kind: "media" },
    { label: "EMI", area: "5 / 1 / 7 / 9", kind: "ui" },
    { label: "Concierge 380 · dusk panel", area: "1 / 9 / 7 / 13", kind: "ui" },
  ],
  visit: [
    { label: "Statement", area: "2 / 1 / 5 / 6", kind: "text" },
    { label: "Name · Phone · Slot", area: "2 / 7 / 5 / 13", kind: "ui" },
    { label: "Book", area: "5 / 7 / 6 / 10", kind: "accent" },
  ],
};

export const mobileWires: Record<string, Block[]> = {
  sky: [
    { label: "A1 canvas 9:16", area: "1 / 1 / 13 / 5", kind: "media" },
    { label: "Headline", area: "2 / 1 / 4 / 5", kind: "text" },
    { label: "Scroll cue", area: "11 / 2 / 12 / 4", kind: "ui" },
  ],
  tower: [
    { label: "Tower canvas", area: "1 / 1 / 9 / 5", kind: "media" },
    { label: "Floor chips →", area: "9 / 1 / 10 / 5", kind: "ui" },
    { label: "Bar", area: "12 / 1 / 13 / 5", kind: "accent" },
  ],
  inside: [
    { label: "Canvas 9:16", area: "1 / 1 / 12 / 5", kind: "media" },
    { label: "Room tag", area: "1 / 1 / 2 / 3", kind: "ui" },
    { label: "Bar", area: "12 / 1 / 13 / 5", kind: "accent" },
  ],
  daynight: [
    { label: "Time label", area: "1 / 1 / 3 / 5", kind: "text" },
    { label: "Image 4:5", area: "3 / 1 / 9 / 5", kind: "media" },
    { label: "Slider", area: "9 / 1 / 10 / 5", kind: "ui" },
    { label: "Bar", area: "12 / 1 / 13 / 5", kind: "accent" },
  ],
  area: [
    { label: "Places list", area: "1 / 1 / 6 / 5", kind: "text" },
    { label: "Map 1:1", area: "6 / 1 / 11 / 5", kind: "media" },
    { label: "Bar", area: "12 / 1 / 13 / 5", kind: "accent" },
  ],
  units: [
    { label: "Tabs →", area: "1 / 1 / 2 / 5", kind: "ui" },
    { label: "Card", area: "2 / 1 / 6 / 5", kind: "media" },
    { label: "Card", area: "6 / 1 / 10 / 5", kind: "media" },
    { label: "Concierge", area: "11 / 3 / 12 / 5", kind: "ui" },
    { label: "Bar", area: "12 / 1 / 13 / 5", kind: "accent" },
  ],
  visit: [
    { label: "Statement", area: "1 / 1 / 4 / 5", kind: "text" },
    { label: "Name", area: "5 / 1 / 6 / 5", kind: "ui" },
    { label: "Phone", area: "6 / 1 / 7 / 5", kind: "ui" },
    { label: "Slot", area: "7 / 1 / 8 / 5", kind: "ui" },
    { label: "Book", area: "9 / 1 / 10 / 5", kind: "accent" },
  ],
};
