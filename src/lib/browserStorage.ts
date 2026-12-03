import { initialInvitationData } from '../data/defaultData';
import { InvitationData } from '../types/invitation';

export const CACHE_NAME = 'invitation-studio-cache-v1';
export const CACHE_KEY_PATH = '/__invitation_studio_draft_v1';
export const IDB_NAME = 'invitation_studio_db';
export const IDB_STORE = 'drafts';
export const IDB_KEY = 'current_draft';
export const LS_KEY = 'invitation_studio_draft_v3';
export const LEGACY_LS_KEY = 'wedding_invitation_builder_data_v2';
export const SCHEMA_VERSION = 3;

export interface CachedInvitationEnvelope {
  version: number;
  updatedAt: number;
  activeTab?: string;
  data: InvitationData;
  _strippedLargePhotos?: boolean;
}

export type StorageBackend = 'cache-api' | 'indexeddb' | 'localstorage';

export interface SaveResult {
  ok: boolean;
  backends: StorageBackend[];
  error?: string;
}

export interface LoadResult {
  envelope: CachedInvitationEnvelope | null;
  source: StorageBackend | 'legacy-localstorage' | 'none';
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

/**
 * Safely deep-merges any saved or partial draft with initialInvitationData
 * so older drafts never break or get rejected when new fields are introduced.
 */
export function mergeInvitationData(raw: unknown): InvitationData {
  if (!isPlainObject(raw)) {
    return initialInvitationData;
  }

  const r = raw as Partial<InvitationData>;
  const base = initialInvitationData;

  return {
    couple: {
      ...base.couple,
      ...(isPlainObject(r.couple) ? r.couple : {}),
    },
    symbol: {
      ...base.symbol,
      ...(isPlainObject(r.symbol) ? r.symbol : {}),
    },
    theme: {
      ...base.theme,
      ...(isPlainObject(r.theme) ? r.theme : {}),
    },
    backgroundStyle: r.backgroundStyle ?? base.backgroundStyle,
    revealEffect: r.revealEffect ?? base.revealEffect,
    coverStyle: r.coverStyle ?? base.coverStyle,
    events: Array.isArray(r.events) ? r.events : base.events,
    story: {
      ...base.story,
      ...(isPlainObject(r.story) ? r.story : {}),
      photos:
        isPlainObject(r.story) && Array.isArray(r.story.photos)
          ? r.story.photos
          : base.story.photos,
    },
    heroPhoto: {
      ...base.heroPhoto,
      ...(isPlainObject(r.heroPhoto) ? r.heroPhoto : {}),
    },
    music: {
      ...base.music,
      ...(isPlainObject(r.music) ? r.music : {}),
    },
    location: {
      ...base.location,
      ...(isPlainObject(r.location) ? r.location : {}),
    },
    rsvp: {
      ...base.rsvp,
      ...(isPlainObject(r.rsvp) ? r.rsvp : {}),
    },
  };
}

/**
 * Normalizes either a v3 envelope or a raw v2 InvitationData object into a valid envelope.
 */
export function normalizeEnvelope(raw: unknown): CachedInvitationEnvelope | null {
  if (!isPlainObject(raw)) return null;

  // V3 envelope format
  if ('data' in raw && isPlainObject(raw.data)) {
    const candidate = raw.data;
    if (!('couple' in candidate || 'events' in candidate || 'theme' in candidate || 'location' in candidate)) {
      return null;
    }
    return {
      version: typeof raw.version === 'number' ? raw.version : SCHEMA_VERSION,
      updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : 0,
      activeTab: typeof raw.activeTab === 'string' ? raw.activeTab : undefined,
      data: mergeInvitationData(candidate),
      _strippedLargePhotos: Boolean(raw._strippedLargePhotos),
    };
  }

  // Legacy v2 plain InvitationData format
  if ('couple' in raw && 'events' in raw) {
    return {
      version: 2,
      updatedAt: 1, // Legacy data gets positive baseline so fresh edits supersede it
      data: mergeInvitationData(raw),
    };
  }

  return null;
}

/**
 * Creates a quota-safe lightweight copy for localStorage fallback when uploaded
 * base64 photos push JSON size beyond the ~5MB localStorage ceiling.
 */
function createLightweightEnvelope(envelope: CachedInvitationEnvelope): CachedInvitationEnvelope {
  const { data } = envelope;
  const isLargeDataUri = (url: string) => typeof url === 'string' && url.startsWith('data:image/') && url.length > 2048;

  return {
    ...envelope,
    _strippedLargePhotos: true,
    data: {
      ...data,
      heroPhoto: {
        ...data.heroPhoto,
        url: isLargeDataUri(data.heroPhoto?.url) ? '' : (data.heroPhoto?.url || ''),
      },
      story: {
        ...data.story,
        photos: Array.isArray(data.story?.photos)
          ? data.story.photos.map((p) => ({
              ...p,
              url: isLargeDataUri(p.url) ? '' : p.url,
            }))
          : [],
      },
    },
  };
}

async function saveToCacheApi(envelope: CachedInvitationEnvelope): Promise<boolean> {
  if (typeof globalThis === 'undefined' || !('caches' in globalThis) || !globalThis.caches) {
    return false;
  }
  try {
    const cache = await globalThis.caches.open(CACHE_NAME);
    const body = JSON.stringify(envelope);
    const response = new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Updated-At': String(envelope.updatedAt),
      },
    });
    await cache.put(CACHE_KEY_PATH, response);
    return true;
  } catch {
    return false;
  }
}

