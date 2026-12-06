export const sky = {
  eyebrow: "Residences in Noida · Demo project",
  lines: ["Your next address,", "one scroll away."],
  sub: "[ONE LINE ABOUT THE PROJECT]",
};

export const tower = {
  eyebrow: "The tower",
  title: "[NUMBER] floors. [NUMBER] homes.",
  titleEm: "Pick the light you wake up to.",
  layers: [
    { image: "2-top", name: "Upper floors", detail: "[UNIT TYPES] · [FLOOR RANGE]" },
    { image: "3-middle", name: "Middle floors", detail: "[UNIT TYPES] · [FLOOR RANGE]" },
    { image: "4-bottom", name: "Lower floors + podium", detail: "[AMENITIES] · [FLOOR RANGE]" },
  ],
};

export const inside = {
  eyebrow: "Inside",
  rooms: [
    { name: "Balcony", from: 0 },
    { name: "Living room", from: 0.26 },
    { name: "Kitchen", from: 0.57 },
    { name: "Bedroom", from: 0.8 },
  ],
  statement: "Walk in before you visit. Every room, in the light it really gets, before you spend a Sunday driving across the city.",
};

export const daynight = {
  eyebrow: "Day / Night",
  title: "Same home.",
  titleEm: "Every hour of the day.",
  stops: [
    { image: "day", minutes: 7 * 60, note: "Morning light across the living room" },
    { image: "dusk", minutes: 18 * 60 + 30, note: "Golden hour on the balcony" },
    { image: "night", minutes: 22 * 60, note: "City lights, warm lamps inside" },
  ],
};

export type Place = { id: string; kind: string; distance: string; x: number; y: number; route: string };

export const area = {
  eyebrow: "Neighbourhood",
  title: "[NUMBER] minutes to",
  titleEm: "everything that matters.",
  note: "Illustrative map, not to scale. Distances confirmed per project.",
  home: { x: 300, y: 300 },
  roads: [
    "M0 300 H600",
    "M300 0 V600",
    "M0 120 H600",
    "M0 470 H600",
    "M140 0 V600",
    "M460 0 V600",
    "M0 560 L600 40",
  ],
  lanes: [
    "M0 210 H600", "M0 390 H600", "M60 0 V600", "M220 0 V600", "M380 0 V600", "M540 0 V600",
  ],
  parks: [
    { x: 160, y: 320, w: 50, h: 60 },
    { x: 400, y: 410, w: 50, h: 50 },
  ],
  places: [
    { id: "metro", kind: "Metro station", distance: "[DISTANCE]", x: 460, y: 120, route: "M300 300 H380 V210 H460 V120" },
    { id: "school", kind: "School", distance: "[DISTANCE]", x: 140, y: 210, route: "M300 300 V210 H140" },
    { id: "hospital", kind: "Hospital", distance: "[DISTANCE]", x: 220, y: 470, route: "M300 300 V390 H220 V470" },
    { id: "mall", kind: "Mall", distance: "[DISTANCE]", x: 540, y: 390, route: "M300 300 H460 V390 H540" },
    { id: "expressway", kind: "Expressway", distance: "[DISTANCE]", x: 60, y: 508, route: "M300 300 H140 V439 L60 508" },
  ] satisfies Place[],
};
