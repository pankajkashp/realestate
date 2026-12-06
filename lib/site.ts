export const site = {
  brand: "AMBREL",
  codename: "TOWER",
  city: "Noida",
  tagline: "Your next address, one scroll away.",
  description: "A cinematic walk from the sky into your next home, with a Concierge that finds the right flat for you. Demo project.",
  demo: true,
  phone: process.env.NEXT_PUBLIC_PHONE ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
} as const;
