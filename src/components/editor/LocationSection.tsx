import React, { useState } from 'react';
import { InvitationData } from '@/types/invitation';
import { MapPin, Copy, ExternalLink, CheckCircle2, Clipboard, Search, Link2, HelpCircle } from 'lucide-react';
import { AddressAutocomplete, AddressResult } from './AddressAutocomplete';

interface Props {
  data: InvitationData;
  onChange: (updated: Partial<InvitationData>) => void;
}

export const LocationSection: React.FC<Props> = ({ data, onChange }) => {
  const currentMode = data.location.inputMode || 'paste';
  const pasteInput = data.location.mapLinkUrl || data.location.mapQuery || '';
  const [copiedNotification, setCopiedNotification] = useState(false);

  const updateLoc = (fields: Partial<InvitationData['location']>) => {
    onChange({
      location: { ...data.location, ...fields },
    });
  };

  const handleModeChange = (mode: 'paste' | 'search') => {
    updateLoc({ inputMode: mode });
  };

  const handlePasteInputChange = (val: string) => {
    const trimmed = val.trim();

    // Check if it's a URL or contains google maps domain
    const isUrl = /^https?:\/\//i.test(trimmed);
    const isGoogleMaps = isUrl && (trimmed.includes('google.com/maps') || trimmed.includes('goo.gl') || trimmed.includes('maps.app'));

    if (isGoogleMaps || isUrl) {
      updateLoc({
        mapLinkUrl: trimmed,
        mapQuery: trimmed,
      });

      // Try extracting place name if URL has /place/Name
      const placeMatch = trimmed.match(/\/place\/([^/@?]+)/);
      if (placeMatch && placeMatch[1] && (!data.location.mainVenue || data.location.mainVenue === 'Grand Palace Convention Hall')) {
        const decoded = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
        updateLoc({
          mapLinkUrl: trimmed,
          mapQuery: trimmed,
          mainVenue: decoded,
        });
      }
    } else {
      // Keep raw string so spaces aren't eaten while typing, while clearing mapLinkUrl
      const looksLikeUrlPrefix = /^https?:?/i.test(trimmed);
      const nextMainVenue =
        trimmed &&
        !looksLikeUrlPrefix &&
        (!data.location.mainVenue || data.location.mainVenue === 'Grand Palace Convention Hall')
          ? trimmed.split(',')[0]?.trim() || trimmed
          : data.location.mainVenue;
      updateLoc({
        mapLinkUrl: '',
        mapQuery: val,
        copyAddressText: data.location.copyAddressText || trimmed,
        mainVenue: nextMainVenue,
      });
    }
  };

  const handleClipboardPaste = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          handlePasteInputChange(text);
          setCopiedNotification(true);
          setTimeout(() => setCopiedNotification(false), 2000);
        }
      }
    } catch {
      // Fallback if permission blocked
    }
  };

  const handleAutocompleteSelect = (res: AddressResult) => {
    updateLoc({
      mainVenue: res.name,
      mainCity: res.city,
      mapQuery: res.query,
      copyAddressText: res.fullAddress,
      mapLinkUrl: '',
    });
  };

  // Determine Google Maps test URL
  const testMapUrl = data.location.mapLinkUrl || (
    data.location.mapQuery
      ? (data.location.mapQuery.startsWith('http')
          ? data.location.mapQuery
          : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.location.mapQuery)}`)
      : (data.location.mainVenue
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.location.mainVenue + ' ' + (data.location.mainCity || ''))}`
          : '')
  );

  const isLinkActive = Boolean(data.location.mapLinkUrl && data.location.mapLinkUrl.startsWith('http'));

  return (
    <div className="space-y-6">
      {/* Section Header with On/Off Toggle */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-emerald-600" />
          <div>
            <h3 className="font-semibold text-gray-900 text-base">Location &amp; Google Maps</h3>
            <span className="text-xs text-gray-500 font-normal">Give guests one-tap directions on Google Maps</span>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={data.location.enabled}
            onChange={(e) => updateLoc({ enabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
        </label>
      </div>

      {data.location.enabled && (
        <div className="space-y-5">
          {/* 2-Option Mode Switcher */}
          <div className="bg-gray-50 p-1.5 rounded-xl border border-gray-200">
            <p className="text-xs font-semibold text-gray-700 px-2 py-1 mb-1">
              Choose How to Set Wedding Location:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleModeChange('paste')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                  currentMode === 'paste'
                    ? 'bg-white text-emerald-700 shadow-sm border border-emerald-300 ring-2 ring-emerald-500/10'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Link2 className="w-4 h-4 text-emerald-600" />
                <span>Option 1: Paste Google Maps Link</span>
                <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded">
                  Recommended
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleModeChange('search')}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-all ${
                  currentMode === 'search'
                    ? 'bg-white text-emerald-700 shadow-sm border border-emerald-300 ring-2 ring-emerald-500/10'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Search className="w-4 h-4 text-emerald-600" />
                <span>Option 2: Search Venue on Site</span>
              </button>
            </div>
          </div>

          {/* OPTION 1: PASTE GOOGLE MAPS LINK OR EXACT ADDRESS */}
          {currentMode === 'paste' && (
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1">
                    Paste Google Maps Link or Exact Address <span className="text-rose-500">* Required</span>
                  </label>
                  <p className="text-xs text-emerald-800">
                    Paste any Google Maps link (<code className="bg-emerald-100 px-1 py-0.5 rounded text-[11px]">maps.app.goo.gl/...</code>) or exact address with door number.
                  </p>
                </div>
                {navigator.clipboard && (
                  <button
                    type="button"
                    onClick={handleClipboardPaste}
                    className="shrink-0 flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-900 bg-white border border-emerald-300 rounded-md px-2.5 py-1 hover:bg-emerald-50 transition"
                  >
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>{copiedNotification ? 'Pasted!' : 'Paste Link'}</span>
                  </button>
                )}
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={pasteInput}
                  onChange={(e) => handlePasteInputChange(e.target.value)}
                  placeholder="Paste Google Maps link (e.g. https://maps.app.goo.gl/... or 7-776, Sonia Gandhi Nagar, Ongole)"
                  className="w-full px-3.5 py-2.5 text-sm font-medium text-gray-900 bg-white border border-emerald-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none shadow-sm pr-10"
                />
                {pasteInput && (
                  <button
                    type="button"
                    onClick={() => {
                      updateLoc({ mapLinkUrl: '', mapQuery: '' });
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs px-1"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Status & Verification Bar */}
              {pasteInput && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {isLinkActive ? (
                      <span>Direct Google Maps link active</span>
                    ) : (
                      <span>Address linked for Google Maps directions</span>
                    )}
                  </div>

                  {testMapUrl && (
                    <a
                      href={testMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900 bg-white px-2.5 py-1 rounded-md border border-emerald-300 hover:shadow-sm transition"
                    >
                      <span>Test on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              )}

              {/* Quick 3-Step Guide */}
              <div className="bg-white/80 border border-emerald-100 rounded-lg p-3 text-xs text-gray-600 space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-emerald-900">
                  <HelpCircle className="w-4 h-4 text-emerald-600" />
                  <span>How to copy the link from Google Maps (takes 10 seconds):</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-gray-600 pl-1">
                  <li>Open the <strong>Google Maps</strong> app on your mobile phone or computer.</li>
                  <li>Search for your wedding hall / convention center / church.</li>
                  <li>Tap <strong>Share</strong> ➔ tap <strong>Copy Link</strong>, then paste it above!</li>
                </ol>
              </div>
            </div>
          )}

          {/* OPTION 2: SEARCH VENUE ON SITE (AUTOCOMPLETE) */}
          {currentMode === 'search' && (
            <div className="bg-blue-50/40 border border-blue-200 rounded-xl p-4 space-y-3">
              <AddressAutocomplete
                label="Search Venue or Address with Suggestions"
                value={data.location.mainVenue}
                placeholder="Type hall, hotel, temple, street or city name for live suggestions..."
                required={true}
                onChange={(val) => {
                  updateLoc({ mainVenue: val });
                }}
                onSelect={handleAutocompleteSelect}
              />
              <p className="text-xs text-gray-500">
                Type any venue or city name to see instant suggestions, or enter your exact door number and PIN code.
              </p>
            </div>
          )}

          {/* Core Venue Details Fields (Always visible for editing) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                Venue Display Name <span className="text-rose-500 font-medium ml-1">* Required</span>
              </label>
              <input
                type="text"
                value={data.location.mainVenue}
                onChange={(e) => updateLoc({ mainVenue: e.target.value })}
                placeholder="e.g. Grand Palace Convention Hall"
                className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <span className="text-[11px] text-gray-400">Shown in bold on the invitation</span>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                City / Town <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
              </label>
              <input
                type="text"
                value={data.location.mainCity}
                onChange={(e) => updateLoc({ mainCity: e.target.value })}
                placeholder="e.g. Ongole, Andhra Pradesh"
                className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <span className="text-[11px] text-gray-400">Shown below the venue name</span>
            </div>
          </div>

          {/* Copy Address field */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Full Address Copied by Guests <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
            </label>
            <div className="flex items-center gap-2">
              <Copy className="w-4 h-4 text-emerald-600 shrink-0" />
              <input
                type="text"
                value={data.location.copyAddressText}
                onChange={(e) => updateLoc({ copyAddressText: e.target.value })}
                placeholder="e.g. Door No. 7-776, Sonia Gandhi Nagar 1st Line, Ongole - 523001"
                className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <p className="text-[11px] text-gray-400 mt-1">
              When guests tap the &quot;Copy address&quot; button on your invitation, this full address is copied to their phone clipboard for pasting into Uber/Ola or Google Maps.
            </p>
          </div>

          {/* Secondary Venue (e.g. Reception) */}
          <div className="pt-3 border-t border-gray-100">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Secondary Venue Note &amp; Map Link <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
            </label>
            <input
              type="text"
              value={data.location.secondaryVenueNote}
              onChange={(e) => updateLoc({ secondaryVenueNote: e.target.value })}
              placeholder="e.g. Reception Venue: Star Convention Hall, Ongole (or paste maps link)"
              className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <span className="text-[11px] text-gray-400">Useful if the reception or dinner is at a different venue</span>
          </div>
        </div>
      )}
    </div>
  );
};
