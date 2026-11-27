import React from 'react';
import { InvitationData, WeddingEvent } from '@/types/invitation';
import { Calendar, Plus, Trash2, Clock, MapPin, CheckCircle2 } from 'lucide-react';

interface Props {
  data: InvitationData;
  onChange: (updated: Partial<InvitationData>) => void;
}

export const EventsSection: React.FC<Props> = ({ data, onChange }) => {
  const updateEvent = (index: number, fields: Partial<WeddingEvent>) => {
    const updated = [...data.events];
    updated[index] = { ...updated[index], ...fields };
    onChange({ events: updated });
  };

  const addEvent = () => {
    const newEvent: WeddingEvent = {
      id: `event-${Date.now()}`,
      enabled: true,
      title: 'Reception / Party',
      date: '2027-02-14',
      time: '07:00 PM',
      venue: 'Grand Ballroom',
      city: 'City Center',
      mapQuery: 'Grand Ballroom City Center',
      isMainCountdown: false,
    };
    onChange({ events: [...data.events, newEvent] });
  };

  const removeEvent = (index: number) => {
    if (data.events.length <= 1) return;
    const updated = data.events.filter((_, i) => i !== index);
    if (!updated.some((e) => e.isMainCountdown)) {
      updated[0].isMainCountdown = true;
    }
    onChange({ events: updated });
  };

  const setMainCountdown = (index: number) => {
    const updated = data.events.map((evt, i) => ({
      ...evt,
      isMainCountdown: i === index,
    }));
    onChange({ events: updated });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-2 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900 text-base">Events, Dates &amp; Calendar</h3>
        </div>
        <button
          type="button"
          onClick={addEvent}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Event
        </button>
      </div>

      <p className="text-xs text-gray-500">
        Add ceremonies, receptions, or parties. Select which event sets the live countdown timer on the scroll.
      </p>

      <div className="space-y-4">
        {data.events.map((evt, idx) => (
          <div
            key={evt.id}
            className={`p-4 rounded-xl border transition-all ${
              evt.enabled
                ? 'bg-white border-gray-200 shadow-sm'
                : 'bg-gray-50 border-gray-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold flex items-center justify-center">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={evt.title}
                  onChange={(e) => updateEvent(idx, { title: e.target.value })}
                  className="font-semibold text-sm text-gray-900 bg-white border-b border-transparent hover:border-gray-300 focus:border-indigo-500 outline-none px-1 py-0.5"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  title="Use this event for live countdown and calendar save"
                  onClick={() => setMainCountdown(idx)}
                  className={`text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 transition ${
                    evt.isMainCountdown
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'text-gray-500 hover:text-gray-800 bg-gray-100'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {evt.isMainCountdown ? 'Countdown Target' : 'Set as Countdown'}
                </button>

                {data.events.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeEvent(idx)}
                    className="p-1 text-gray-400 hover:text-rose-600 transition"
                    title="Remove event"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-gray-700 mb-1 font-semibold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Date <span className="text-rose-500 font-medium ml-0.5">* Required</span>
                  </label>
                  <input
                    type="date"
                    value={evt.date}
                    onChange={(e) => updateEvent(idx, { date: e.target.value })}
                    className="w-full px-2.5 py-1.5 text-xs font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-1 font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" /> Time <span className="text-gray-400 font-normal lowercase ml-0.5">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={evt.time}
                    onChange={(e) => updateEvent(idx, { time: e.target.value })}
                    placeholder="e.g. 10:30 AM"
                    className="w-full px-2.5 py-1.5 text-xs font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>

              {/* Clean Venue / Hall Name input for the event card */}
              <div>
                <label className="block text-gray-700 mb-1 font-semibold flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600" /> Venue / Hall Name <span className="text-rose-500 font-medium ml-0.5">* Required</span>
                  </span>
                  <span className="text-[11px] text-gray-400 font-normal lowercase">shown on event card</span>
                </label>
                <input
                  type="text"
                  value={evt.venue}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateEvent(idx, { venue: val });
                    // Keep main venue in sync if user updates the primary countdown event
                    if (evt.isMainCountdown && (!data.location.mainVenue || data.location.mainVenue === 'Grand Palace Convention Hall')) {
                      onChange({
                        location: {
                          ...data.location,
                          mainVenue: val,
                        },
                      });
                    }
                  }}
                  placeholder="e.g. Grand Palace Convention Hall or St. Mary's Cathedral"
                  className="w-full px-3 py-2 text-xs font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-gray-700 mb-1 font-semibold">
                    City / Area <span className="text-gray-400 font-normal lowercase ml-0.5">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={evt.city}
                    onChange={(e) => updateEvent(idx, { city: e.target.value })}
                    placeholder="e.g. Ongole or Bangalore"
                    className="w-full px-2.5 py-1.5 text-xs font-medium text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>

                <div className="flex items-center text-[11px] text-gray-600 bg-slate-50 p-2 rounded-lg border border-gray-200">
                  <span>📍 Interactive Google Maps, directions &amp; address copy are configured in <strong>Location &amp; Map</strong>.</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
