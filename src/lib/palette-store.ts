"use client";

export type PaletteItem = {
  slug: string;
  qty: number;
  specHeight?: string;
  note?: string;
};

const STORAGE_KEY = "vn_landscape_palette_v1";
const EVENT_NAME = "vn-palette-changed";

export function readPalette(): PaletteItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x) => x && typeof x.slug === "string");
  } catch {
    return [];
  }
}

export function writePalette(items: PaletteItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore storage quota errors
  }
}

export function togglePaletteItem(slug: string): boolean {
  const list = readPalette();
  const exists = list.some((x) => x.slug === slug);
  const next = exists ? list.filter((x) => x.slug !== slug) : [...list, { slug, qty: 1 }];
  writePalette(next);
  return !exists;
}

export function addPaletteSlugs(slugs: string[]) {
  const list = readPalette();
  const seen = new Set(list.map((x) => x.slug));
  const additions: PaletteItem[] = [];
  for (const slug of slugs) {
    if (!seen.has(slug)) {
      seen.add(slug);
      additions.push({ slug, qty: 1 });
    }
  }
  if (additions.length) {
    writePalette([...list, ...additions]);
  }
}

export function subscribePalette(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
  };
}
