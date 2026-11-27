import React from 'react';
import { InvitationData } from '@/types/invitation';
import { Heart, Users } from 'lucide-react';

interface Props {
  data: InvitationData;
  onChange: (updated: Partial<InvitationData>) => void;
}

export const CoupleSection: React.FC<Props> = ({ data, onChange }) => {
  const updateCouple = (fields: Partial<InvitationData['couple']>) => {
    onChange({
      couple: { ...data.couple, ...fields },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
        <Heart className="w-5 h-5 text-rose-600" />
        <h3 className="font-semibold text-gray-900 text-base">Couple &amp; Family Details</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
            Groom&apos;s Name <span className="text-rose-500 font-medium ml-1">* Required</span>
          </label>
          <input
            type="text"
            value={data.couple.groomName}
            onChange={(e) => updateCouple({ groomName: e.target.value })}
            placeholder="e.g. Krupakar"
            className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
            Bride&apos;s Name <span className="text-rose-500 font-medium ml-1">* Required</span>
          </label>
          <input
            type="text"
            value={data.couple.brideName}
            onChange={(e) => updateCouple({ brideName: e.target.value })}
            placeholder="e.g. Kamala Grace"
            className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
          />
        </div>
      </div>

      {/* Parents Toggle */}
      <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-800">
              Include Parents&apos; Names <span className="text-xs text-gray-400 font-normal lowercase ml-1">(optional)</span>
            </span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={data.couple.showParents}
              onChange={(e) => updateCouple({ showParents: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-rose-600"></div>
          </label>
        </div>

        {data.couple.showParents && (
          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs text-gray-700 mb-1 font-semibold">
                Groom&apos;s Parents <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
              </label>
              <input
                type="text"
                value={data.couple.groomParents}
                onChange={(e) => updateCouple({ groomParents: e.target.value })}
                placeholder="e.g. Son of Mr. John & Mrs. Mary"
                className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1 font-semibold">
                Bride&apos;s Parents <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
              </label>
              <input
                type="text"
                value={data.couple.brideParents}
                onChange={(e) => updateCouple({ brideParents: e.target.value })}
                placeholder="e.g. Daughter of Mr. David & Mrs. Sarah"
                className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
          </div>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
          Invitation Statement <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
        </label>
        <textarea
          rows={2}
          value={data.couple.invitationMessage}
          onChange={(e) => updateCouple({ invitationMessage: e.target.value })}
          placeholder="invite you to join them as they are united in marriage..."
          className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none transition"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
          Family Sign-off / Blessing Note <span className="text-gray-400 font-normal lowercase ml-1">(optional)</span>
        </label>
        <input
          type="text"
          value={data.couple.familySignoff}
          onChange={(e) => updateCouple({ familySignoff: e.target.value })}
          placeholder="e.g. With love, the Chiruthoti family"
          className="w-full px-3 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none transition"
        />
      </div>
    </div>
  );
};
