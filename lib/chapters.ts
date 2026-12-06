export type Chapter = {
  n: number;
  id: string;
  name: string;
  job: string;
  motion: string;
  asset: string;
  theme: string;
  desktop: string;
  mobile: string;
};

export const chapters: Chapter[] = [
  {
    n: 1,
    id: "sky",
    name: "Sky",
    job: "Hook and promise",
    motion: "Clouds part, camera descends, headline lines reveal",
    asset: "A1 frames",
    theme: "sand",
    desktop: "Full-bleed canvas. Headline in lower third, left aligned on 8 cols. Brand top-left, Book Visit top-right.",
    mobile: "9:16 frames. Headline in top third, 2 lines max. Scroll cue bottom centre, sticky bar hidden until chapter 2.",
  },
  {
    n: 2,
    id: "tower",
    name: "Tower",
    job: "Show the building and floors",
    motion: "Camera pushes to tower, floors split into layers, floor labels appear one by one",
    asset: "A2 frames + A5 layers",
    theme: "sand to dusk",
    desktop: "Tower canvas on 8 cols, floor labels as mono list on right 4 cols, linked by thin rules.",
    mobile: "Tower full width. Floor labels become a horizontal chip row under the canvas.",
  },
  {
    n: 3,
    id: "inside",
    name: "Inside",
    job: "Arrive and walk the home",
    motion: "Balcony glass opens, one continuous walk-through scrub, room tags switch with the room",
    asset: "A3+A4 frames (one video)",
    theme: "dusk to ink",
    desktop: "Full-bleed canvas. Room tag bottom-left, one statement with word fill after the pin.",
    mobile: "Full-bleed 9:16. Room tag top-left under progress line. Statement comes after the pin, not over the video.",
  },
  {
    n: 4,
    id: "daynight",
    name: "Day / Night",
    job: "Emotional proof",
    motion: "Scroll drives time 07:00, 18:30, 22:00. Stills cross-blend, light patch slides across the floor",
    asset: "A6 stills x3",
    theme: "follows time",
    desktop: "Image 12 cols, 16:9. Time labels and slider in one row under the image.",
    mobile: "Image 4:5. Large time label above, full-width slider with 44px thumb below.",
  },
  {
    n: 5,
    id: "area",
    name: "Neighbourhood",
    job: "Convenience proof",
    motion: "Routes draw on scroll, pins appear with [DISTANCE] labels",
    asset: "Drawn SVG map",
    theme: "ink to dusk",
    desktop: "Map on 7 cols, list of places on 5 cols. Hovering a place lights its route.",
    mobile: "Place list first, map below as 1:1. Tapping a place draws its route.",
  },
  {
    n: 6,
    id: "units",
    name: "Concierge + Units",
    job: "Convert",
    motion: "Chat filters unit tabs, matching floor glows, camera flies to unit, unit card opens",
    asset: "units.json",
    theme: "dusk",
    desktop: "Unit-type tabs + 3 unit cards on 8 cols. Concierge panel docked right (380 wide). EMI tool under cards.",
    mobile: "Tabs scroll sideways, cards stack. Concierge opens as full-height sheet from the bubble above the bar.",
  },
  {
    n: 7,
    id: "visit",
    name: "Visit",
    job: "Book a site visit",
    motion: "Form fields reveal in sequence, confirmation line replaces the form",
    asset: "none",
    theme: "dusk to ink",
    desktop: "Statement on 5 cols, form on 7 cols. Three fields: name, phone, slot.",
    mobile: "One field per screen-height block, large inputs, submit inside thumb reach.",
  },
];
