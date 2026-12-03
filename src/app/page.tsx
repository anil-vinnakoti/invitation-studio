'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { initialInvitationData } from '@/data/defaultData';
import { InvitationData } from '@/types/invitation';
import { compileInvitationHtml } from '@/lib/templateCompiler';
import {
  clearDraftBrowserCache,
  loadDraftFromBrowserCache,
  saveDraftToBrowserCache,
  StorageBackend,
} from '@/lib/browserStorage';
import { CoupleSection } from '@/components/editor/CoupleSection';
import { ThemeSection } from '@/components/editor/ThemeSection';
import { EventsSection } from '@/components/editor/EventsSection';
import { PhotosSection } from '@/components/editor/PhotosSection';
import { LocationSection } from '@/components/editor/LocationSection';
import { MusicAndRsvpSection } from '@/components/editor/MusicAndRsvpSection';
import { PreviewPane } from '@/components/PreviewPane';
import { VercelGuideModal } from '@/components/VercelGuideModal';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import {
  Heart,
  Calendar,
  Image as ImageIcon,
  MapPin,
  Music,
  Download,
  Globe,
  RotateCcw,
  Sparkles,
  Check,
  AlertCircle,
} from 'lucide-react';

const TABS = [
  { id: 'theme', label: 'Theme & Effects', icon: Sparkles },
  { id: 'couple', label: 'Couple & Family', icon: Heart },
  { id: 'events', label: 'Events & Dates', icon: Calendar },
  { id: 'location', label: 'Location & Map', icon: MapPin },
  { id: 'photos', label: 'Photos & Gallery', icon: ImageIcon },
  { id: 'music-rsvp', label: 'Music & RSVP', icon: Music },
] as const;

type TabId = (typeof TABS)[number]['id'];

function isValidTabId(id: string | undefined): id is TabId {
  return Boolean(id && TABS.some((t) => t.id === id));
}