async function loadFromCacheApi(): Promise<CachedInvitationEnvelope | null> {
  if (typeof globalThis === 'undefined' || !('caches' in globalThis) || !globalThis.caches) {
    return null;
  }
  try {
    const cache = await globalThis.caches.open(CACHE_NAME);
    const match = await cache.match(CACHE_KEY_PATH);
    if (!match) return null;
    const parsed = await match.json();
    return normalizeEnvelope(parsed);
  } catch {
    return null;
  }
}

async function saveToIndexedDb(envelope: CachedInvitationEnvelope): Promise<boolean> {
  if (typeof globalThis === 'undefined' || !('indexedDB' in globalThis) || !globalThis.indexedDB) {
    return false;
  }
  return new Promise((resolve) => {
    try {
      const req = globalThis.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onerror = () => resolve(false);
      req.onsuccess = () => {
        const db = req.result;
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          const store = tx.objectStore(IDB_STORE);
          store.put(envelope, IDB_KEY);
          tx.oncomplete = () => {
            db.close();
            resolve(true);
          };
          tx.onerror = () => {
            db.close();
            resolve(false);
          };
        } catch {
          db.close();
          resolve(false);
        }
      };
    } catch {
      resolve(false);
    }
  });
}

async function loadFromIndexedDb(): Promise<CachedInvitationEnvelope | null> {
  if (typeof globalThis === 'undefined' || !('indexedDB' in globalThis) || !globalThis.indexedDB) {
    return null;
  }
  return new Promise((resolve) => {
    try {
      const req = globalThis.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onerror = () => resolve(null);
      req.onsuccess = () => {
        const db = req.result;
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const store = tx.objectStore(IDB_STORE);
          const getReq = store.get(IDB_KEY);
          getReq.onsuccess = () => {
            const val = getReq.result;
            db.close();
            resolve(normalizeEnvelope(val));
          };
          getReq.onerror = () => {
            db.close();
            resolve(null);
          };
        } catch {
          db.close();
          resolve(null);
        }
      };
    } catch {
      resolve(null);
    }
  });
}

function saveToLocalStorage(envelope: CachedInvitationEnvelope): boolean {
  if (typeof globalThis === 'undefined' || !('localStorage' in globalThis) || !globalThis.localStorage) {
    return false;
  }
  try {
    globalThis.localStorage.setItem(LS_KEY, JSON.stringify(envelope));
    return true;
  } catch {
    // Likely QuotaExceededError due to uploaded base64 photos exceeding ~5MB.
    // Save lightweight non-image copy so text edits & settings still survive in localStorage
    // while full photos live safely in Browser Cache API + IndexedDB.
    try {
      const lite = createLightweightEnvelope(envelope);
      globalThis.localStorage.setItem(LS_KEY, JSON.stringify(lite));
      return true;
    } catch {
      return false;
    }
  }
}

function loadFromLocalStorage(): { envelope: CachedInvitationEnvelope | null; isLegacy: boolean } {
  if (typeof globalThis === 'undefined' || !('localStorage' in globalThis) || !globalThis.localStorage) {
    return { envelope: null, isLegacy: false };
  }
  try {
    const rawV3 = globalThis.localStorage.getItem(LS_KEY);
    if (rawV3) {
      const parsed = normalizeEnvelope(JSON.parse(rawV3));
      if (parsed) return { envelope: parsed, isLegacy: false };
    }
    const rawLegacy = globalThis.localStorage.getItem(LEGACY_LS_KEY);
    if (rawLegacy) {
      const parsed = normalizeEnvelope(JSON.parse(rawLegacy));
      if (parsed) return { envelope: parsed, isLegacy: true };
    }
  } catch {
    // Ignore malformed JSON
  }
  return { envelope: null, isLegacy: false };
}

/**
 * Persists invitation draft across Browser Cache API, IndexedDB, and localStorage.
 * Handles >5MB photo payloads cleanly via Cache API + IndexedDB without silent data loss.
 */
