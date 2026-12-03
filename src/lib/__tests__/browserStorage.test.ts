import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CACHE_NAME,
  IDB_KEY,
  IDB_STORE,
  LEGACY_LS_KEY,
  LS_KEY,
  clearDraftBrowserCache,
  loadDraftFromBrowserCache,
  saveDraftToBrowserCache,
} from '../browserStorage';
import { initialInvitationData } from '../../data/defaultData';

// --- Lightweight Mocks for Browser Cache API, IndexedDB & localStorage ---

function createMockCacheStorage() {
  const cachesMap = new Map<string, Map<string, Response>>();
  return {
    async open(name: string) {
      if (!cachesMap.has(name)) {
        cachesMap.set(name, new Map());
      }
      const bucket = cachesMap.get(name)!;
      return {
        async put(req: string | Request, res: Response) {
          const key = typeof req === 'string' ? req : req.url;
          bucket.set(key, res);
        },
        async match(req: string | Request) {
          const key = typeof req === 'string' ? req : req.url;
          const found = bucket.get(key);
          return found ? found.clone() : undefined;
        },
        async delete(req: string | Request) {
          const key = typeof req === 'string' ? req : req.url;
          return bucket.delete(key);
        },
      };
    },
    _dump: cachesMap,
  };
}

function createMockLocalStorage(maxBytes = 5 * 1024 * 1024) {
  const store = new Map<string, string>();
  return {
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, val: string) {
      if (val.length > maxBytes) {
        const err = new Error('QuotaExceededError');
        err.name = 'QuotaExceededError';
        throw err;
      }
      store.set(key, val);
    },
    removeItem(key: string) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
    _dump: store,
  };
}

function createMockIndexedDB() {
  const dbStores = new Map<string, Map<string, unknown>>();
  return {
    open(name: string) {
      const req: Record<string, unknown> = {
        result: null,
        onupgradeneeded: null,
        onsuccess: null,
        onerror: null,
      };
      queueMicrotask(() => {
        if (!dbStores.has(name)) {
          dbStores.set(name, new Map());
        }
        const storeMap = dbStores.get(name)!;
        const dbObj = {
          objectStoreNames: {
            contains: (s: string) => s === IDB_STORE && dbStores.has(name),
          },
          createObjectStore: () => ({}),
          close: () => {},
          transaction: () => {
            const tx: Record<string, unknown> = {
              oncomplete: null,
              onerror: null,
              objectStore: () => ({
                put: (val: unknown, key: string) => {
                  storeMap.set(key, structuredClone(val));
                  queueMicrotask(() => {
                    if (typeof tx.oncomplete === 'function') (tx.oncomplete as () => void)();
                  });
                },
                get: (key: string) => {
                  const getReq: Record<string, unknown> = { result: undefined, onsuccess: null, onerror: null };
                  queueMicrotask(() => {
                    getReq.result = storeMap.has(key) ? structuredClone(storeMap.get(key)) : undefined;
                    if (typeof getReq.onsuccess === 'function') (getReq.onsuccess as () => void)();
                  });
                  return getReq;
                },
                delete: (key: string) => {
                  storeMap.delete(key);
                  queueMicrotask(() => {
                    if (typeof tx.oncomplete === 'function') (tx.oncomplete as () => void)();
                  });
                },
              }),
            };
            return tx;
          },
        };
        req.result = dbObj;
        if (typeof req.onupgradeneeded === 'function') (req.onupgradeneeded as () => void)();
        if (typeof req.onsuccess === 'function') (req.onsuccess as () => void)();
      });
      return req;
    },
    _dump: dbStores,
  };
}

function resetGlobals(opts: { caches?: unknown; indexedDB?: unknown; localStorage?: unknown }) {
  const g = globalThis as Record<string, unknown>;
  if ('caches' in opts) g.caches = opts.caches;
  if ('indexedDB' in opts) g.indexedDB = opts.indexedDB;
  if ('localStorage' in opts) g.localStorage = opts.localStorage;
}

