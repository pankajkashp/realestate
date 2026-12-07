export const sky = {
  eyebrow: "Residences in Noida · Demo project",
  lines: ["Your next address,", "one scroll away."],
  sub: "2 and 3 BHK homes in Sector 150, Noida. One minute from the Expressway.",
};

export const tower = {
  eyebrow: "The tower",
  title: "20 floors. 80 homes.",
  titleEm: "Pick the light you wake up to.",
};

export const floors = {
  eyebrow: "The building",
  title: "Three parts.",
  titleEm: "One address.",
  layers: [
    { image: "2-top", name: "Upper floors", body: "The top of the tower, next to the rooftop garden. Widest views over the city.", facts: ["2 & 3 BHK", "Floors 15–20", "Rooftop garden"] },
    { image: "3-middle", name: "Middle floors", body: "Deep balconies on every floor, with plants and glass railings.", facts: ["2 & 3 BHK", "Floors 7–14", "Green belt views"] },
    { image: "4-bottom", name: "Lower floors + podium", body: "Double-height glass lobby, landscaped podium and a gated stone entrance.", facts: ["Clubhouse, pool, gym", "Floors 1–6", "Gated entrance"] },
  ],
  cta: "See homes",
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

export type Place = { id: string; kind: string; short: string; icon: "train" | "school" | "cross" | "bag" | "road"; distance: string; time: string; note: string; angle: number; ring: 1 | 2 | 3 };

export const area = {
  eyebrow: "Neighbourhood",
  title: "15 minutes to",
  titleEm: "everything that matters.",
  note: "Sector 150, Noida. Approximate off-peak drive times, not to scale.",
  rings: ["5 min", "10 min", "15 min"],
  places: [
    { id: "expressway", kind: "Noida–Greater Noida Expressway", short: "Expressway", icon: "road", distance: "1 km", time: "3 min", note: "Delhi on one side, Greater Noida on the other.", angle: 250, ring: 1 },
    { id: "school", kind: "Schools", short: "Schools", icon: "school", distance: "2 km", time: "5 min", note: "Short school run in the morning.", angle: 160, ring: 1 },
    { id: "metro", kind: "Sector 148 metro (Aqua Line)", short: "Metro", icon: "train", distance: "3.5 km", time: "8 min", note: "Daily office commute without the traffic.", angle: -55, ring: 2 },
    { id: "hospital", kind: "Multi-speciality hospitals", short: "Hospitals", icon: "cross", distance: "7 km", time: "15 min", note: "Care close by when it matters most.", angle: 110, ring: 3 },
    { id: "mall", kind: "Malls and dining", short: "Malls", icon: "bag", distance: "8 km", time: "15 min", note: "Groceries, movies and dinner nearby.", angle: 15, ring: 3 },
  ] satisfies Place[],
};
