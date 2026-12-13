export interface CachedChatEntry {
  key: string;
  normalizedQuery: string;
  text: string;
  statusCode: number;
  isForbidden?: boolean;
  forbiddenMessage?: string;
  googleSearchUrl?: string;
  createdAt: number;
  updatedAt: number;
}

export interface CachedStarScanEntry {
  key: string;
  data: any;
  isForbidden?: boolean;
  statusCode?: number;
  forbiddenMessage?: string;
  googleSearchUrl?: string;
  createdAt: number;
  updatedAt: number;
}

interface PersistedSpaceCache {
  version: number;
  chat: Record<string, CachedChatEntry>;
  starScans: Record<string, CachedStarScanEntry>;
}

const STORAGE_KEY = 'space_ai_smart_cache_v3';
const LEGACY_STORAGE_KEY = 'space_ai_smart_cache_v2';
const CACHE_VERSION = 3;
const MAX_CHAT_ENTRIES = 80;
const MAX_SCAN_ENTRIES = 25;
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// Tier 1: Zero-latency in-memory caches
const memoryChatCache = new Map<string, CachedChatEntry>();
const memoryScanCache = new Map<string, CachedStarScanEntry>();
let isHydrated = false;

/**
 * Normalizes a user prompt so variations in casing, whitespace,
 * curly/straight apostrophes, and trailing punctuation map to the same cache key.
 */
export function normalizeSpaceQuery(rawQuery: string): string {
  return rawQuery
    .normalize('NFKC')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[?!.,;:]+$/g, '')
    .trim();
}

/**
 * Fast deterministic FNV-1a fingerprint for base64 image strings so repeated
 * scans of the same photo (or sample sky) hit cache in 0ms without hashing megabytes slowly.
 */
export function hashImageSignature(imageBase64?: string | null): string {
  if (!imageBase64) return '';
  const len = imageBase64.length;
  const step = Math.max(1, Math.floor(len / 512));
  let hash = 0x811c9dc5;

  for (let i = 0; i < len; i += step) {
    hash ^= imageBase64.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }

  return `${len}:${(hash >>> 0).toString(36)}`;
}

export function buildChatCacheKey(query: string, imageBase64?: string | null): string {
  const normalized = normalizeSpaceQuery(query);
  const imgSig = hashImageSignature(imageBase64);
  return imgSig ? `img:${imgSig}::${normalized}` : `txt:${normalized}`;
}

export function buildStarScanCacheKey(imageBase64: string, note = 'night sky stars capture'): string {
  const imgSig = hashImageSignature(imageBase64);
  const normalizedNote = normalizeSpaceQuery(note);
  return `scan:${imgSig}::${normalizedNote}`;
}

function isExpired(updatedAt: number, now: number): boolean {
  return now - updatedAt > CACHE_TTL_MS;
}

function hydrateFromLocalStorage(): void {
  if (isHydrated) return;
  isHydrated = true;

  if (typeof window === 'undefined' || !window.localStorage) return;

  try {
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const parsed = JSON.parse(raw) as PersistedSpaceCache;
    if (!parsed || parsed.version !== CACHE_VERSION) {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }

    const now = Date.now();
    if (parsed.chat && typeof parsed.chat === 'object') {
      for (const [key, entry] of Object.entries(parsed.chat)) {
        if (entry && typeof entry.text === 'string' && !isExpired(entry.updatedAt, now)) {
          memoryChatCache.set(key, entry);
        }
      }
    }

    if (parsed.starScans && typeof parsed.starScans === 'object') {
      for (const [key, entry] of Object.entries(parsed.starScans)) {
        if (entry && !isExpired(entry.updatedAt, now)) {
          memoryScanCache.set(key, entry);
        }
      }
    }
  } catch {
    // Ignore malformed or inaccessible storage cleanly
  }
}

function pruneMap<T extends { updatedAt: number }>(map: Map<string, T>, maxEntries: number): void {
  if (map.size <= maxEntries) return;
  const sorted = Array.from(map.entries()).sort((a, b) => a[1].updatedAt - b[1].updatedAt);
  const removeCount = map.size - maxEntries;
  for (let i = 0; i < removeCount; i++) {
    map.delete(sorted[i][0]);
  }
}