test('Scenario 1: Large photo upload (>5MB QuotaExceededError in localStorage) still preserves all photos via Browser Cache API', async () => {
  const mockCaches = createMockCacheStorage();
  const mockLS = createMockLocalStorage(500_000); // 500KB limit to simulate strict localStorage quota
  const mockIDB = createMockIndexedDB();
  resetGlobals({ caches: mockCaches, indexedDB: mockIDB, localStorage: mockLS });

  const bigPhotoDataUri = `data:image/jpeg;base64,${'A'.repeat(200_000)}`;
  const customData = structuredClone(initialInvitationData);
  customData.couple.groomName = 'Rahul';
  customData.heroPhoto = { enabled: true, url: bigPhotoDataUri };
  customData.story.photos = [
    { id: 'p1', url: bigPhotoDataUri, caption: 'Engagement', alt: 'Photo 1' },
    { id: 'p2', url: bigPhotoDataUri, caption: 'Haldi', alt: 'Photo 2' },
    { id: 'p3', url: bigPhotoDataUri, caption: 'Wedding', alt: 'Photo 3' },
  ];

  const saveRes = await saveDraftToBrowserCache(customData, 'photos', 5000);
  assert.equal(saveRes.ok, true);
  assert.ok(saveRes.backends.includes('cache-api'));
  assert.ok(saveRes.backends.includes('indexeddb'));
  assert.ok(saveRes.backends.includes('localstorage'));

  // localStorage should have stored the stripped lightweight fallback cleanly without crashing
  const lsParsed = JSON.parse(mockLS.getItem(LS_KEY)!);
  assert.equal(lsParsed._strippedLargePhotos, true);
  assert.equal(lsParsed.data.couple.groomName, 'Rahul');

  // Loading should return the FULL draft with all 3 big base64 photos intact!
  const loaded = await loadDraftFromBrowserCache();
  assert.ok(loaded.envelope);
  assert.equal(loaded.source, 'cache-api');
  assert.equal(loaded.envelope.data.couple.groomName, 'Rahul');
  assert.equal(loaded.envelope.activeTab, 'photos');
  assert.equal(loaded.envelope.data.heroPhoto.url, bigPhotoDataUri);
  assert.equal(loaded.envelope.data.story.photos.length, 3);
  assert.equal(loaded.envelope.data.story.photos[0].url, bigPhotoDataUri);
});

test('Scenario 2: Groom named "Krupakar" and legacy v2 draft schema migration preserve data', async () => {
  const mockCaches = createMockCacheStorage();
  const mockLS = createMockLocalStorage();
  resetGlobals({ caches: mockCaches, indexedDB: undefined, localStorage: mockLS });

  // Simulate old v2 localStorage draft missing newer fields (coverStyle, revealEffect, location.inputMode)
  const legacyV2Draft = {
    couple: {
      groomName: 'Krupakar',
      brideName: 'Kamala',
      showParents: true,
      groomParents: 'Parents A',
      brideParents: 'Parents B',
      invitationMessage: 'Join us!',
      familySignoff: 'With love',
    },
    symbol: { type: 'cross', monogramText: 'K & K' },
    theme: initialInvitationData.theme,
    events: [initialInvitationData.events[0]],
    story: initialInvitationData.story,
    heroPhoto: initialInvitationData.heroPhoto,
    music: initialInvitationData.music,
    location: {
      enabled: true,
      title: 'Church',
      subtitle: 'Map',
      mainVenue: 'St Pauls',
      mainCity: 'Ongole',
      mapQuery: 'St Pauls Ongole',
      copyAddressText: 'St Pauls',
      secondaryVenueNote: '',
      secondaryMapQuery: '',
    },
    rsvp: initialInvitationData.rsvp,
  };
  mockLS.setItem(LEGACY_LS_KEY, JSON.stringify(legacyV2Draft));

  const loaded = await loadDraftFromBrowserCache();
  assert.ok(loaded.envelope);
  assert.equal(loaded.source, 'legacy-localstorage');
  assert.equal(loaded.envelope.data.couple.groomName, 'Krupakar');
  assert.equal(loaded.envelope.data.couple.brideName, 'Kamala');
  // Defaults merged in for missing v3 properties
  assert.equal(loaded.envelope.data.coverStyle, initialInvitationData.coverStyle);
  assert.equal(loaded.envelope.data.revealEffect, initialInvitationData.revealEffect);
  assert.equal(loaded.envelope.data.location.inputMode, 'paste');
});

