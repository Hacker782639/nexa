import type { GalleryArtwork } from "@/types/nexa";

const STORAGE_KEY = "nexa-kwabafest-gallery-v1";
const CHANGE_EVENT = "nexa-gallery-change";
const EMPTY_GALLERY: GalleryArtwork[] = [];

let cachedRaw: string | null = null;
let cachedParsed: GalleryArtwork[] = EMPTY_GALLERY;

export function subscribeGallery(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function getGallerySnapshot(): GalleryArtwork[] {
  if (typeof window === "undefined") return EMPTY_GALLERY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedParsed = EMPTY_GALLERY;
      return EMPTY_GALLERY;
    }
    if (raw === cachedRaw) return cachedParsed;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      cachedRaw = raw;
      cachedParsed = parsed as GalleryArtwork[];
      return cachedParsed;
    }
  } catch {
    // Ignore corrupt localStorage entries gracefully
  }
  return EMPTY_GALLERY;
}

export function getGalleryServerSnapshot(): GalleryArtwork[] {
  return EMPTY_GALLERY;
}

export function saveGalleryArtwork(item: GalleryArtwork): void {
  if (typeof window === "undefined") return;
  const current = getGallerySnapshot();
  const next = [item, ...current].slice(0, 24);
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedParsed = next;
  } catch {
    // Fallback if storage quota is tight: keep newest 6
    try {
      const trimmed = [item, ...current].slice(0, 6);
      const serialized = JSON.stringify(trimmed);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedParsed = trimmed;
    } catch {
      // Ignore quota errors silently
    }
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
