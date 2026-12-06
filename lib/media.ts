import manifest from "./media.manifest.json";

export type MediaSet = "desktop" | "mobile";

export type SequenceSet = { count: number; width: number; height: number; bytes: number; path: string; v?: string };

export type Sequence = Partial<Record<MediaSet, SequenceSet>>;

export type SequenceId = "sky" | "tower" | "inside";

const sequences = manifest.sequences as Record<string, Sequence>;

export const getSequence = (id: SequenceId): Sequence => sequences[id] ?? {};

export const frameUrl = (s: SequenceSet, index: number) => `${s.path}/frame-${String(index + 1).padStart(4, "0")}.webp${s.v ? `?v=${s.v}` : ""}`;

export const MOBILE_QUERY = "(max-width: 767px)";

export type ImageItem = { name: string; width: number; height: number; src: string };

type ImageGroup = Partial<Record<MediaSet, { items: ImageItem[]; bytes: number }>>;

const images = manifest.images as Record<string, ImageGroup>;

export const getImage = (group: string, name: string, set: MediaSet) =>
  images[group]?.[set]?.items.find((i) => i.name === name) ?? images[group]?.desktop?.items.find((i) => i.name === name);
