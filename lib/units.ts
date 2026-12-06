import data from "@/data/units.json";
import type { Unit } from "./types";

export const units = data.units as Unit[];
export const totalFloors = data.floors;

export type UnitFilters = {
  bhk?: number;
  max_price_inr?: number;
  min_price_inr?: number;
  min_area_sqft?: number;
  facing?: string;
  possession?: "ready" | "under-construction" | "any";
  min_floor?: number;
};

export const formatInr = (v: number | string) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return String(v);
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  return `₹${(n / 100000).toFixed(1).replace(/\.0$/, "")} L`;
};

export function searchUnits(f: UnitFilters, limit = 3) {
  const list = units.filter((u) => {
    if (u.status !== "available") return false;
    if (f.bhk && Number(u.bhk) !== f.bhk) return false;
    if (f.max_price_inr && Number(u.price_inr) > f.max_price_inr) return false;
    if (f.min_price_inr && Number(u.price_inr) < f.min_price_inr) return false;
    if (f.min_area_sqft && Number(u.area_sqft) < f.min_area_sqft) return false;
    if (f.min_floor && Number(u.floor) < f.min_floor) return false;
    if (f.facing && !u.facing.toLowerCase().includes(f.facing.toLowerCase())) return false;
    if (f.possession === "ready" && u.possession !== "Ready to move") return false;
    if (f.possession === "under-construction" && u.possession === "Ready to move") return false;
    return true;
  });
  return { total: list.length, units: list.slice(0, limit) };
}

export const getUnit = (id: string) => units.find((u) => u.id.toLowerCase() === id.toLowerCase());
