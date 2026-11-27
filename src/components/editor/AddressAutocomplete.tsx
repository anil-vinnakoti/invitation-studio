import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Search, Loader2, ExternalLink, SlidersHorizontal } from 'lucide-react';

export interface AddressResult {
  name: string;
  city: string;
  fullAddress: string;
  query: string;
}

interface GooglePrediction {
  description: string;
  structured_formatting?: {
    main_text?: string;
    secondary_text?: string;
  };
}

interface PhotonFeature {
  properties: {
    name?: string;
    street?: string;
    locality?: string;
    city?: string;
    town?: string;
    district?: string;
    state?: string;
    country?: string;
  };
}

interface Props {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (val: string) => void;
  onSelect: (result: AddressResult) => void;
  optional?: boolean;
  required?: boolean;
}

export const AddressAutocomplete: React.FC<Props> = ({
  label,
  value,
  placeholder = 'Type venue name, door number, street, or PIN code...',
  onChange,
  onSelect,
  optional,
  required,
}) => {
  const [suggestions, setSuggestions] = useState<AddressResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [googleApiKey] = useState('');
  const [showManualFields, setShowManualFields] = useState(false);
  const [doorNo, setDoorNo] = useState('');
  const [streetArea, setStreetArea] = useState('');
  const [cityName, setCityName] = useState('');
  const [pincode, setPincode] = useState('');

  const containerRef = useRef<HTMLDivElement>(null);
  const isFocusedRef = useRef<boolean>(false);
  const hasUserTypedRef = useRef<boolean>(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        isFocusedRef.current = false;
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Multi-tier Address Search (Google Places -> India Post PIN -> Photon / OSM)
  // ONLY triggers when user is actively interacting with this input
  useEffect(() => {
    if (!hasUserTypedRef.current) {
      return;
    }

    const timer = setTimeout(async () => {
      if (!value || value.trim().length < 2) {
        setSuggestions([]);
        setIsOpen(false);
        return;
      }

      setIsLoading(true);
      const results: AddressResult[] = [];
      const trimmedVal = value.trim();

      // 1. Always offer the exact entered address as Option 1 so custom door numbers are never blocked!
      results.push({
        name: trimmedVal,
        city: trimmedVal.split(',').pop()?.trim() || '',
        fullAddress: trimmedVal,
        query: trimmedVal,
      });

      // 2. Google Places Service if API key is provided
      const win = typeof window !== 'undefined' ? (window as unknown as { google?: { maps?: { places?: { AutocompleteService: new () => { getPlacePredictions: (opt: { input: string }, cb: (predictions: GooglePrediction[] | null, status: string) => void) => void } } } } }) : null;
      if (googleApiKey && win?.google?.maps?.places) {
        try {
          const service = new win.google.maps.places.AutocompleteService();
          service.getPlacePredictions(
            { input: trimmedVal },
            (predictions: GooglePrediction[] | null, status: string) => {
              if (status === 'OK' && predictions) {
                const gResults: AddressResult[] = predictions.map((p) => {
                  const mainText = p.structured_formatting?.main_text || p.description;
                  const secondaryText = p.structured_formatting?.secondary_text || '';
                  return {
                    name: mainText,
                    city: secondaryText.split(',')[0]?.trim() || '',
                    fullAddress: p.description,
                    query: p.description,
                  };
                });
                if (isFocusedRef.current) {
                  setSuggestions([results[0], ...gResults]);
                  setIsOpen(true);
                }
                setIsLoading(false);
              }
            }
          );
          return;
        } catch (e) {
          console.warn('Google places error', e);
        }
      }

      // 3. Indian Postal PIN Code Resolver (e.g. 523001 -> Ongole, Prakasam, Andhra Pradesh)
      const pinMatch = trimmedVal.match(/\b([1-9][0-9]{5})\b/);
      if (pinMatch) {
        const pin = pinMatch[1];
        try {
          const pinRes = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
          if (pinRes.ok) {
            const pinData = await pinRes.json();
            if (pinData?.[0]?.Status === 'Success' && pinData[0].PostOffice?.length > 0) {
              const po = pinData[0].PostOffice[0];
              const resolvedCity = po.Block !== 'NA' ? po.Block : (po.District || po.Name);
              const district = po.District;
              const state = po.State;
              const enrichedAddress = `${trimmedVal}, ${resolvedCity}, ${state}`;

              results.push({
                name: `${trimmedVal} (${resolvedCity})`,
                city: resolvedCity,
                fullAddress: enrichedAddress,
                query: `${trimmedVal} ${resolvedCity} ${state}`,
              });

              results.push({
                name: `${resolvedCity}, ${district}`,
                city: resolvedCity,
                fullAddress: `${resolvedCity}, ${district}, ${state} - ${pin}`,
                query: `${resolvedCity} ${district} ${state} ${pin}`,
              });
            }
          }
        } catch (e) {
          console.warn('PIN resolver error', e);
        }
      }

      // 4. Photon Geocoder (Cleaned query without leading door numbers e.g. "7-776,")
      try {
        const cleanQuery = trimmedVal.replace(/^[0-9]+-[0-9]+[A-Za-z]*,?\s*/, '').trim();
        const searchUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(cleanQuery || trimmedVal)}&limit=5`;
        const res = await fetch(searchUrl);
        if (res.ok) {
          const data = await res.json();
          const pResults: AddressResult[] = ((data.features as PhotonFeature[]) || []).map((f) => {
            const p = f.properties;
            const name = p.name || p.street || trimmedVal;
            const parts = [
              p.street,
              p.locality,
              p.city || p.town || p.district,
              p.state,
              p.country,
            ].filter(Boolean);
            const fullAddress = [name, ...parts.filter((part) => part !== name)].join(', ');
            return {
              name: name,
              city: p.city || p.town || p.district || p.state || '',
              fullAddress: fullAddress,
              query: fullAddress,
            };
          });

          // Deduplicate
          pResults.forEach((pr) => {
            if (!results.some((r) => r.fullAddress === pr.fullAddress)) {
              results.push(pr);
            }
          });
        }
      } catch (err) {
        console.warn('Photon geocode error', err);
      }

      // Only display suggestions if user is still focused on this input
      if (isFocusedRef.current) {
        setSuggestions(results);
        setIsOpen(results.length > 0);
      }
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [value, googleApiKey]);

  const handleSelect = (item: AddressResult) => {
    hasUserTypedRef.current = false;
    isFocusedRef.current = false;
    onChange(item.name);
    onSelect(item);
    setIsOpen(false);
    setSuggestions([]);
  };

  // Build combined address from structured boxes
  const handleApplyManualAddress = () => {
    const parts = [doorNo, streetArea, cityName, pincode].filter(Boolean);
    const combined = parts.join(', ');
    if (combined) {
      const result: AddressResult = {
        name: [doorNo, streetArea].filter(Boolean).join(', ') || cityName || combined,
        city: cityName || pincode,
        fullAddress: combined,
        query: combined,
      };
      hasUserTypedRef.current = false;
      isFocusedRef.current = false;
      onChange(result.name);
      onSelect(result);
      setShowManualFields(false);
      setIsOpen(false);
    }
  };

  const googleMapsUrl = value ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}` : '#';

  return (
    <div className="relative space-y-1.5" ref={containerRef}>
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
          {label}
          {required && <span className="text-rose-500 font-medium ml-1">* Required</span>}
          {optional && <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>}
        </label>
        <div className="flex items-center gap-2">
          {value && (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 hover:underline"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Test on Google Maps</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => setShowManualFields(!showManualFields)}
            className="text-[11px] text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-2 py-0.5 rounded"
          >
            <SlidersHorizontal className="w-3 h-3" />
            <span>Door No &amp; PIN</span>
          </button>
        </div>
      </div>

      {/* Manual Door No & PIN Box Helper */}
      {showManualFields && (
        <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-xs space-y-2 animate-in fade-in">
          <div className="font-semibold text-amber-950 flex items-center justify-between">
            <span>Enter Exact Door Number &amp; Address Details</span>
            <span className="text-[10px] text-amber-700 font-normal">Works for any house/shop</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-gray-600 mb-0.5">Door No / Flat / House</label>
              <input
                type="text"
                value={doorNo}
                onChange={(e) => setDoorNo(e.target.value)}
                placeholder="e.g. 7-776"
                className="w-full px-2.5 py-1.5 text-xs border border-amber-300 rounded bg-white text-gray-900"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-600 mb-0.5">Street / Area / Colony</label>
              <input
                type="text"
                value={streetArea}
                onChange={(e) => setStreetArea(e.target.value)}
                placeholder="e.g. Sonia Gandhi Nagar 1st Line"
                className="w-full px-2.5 py-1.5 text-xs border border-amber-300 rounded bg-white text-gray-900"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-600 mb-0.5">City / Town</label>
              <input
                type="text"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
                placeholder="e.g. Ongole"
                className="w-full px-2.5 py-1.5 text-xs border border-amber-300 rounded bg-white text-gray-900"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-600 mb-0.5">PIN / Postal Code</label>
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="e.g. 523001"
                className="w-full px-2.5 py-1.5 text-xs border border-amber-300 rounded bg-white text-gray-900"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowManualFields(false)}
              className="px-2.5 py-1 text-xs text-gray-600 hover:bg-amber-100 rounded"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApplyManualAddress}
              className="px-3 py-1 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded shadow-xs"
            >
              Use This Address
            </button>
          </div>
        </div>
      )}

      {/* Main Autocomplete Input */}
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            hasUserTypedRef.current = true;
            isFocusedRef.current = true;
            onChange(e.target.value);
          }}
          placeholder={placeholder}
          onFocus={() => {
            isFocusedRef.current = true;
            if (hasUserTypedRef.current && suggestions.length > 0) {
              setIsOpen(true);
            }
          }}
          className="w-full pl-9 pr-8 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
        />
        <div className="absolute left-3 top-2.5 text-gray-400">
          <MapPin className="w-4 h-4 text-emerald-600" />
        </div>
        <div className="absolute right-3 top-2.5 text-gray-400">
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
          ) : (
            <Search className="w-3.5 h-3.5" />
          )}
        </div>
      </div>

      {/* Live Suggestions Dropdown - ONLY shown when user actively types and input is focused */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-30 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden max-h-64 overflow-y-auto animate-in fade-in duration-150">
          <div className="px-3 py-1.5 bg-gray-50 border-b border-gray-100 text-[10px] uppercase font-bold tracking-wider text-gray-500 flex items-center justify-between">
            <span>Location Suggestions</span>
            <span className="text-emerald-600 font-semibold">Click to autofill</span>
          </div>
          <div className="divide-y divide-gray-100">
            {suggestions.map((item, idx) => {
              const isExactMatch = idx === 0;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className={`w-full px-3.5 py-2.5 text-left flex items-start gap-2.5 transition text-xs ${
                    isExactMatch ? 'bg-emerald-50/70 hover:bg-emerald-100/70 border-l-4 border-l-emerald-600' : 'hover:bg-gray-50'
                  }`}
                >
                  <MapPin className={`w-4 h-4 shrink-0 mt-0.5 ${isExactMatch ? 'text-emerald-700' : 'text-gray-400'}`} />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-gray-900 flex items-center gap-1.5">
                      <span>{item.name}</span>
                      {isExactMatch && (
                        <span className="text-[9px] font-bold uppercase tracking-wider bg-emerald-600 text-white px-1.5 py-0.2 rounded">
                          Exact Match
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-gray-500 truncate mt-0.5">{item.fullAddress}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
