import { CACHE_TTL_MS } from "@/lib/constants";
import type { NewsApiSuccess } from "@/lib/types";

interface CacheEntry {
  data: NewsApiSuccess;
  expiresAt: number;
}

const store = new Map<string, CacheEntry>();

export function getCache(key: string): NewsApiSuccess | null {
  const entry = store.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return null;
  }
  return entry.data;
}

export function setCache(key: string, data: NewsApiSuccess): void {
  store.set(key, { data, expiresAt: Date.now() + CACHE_TTL_MS });
}
