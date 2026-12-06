export type Unit = {
  id: string;
  tower: string;
  floor: number | string;
  bhk: number | string;
  area_sqft: number | string;
  facing: string;
  price_inr: number | string;
  possession: string;
  status: "available" | "booked" | "on-hold" | string;
  hero_image?: string;
  demo: boolean;
};

export type ChatMessage = { role: "user" | "assistant"; text: string };