export default function Home() {
  const [data, setData] = useState<InvitationData>(initialInvitationData);
  const [activeTab, setActiveTab] = useState<TabId>('theme');
  const [isHydrated, setIsHydrated] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'loading' | 'saving' | 'saved' | 'error'>('loading');
  const [savedBackends, setSavedBackends] = useState<StorageBackend[]>([]);
  const [isVercelModalOpen, setIsVercelModalOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const hasLoadedRef = useRef(false);
  const hasUserEditedRef = useRef(false);
  const pendingEarlyEditRef = useRef<Partial<InvitationData> | null>(null);
  const latestStateRef = useRef<{ data: InvitationData; activeTab: TabId }>({
    data: initialInvitationData,
    activeTab: 'theme',
  });
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasUnsavedChangesRef = useRef(false);

  const flushSave = useCallback(async () => {
    if (!hasLoadedRef.current) return;
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    hasUnsavedChangesRef.current = false;
    setSaveStatus('saving');
    const result = await saveDraftToBrowserCache(
      latestStateRef.current.data,
      latestStateRef.current.activeTab
    );
    if (result.ok) {
      setSavedBackends(result.backends);
      setSaveStatus('saved');
    } else {
      setSaveStatus('error');
    }
  }, []);

  // Load saved draft from Browser Cache API -> IndexedDB -> localStorage after hydration
  useEffect(() => {
    let cancelled = false;

    async function hydrateFromCache() {
      const loaded = await loadDraftFromBrowserCache();
      if (cancelled) return;

      if (loaded.envelope) {
        const merged = pendingEarlyEditRef.current
          ? { ...loaded.envelope.data, ...pendingEarlyEditRef.current }
          : loaded.envelope.data;
        setData(merged);
        latestStateRef.current.data = merged;
        if (isValidTabId(loaded.envelope.activeTab)) {
          setActiveTab(loaded.envelope.activeTab);
          latestStateRef.current.activeTab = loaded.envelope.activeTab;
        }
      }

      hasLoadedRef.current = true;
      setIsHydrated(true);

      if (loaded.envelope && loaded.source !== 'cache-api') {
        // Promote legacy/fallback draft into Browser Cache API + IndexedDB immediately
        const res = await saveDraftToBrowserCache(
          latestStateRef.current.data,
          latestStateRef.current.activeTab,
          loaded.envelope.updatedAt || Date.now()
        );
        if (!cancelled) {
          setSavedBackends(res.backends);
          setSaveStatus(res.ok ? 'saved' : 'error');
        }
      } else {
        setSaveStatus('saved');
      }
    }

    hydrateFromCache();

    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-save to Browser Cache API, IndexedDB & localStorage whenever edits happen
  useEffect(() => {
    latestStateRef.current = { data, activeTab };
    if (!isHydrated || !hasLoadedRef.current || !hasUserEditedRef.current) return;

    hasUnsavedChangesRef.current = true;

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      flushSave();
    }, 150);

    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, [data, activeTab, isHydrated, flushSave]);

  // Ensure pending edits flush immediately when user refreshes, switches app, or closes tab
  useEffect(() => {
    const handleVisibilityOrHide = () => {
      if (document.visibilityState === 'hidden' && hasUnsavedChangesRef.current) {
        flushSave();
      }
    };
    const handlePageHide = () => {
      if (hasUnsavedChangesRef.current) {
        flushSave();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityOrHide);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityOrHide);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
    };
  }, [flushSave]);

  // Real-time HTML compilation
  const compiledHtml = useMemo(() => {
    return compileInvitationHtml(data);
  }, [data]);

  const handleUpdate = (updated: Partial<InvitationData>) => {
    hasUserEditedRef.current = true;
    if (!hasLoadedRef.current) {
      pendingEarlyEditRef.current = {
        ...(pendingEarlyEditRef.current || {}),
        ...updated,
      };
    }
    setSaveStatus('saving');
    setData((prev) => ({ ...prev, ...updated }));
  };

  const handleResetToDemo = async () => {
    if (confirm('Reset all fields to sample demo invitation? Any unsaved edits will be replaced.')) {
      pendingEarlyEditRef.current = null;
      hasUserEditedRef.current = false;
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      hasUnsavedChangesRef.current = false;
      latestStateRef.current.data = initialInvitationData;
      setData(initialInvitationData);
      await clearDraftBrowserCache();
      setSavedBackends([]);
      setSaveStatus('saved');
    }
  };

  // Download raw HTML
  const handleDownloadHtml = () => {
    const groom = data.couple.groomName.trim() || 'Groom';
    const bride = data.couple.brideName.trim() || 'Bride';
    const filename = `${groom} & ${bride} - Wedding Invitation.html`;
    const blob = new Blob([compiledHtml], { type: 'text/html;charset=utf-8' });
    saveAs(blob, filename);
  };

  // Download complete ZIP package for easy upload
  const handleDownloadPackage = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();
      const folderName = 'wedding-invitation';
      const root = zip.folder(folderName);

      if (root) {
        root.file('index.html', compiledHtml);
        root.file(
          'vercel.json',
          JSON.stringify(
            {
              cleanUrls: true,
              trailingSlash: false,
            },
            null,
            2
          )
        );
        root.file(
          'README.txt',
          `YOUR WEDDING INVITATION WEBSITE FOLDER
-----------------------------------------
Couple: ${data.couple.groomName} & ${data.couple.brideName}

HOW TO HOST YOUR INVITATION ONLINE (No Watermarks):
1. Unzip this package.
2. Open https://vercel.com/new and log in with your Google account.
3. Drag and drop the "wedding-invitation" folder onto the screen.
4. Click Publish.
5. In Project Settings > Domains, pick your personalized link (e.g. yournames.vercel.app).
`
        );
      }

      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'wedding-invitation-package.zip');
    } catch (err) {
      console.error('Failed to create zip package', err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="h-screen max-h-screen overflow-hidden bg-slate-50 flex flex-col font-sans select-none">
      {/* Top Navigation Bar */}
      <header className="h-[56px] shrink-0 bg-white/95 backdrop-blur-md border-b border-gray-200 px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between shadow-xs z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-linear-to-br from-rose-600 via-pink-600 to-amber-500 flex items-center justify-center text-white shadow-sm shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-sm sm:text-base leading-tight flex items-center gap-1.5">
              <span>Invitation Studio</span>
              <span className="hidden xs:inline text-[10px] font-semibold uppercase tracking-wider text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                Live Creator
              </span>
            </h1>
            <p className="text-[11px] text-gray-500 hidden sm:flex items-center gap-2">
              <span>Create and host interactive invitations</span>
              {isHydrated && saveStatus === 'saved' && (
                <span
                  title={
                    savedBackends.length > 0
                      ? `Cached in: ${savedBackends.join(', ')}`
                      : 'Saved in browser cache'
                  }
                  className="inline-flex items-center gap-0.5 text-[10px] font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200"
                >
                  <Check className="w-2.5 h-2.5" />
                  Saved
                </span>
              )}
              {saveStatus === 'saving' && (
                <span className="text-[10px] font-medium text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                  Saving...
                </span>
              )}
              {saveStatus === 'error' && (
                <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                  <AlertCircle className="w-2.5 h-2.5" />
                  Storage blocked
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleResetToDemo}
            title="Reset to sample couple data"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Sample Data</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs font-semibold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 rounded-xl shadow-xs transition"
          >
            <Download className="w-3.5 h-3.5 text-gray-500" />
            <span>HTML File</span>
          </button>

          <button
            type="button"
            disabled={isExporting}
            onClick={() => setIsVercelModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-white bg-linear-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 rounded-xl shadow-sm hover:shadow transition disabled:opacity-60"
          >
            <Globe className="w-3.5 h-3.5 text-amber-200" />
            <span>{isExporting ? 'Preparing...' : 'Host on Web'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace
          - Mobile phones (< md): Preview on TOP (fixed height, non-scrolling); Customization on BOTTOM (flex-1, scrollable).
          - Tabs and laptops (>= md): Preview on LEFT (fixed, non-scrolling); Customization on RIGHT (scrollable).
      */}
      <main className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden w-full max-w-[1920px] mx-auto">
        {/* Preview Container:
            - Mobile: Top fixed preview pane with expanded height (h-[58vh], min-h-[390px], max-h-[560px], overflow-hidden, no scroll)
            - Tabs & Desktop: Left fixed preview pane (w-[48%], h-full, overflow-hidden, no scroll)
        */}
        <div className="w-full md:w-[46%] lg:w-[48%] xl:w-[50%] h-[58vh] min-h-[390px] max-h-[560px] md:h-full md:max-h-none shrink-0 bg-slate-950 flex flex-col overflow-hidden border-b md:border-b-0 md:border-r border-slate-800 p-0 md:p-3 lg:p-4">
          <PreviewPane compiledHtml={compiledHtml} />
        </div>

        {/* Customization Options Container:
            - Mobile: Bottom scrollable container (flex-1 min-h-0, scrollable underneath fixed preview)
            - Tabs & Desktop: Right scrollable container (w-[52%], h-full, scrollable)
        */}
        <div className="w-full md:w-[54%] lg:w-[52%] xl:w-[50%] flex-1 min-h-0 md:h-full flex flex-col overflow-hidden bg-white">
          {/* Section Tabs */}
          <div className="shrink-0 flex items-center gap-1 p-2 border-b border-gray-200 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-gray-50/90 backdrop-blur-sm z-10">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    hasUserEditedRef.current = true;
                    setActiveTab(tab.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition shrink-0 ${
                    isActive
                      ? 'bg-white text-rose-700 shadow-xs border border-gray-200'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-rose-600' : 'text-gray-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Form Content Area - Smooth scrolling without visible scrollbars */}
          <div className="flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-4 sm:p-6 select-text">
            {activeTab === 'couple' && <CoupleSection data={data} onChange={handleUpdate} />}
            {activeTab === 'theme' && <ThemeSection data={data} onChange={handleUpdate} />}
            {activeTab === 'events' && <EventsSection data={data} onChange={handleUpdate} />}
            {activeTab === 'photos' && <PhotosSection data={data} onChange={handleUpdate} />}
            {activeTab === 'location' && <LocationSection data={data} onChange={handleUpdate} />}
            {activeTab === 'music-rsvp' && <MusicAndRsvpSection data={data} onChange={handleUpdate} />}
          </div>
        </div>
      </main>

      {/* Guided Host on Web Modal */}
      <VercelGuideModal
        isOpen={isVercelModalOpen}
        onClose={() => setIsVercelModalOpen(false)}
        onDownloadPackage={handleDownloadPackage}
      />
    </div>
  );
}