function persistToLocalStorage(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;

  pruneMap(memoryChatCache, MAX_CHAT_ENTRIES);
  pruneMap(memoryScanCache, MAX_SCAN_ENTRIES);

  const payload: PersistedSpaceCache = {
    version: CACHE_VERSION,
    chat: Object.fromEntries(memoryChatCache.entries()),
    starScans: Object.fromEntries(memoryScanCache.entries()),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Handle storage quota pressure by evicting oldest half and retrying once
    try {
      pruneMap(memoryChatCache, Math.max(10, Math.floor(MAX_CHAT_ENTRIES / 2)));
      pruneMap(memoryScanCache, Math.max(5, Math.floor(MAX_SCAN_ENTRIES / 2)));
      const trimmedPayload: PersistedSpaceCache = {
        version: CACHE_VERSION,
        chat: Object.fromEntries(memoryChatCache.entries()),
        starScans: Object.fromEntries(memoryScanCache.entries()),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedPayload));
    } catch {
      // Fail silently; in-memory cache still works for the active session
    }
  }
}

/**
 * Checks Memory Cache first, then localStorage for a normalized chat answer.
 * Returns null if no valid entry exists.
 */
export function getCachedChatResponse(
  query: string,
  imageBase64?: string | null
): CachedChatEntry | null {
  hydrateFromLocalStorage();
  const key = buildChatCacheKey(query, imageBase64);
  if (!key || key === 'txt:') return null;

  const entry = memoryChatCache.get(key);
  if (!entry) return null;

  const now = Date.now();
  if (isExpired(entry.updatedAt, now)) {
    memoryChatCache.delete(key);
    persistToLocalStorage();
    return null;
  }

  return entry;
}

/**
 * Persists a completed chat response (200 answer or 403 out-of-scope guard)
 * to both Memory Cache and localStorage.
 */
export function setCachedChatResponse(
  query: string,
  entryData: {
    text: string;
    statusCode: number;
    isForbidden?: boolean;
    forbiddenMessage?: string;
    googleSearchUrl?: string;
  },
  imageBase64?: string | null
): void {
  hydrateFromLocalStorage();
  const normalizedQuery = normalizeSpaceQuery(query);
  const key = buildChatCacheKey(query, imageBase64);
  if (!key || key === 'txt:' || !entryData.text.trim()) return;

  const now = Date.now();
  const existing = memoryChatCache.get(key);

  memoryChatCache.set(key, {
    key,
    normalizedQuery,
    text: entryData.text,
    statusCode: entryData.statusCode,
    isForbidden: entryData.isForbidden,
    forbiddenMessage: entryData.forbiddenMessage,
    googleSearchUrl: entryData.googleSearchUrl,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  });

  persistToLocalStorage();
}

export function getCachedStarScan(
  imageBase64: string,
  note = 'night sky stars capture'
): CachedStarScanEntry | null {
  hydrateFromLocalStorage();
  if (!imageBase64) return null;

  const key = buildStarScanCacheKey(imageBase64, note);
  const entry = memoryScanCache.get(key);
  if (!entry) return null;

  if (isExpired(entry.updatedAt, Date.now())) {
    memoryScanCache.delete(key);
    persistToLocalStorage();
    return null;
  }

  return entry;
}

export function setCachedStarScan(
  imageBase64: string,
  note: string,
  entryData: {
    data: any;
    isForbidden?: boolean;
    statusCode?: number;
    forbiddenMessage?: string;
    googleSearchUrl?: string;
  }
): void {
  hydrateFromLocalStorage();
  if (!imageBase64) return;

  const key = buildStarScanCacheKey(imageBase64, note);
  const now = Date.now();
  const existing = memoryScanCache.get(key);

  memoryScanCache.set(key, {
    key,
    data: entryData.data,
    isForbidden: entryData.isForbidden,
    statusCode: entryData.statusCode,
    forbiddenMessage: entryData.forbiddenMessage,
    googleSearchUrl: entryData.googleSearchUrl,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  });

  persistToLocalStorage();
}