test('Scenario 3: Non-HTTPS LAN IP origin (caches === undefined) preserves large photos via IndexedDB', async () => {
  const mockLS = createMockLocalStorage(100_000);
  const mockIDB = createMockIndexedDB();
  resetGlobals({ caches: undefined, indexedDB: mockIDB, localStorage: mockLS });

  const photo = `data:image/jpeg;base64,${'B'.repeat(150_000)}`;
  const custom = structuredClone(initialInvitationData);
  custom.couple.brideName = 'Ananya';
  custom.story.photos = [{ id: 'p1', url: photo, caption: 'Pre-wedding', alt: 'P1' }];

  const saveRes = await saveDraftToBrowserCache(custom, 'location', 7000);
  assert.equal(saveRes.ok, true);
  assert.deepEqual(saveRes.backends, ['indexeddb', 'localstorage']);

  const loaded = await loadDraftFromBrowserCache();
  assert.ok(loaded.envelope);
  assert.equal(loaded.source, 'indexeddb');
  assert.equal(loaded.envelope.data.couple.brideName, 'Ananya');
  assert.equal(loaded.envelope.data.story.photos[0].url, photo);
});

test('Scenario 4: Abrupt reload where lightweight localStorage text edit is newer than full Cache API photo snapshot', async () => {
  const mockCaches = createMockCacheStorage();
  const mockLS = createMockLocalStorage(500_000);
  resetGlobals({ caches: mockCaches, indexedDB: undefined, localStorage: mockLS });

  const fullPhoto = `data:image/jpeg;base64,${'C'.repeat(300_000)}`;
  const olderWithPhotos = structuredClone(initialInvitationData);
  olderWithPhotos.couple.groomName = 'OldName';
  olderWithPhotos.heroPhoto = { enabled: true, url: fullPhoto };
  olderWithPhotos.story.photos = [{ id: 'p1', url: fullPhoto, caption: 'Shot 1', alt: '1' }];

  await saveDraftToBrowserCache(olderWithPhotos, 'photos', 1000);

  // Now simulate a newer text edit saved ONLY to lightweight localStorage before async Cache write finished
  const newerTextOnly = structuredClone(olderWithPhotos);
  newerTextOnly.couple.groomName = 'UpdatedName';
  newerTextOnly.location.mapLinkUrl = 'https://maps.app.goo.gl/xyz123';
  mockLS.setItem(
    LS_KEY,
    JSON.stringify({
      version: 3,
      updatedAt: 2000,
      activeTab: 'location',
      _strippedLargePhotos: true,
      data: {
        ...newerTextOnly,
        heroPhoto: { enabled: true, url: '' },
        story: {
          ...newerTextOnly.story,
          photos: [{ id: 'p1', url: '', caption: 'Shot 1', alt: '1' }],
        },
      },
    })
  );

  const loaded = await loadDraftFromBrowserCache();
  assert.ok(loaded.envelope);
  assert.equal(loaded.envelope.data.couple.groomName, 'UpdatedName');
  assert.equal(loaded.envelope.data.location.mapLinkUrl, 'https://maps.app.goo.gl/xyz123');
  assert.equal(loaded.envelope.data.heroPhoto.url, fullPhoto);
  assert.equal(loaded.envelope.data.story.photos[0].url, fullPhoto);
});

test('Scenario 5: Reset to sample clears Cache API, IndexedDB, and localStorage', async () => {
  const mockCaches = createMockCacheStorage();
  const mockLS = createMockLocalStorage();
  const mockIDB = createMockIndexedDB();
  resetGlobals({ caches: mockCaches, indexedDB: mockIDB, localStorage: mockLS });

  const custom = structuredClone(initialInvitationData);
  custom.couple.groomName = 'Vikram';
  await saveDraftToBrowserCache(custom, 'couple', 9000);

  await clearDraftBrowserCache();
  const loaded = await loadDraftFromBrowserCache();
  assert.equal(loaded.envelope, null);
  assert.equal(loaded.source, 'none');
  assert.equal(mockLS.getItem(LS_KEY), null);
  assert.equal(mockLS.getItem(LEGACY_LS_KEY), null);
  assert.equal(mockIDB._dump.get('invitation_studio_db')?.get(IDB_KEY), undefined);
  assert.equal(mockCaches._dump.get(CACHE_NAME)?.size ?? 0, 0);
});
