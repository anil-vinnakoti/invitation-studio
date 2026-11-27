import React from 'react';
import { InvitationData } from '@/types/invitation';
import { Music, MessageCircle, Phone } from 'lucide-react';

interface Props {
  data: InvitationData;
  onChange: (updated: Partial<InvitationData>) => void;
}

export const MusicAndRsvpSection: React.FC<Props> = ({ data, onChange }) => {
  const updateMusic = (fields: Partial<InvitationData['music']>) => {
    onChange({ music: { ...data.music, ...fields } });
  };

  const updateRsvp = (fields: Partial<InvitationData['rsvp']>) => {
    onChange({ rsvp: { ...data.rsvp, ...fields } });
  };

  return (
    <div className="space-y-6">
      {/* Wedding Song / Music */}
      <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
        <div className="flex items-center justify-between pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Music className="w-5 h-5 text-pink-600" />
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">Wedding Song / Audio</h3>
              <span className="text-xs text-gray-400 font-normal">(Optional feature)</span>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={data.music.enabled}
              onChange={(e) => updateMusic({ enabled: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-pink-600"></div>
          </label>
        </div>

        {data.music.enabled && (
          <div className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Button Label <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
              </label>
              <input
                type="text"
                value={data.music.title}
                onChange={(e) => updateMusic({ title: e.target.value })}
                placeholder="e.g. Our song"
                className="w-full px-3 py-1.5 text-xs font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                YouTube or Spotify Link <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
              </label>
              <input
                type="url"
                value={data.music.url}
                onChange={(e) => updateMusic({ url: e.target.value })}
                placeholder="https://youtu.be/..."
                className="w-full px-3 py-1.5 text-xs font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 outline-none bg-white"
              />
              <p className="text-[11px] text-gray-500 mt-1">
                Guests can tap the button in your photo gallery to listen to your couple soundtrack.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* WhatsApp RSVP */}
      <div className="space-y-3 p-4 bg-emerald-50/50 rounded-xl border border-emerald-200">
        <div className="flex items-center justify-between pb-2 border-b border-emerald-200/60">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">WhatsApp RSVP Button</h3>
              <span className="text-xs text-gray-400 font-normal">(Optional feature)</span>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={data.rsvp.enabled}
              onChange={(e) => updateRsvp({ enabled: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
          </label>
        </div>

        {data.rsvp.enabled && (
          <div className="space-y-3 pt-1 text-xs">
            <div>
              <label className="block font-semibold text-gray-700 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                WhatsApp Phone Number (with Country Code) <span className="text-rose-500 font-medium ml-1">* Required for RSVP</span>
              </label>
              <input
                type="text"
                value={data.rsvp.phoneNumber}
                onChange={(e) => updateRsvp({ phoneNumber: e.target.value })}
                placeholder="e.g. 919876543210 (include country code without + or -)"
                className="w-full px-3 py-1.5 text-xs font-mono font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
              />
              <p className="text-[11px] text-gray-500 mt-1">
                Example: For India +91, write <code>919876543210</code>. For US +1, write <code>12345678900</code>.
              </p>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Pre-filled Guest Message <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
              </label>
              <input
                type="text"
                value={data.rsvp.message}
                onChange={(e) => updateRsvp({ message: e.target.value })}
                placeholder="Hi! I will be attending the wedding."
                className="w-full px-3 py-1.5 text-xs font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1">
                Button Text <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
              </label>
              <input
                type="text"
                value={data.rsvp.buttonText}
                onChange={(e) => updateRsvp({ buttonText: e.target.value })}
                placeholder="RSVP via WhatsApp"
                className="w-full px-3 py-1.5 text-xs font-medium text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