export async function saveDraftToBrowserCache(
  data: InvitationData,
  activeTab?: string,
  updatedAt = Date.now()
): Promise<SaveResult> {
  const envelope: CachedInvitationEnvelope = {
    version: SCHEMA_VERSION,
    updatedAt,
    activeTab,
    data,
  };

  // Sync write first for immediate reload protection
  const lsOk = saveToLocalStorage(envelope);

  // Parallel async writes to large-capacity Browser Cache API and IndexedDB
  const [cacheOk, idbOk] = await Promise.all([
    saveToCacheApi(envelope),
    saveToIndexedDb(envelope),
  ]);

  const backends: StorageBackend[] = [];
  if (cacheOk) backends.push('cache-api');
  if (idbOk) backends.push('indexeddb');
  if (lsOk) backends.push('localstorage');

  return {
    ok: backends.length > 0,
    backends,
    error: backends.length === 0 ? 'Browser storage is unavailable or blocked.' : undefined,
  };
}

/**
 * Loads the most recent complete draft across Browser Cache API, IndexedDB, and localStorage.
 * If a lightweight localStorage snapshot is newer than full Cache/IDB photos (e.g. abrupt close),
 * merges text/settings from localStorage with the full photo URLs from Cache/IDB.
 */
export async function loadDraftFromBrowserCache(): Promise<LoadResult> {
  const [cacheEnv, idbEnv] = await Promise.all([
    loadFromCacheApi(),
    loadFromIndexedDb(),
  ]);
  const { envelope: lsEnv, isLegacy } = loadFromLocalStorage();

  const candidates: Array<{ env: CachedInvitationEnvelope; source: LoadResult['source'] }> = [];
  if (cacheEnv) candidates.push({ env: cacheEnv, source: 'cache-api' });
  if (idbEnv) candidates.push({ env: idbEnv, source: 'indexeddb' });
  if (lsEnv) {
    candidates.push({
      env: lsEnv,
      source: isLegacy ? 'legacy-localstorage' : 'localstorage',
    });
  }

  if (candidates.length === 0) {
    return { envelope: null, source: 'none' };
  }

  // Find newest full candidate (non-stripped) and newest overall candidate
  const fullCandidates = candidates
    .filter((c) => !c.env._strippedLargePhotos)
    .sort((a, b) => b.env.updatedAt - a.env.updatedAt);

  candidates.sort((a, b) => b.env.updatedAt - a.env.updatedAt);
  const newest = candidates[0];
  const newestFull = fullCandidates[0];

  // If newest overall is a stripped localStorage fallback, re-attach full photos from newestFull
  if (newest.env._strippedLargePhotos && newestFull) {
    const mergedPhotos = newest.env.data.story.photos.map((photo, idx) => {
      if (photo.url) return photo;
      const fallbackById = newestFull.env.data.story.photos.find((fp) => fp.id === photo.id);
      const fallbackByIdx = newestFull.env.data.story.photos[idx];
      return {
        ...photo,
        url: fallbackById?.url || fallbackByIdx?.url || '',
      };
    });

    return {
      envelope: {
        ...newest.env,
        _strippedLargePhotos: false,
        data: {
          ...newest.env.data,
          heroPhoto: {
            ...newest.env.data.heroPhoto,
            url: newest.env.data.heroPhoto.url || newestFull.env.data.heroPhoto.url,
          },
          story: {
            ...newest.env.data.story,
            photos: mergedPhotos,
          },
        },
      },
      source: newest.source,
    };
  }

  return {
    envelope: newest.env,
    source: newest.source,
  };
}

export async function clearDraftBrowserCache(): Promise<void> {
  if (typeof globalThis !== 'undefined' && 'caches' in globalThis && globalThis.caches) {
    try {
      const cache = await globalThis.caches.open(CACHE_NAME);
      await cache.delete(CACHE_KEY_PATH);
    } catch {
      // Ignore
    }
  }
  if (typeof globalThis !== 'undefined' && 'indexedDB' in globalThis && globalThis.indexedDB) {
    await new Promise<void>((resolve) => {
      try {
        const req = globalThis.indexedDB.open(IDB_NAME, 1);
        req.onsuccess = () => {
          const db = req.result;
          try {
            if (db.objectStoreNames.contains(IDB_STORE)) {
              const tx = db.transaction(IDB_STORE, 'readwrite');
              tx.objectStore(IDB_STORE).delete(IDB_KEY);
              tx.oncomplete = () => {
                db.close();
                resolve();
              };
              tx.onerror = () => {
                db.close();
                resolve();
              };
            } else {
              db.close();
              resolve();
            }
          } catch {
            db.close();
            resolve();
          }
        };
        req.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
    try {
      globalThis.localStorage.removeItem(LS_KEY);
      globalThis.localStorage.removeItem(LEGACY_LS_KEY);
    } catch {
      // Ignore
    }
  }
}
