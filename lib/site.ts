export const site = {
  brand: "MVP",
  fullName: "Most Valuable Property",
  codename: "TOWER",
  city: "Noida",
  locality: "Sector 150, Noida",
  builder: "MVP Developers",
  tagline: "Your next address, one scroll away.",
  description: "MVP, the Most Valuable Property in Noida. A cinematic walk from the sky into your next home, with an AI assistant that finds the right flat for you. Demo project.",
  demo: true,
  phone: process.env.NEXT_PUBLIC_PHONE ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
} as const;
