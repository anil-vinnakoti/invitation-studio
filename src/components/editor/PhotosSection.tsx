import React, { useRef, useState } from 'react';
import { InvitationData, GalleryPhoto } from '@/types/invitation';
import { optimizeImage } from '@/lib/imageOptimizer';
import { getNumberedPhotoPlaceholder } from '@/lib/placeholders';
import { Image as ImageIcon, Upload, ArrowUp, ArrowDown, Trash2, Loader2, Plus, Info } from 'lucide-react';

interface Props {
  data: InvitationData;
  onChange: (updated: Partial<InvitationData>) => void;
}

export const PhotosSection: React.FC<Props> = ({ data, onChange }) => {
  const [isCompressing, setIsCompressing] = useState(false);
  const heroFileRef = useRef<HTMLInputElement>(null);
  const galleryFilesRef = useRef<HTMLInputElement>(null);
  const singleSlotFileRef = useRef<HTMLInputElement>(null);
  const [targetSlotIndex, setTargetSlotIndex] = useState<number | null>(null);

  // Hero photo upload
  const handleHeroUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsCompressing(true);
    try {
      const dataUri = await optimizeImage(file, 800, 1000, 0.85);
      onChange({
        heroPhoto: { enabled: true, url: dataUri },
      });
    } catch (err) {
      console.error('Failed to optimize hero photo', err);
    } finally {
      setIsCompressing(false);
      e.target.value = '';
    }
  };

  // Replace photo at a specific slot
  const handleSingleSlotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || targetSlotIndex === null) return;
    setIsCompressing(true);
    try {
      const dataUri = await optimizeImage(file, 900, 1200, 0.82);
      const updated = [...data.story.photos];
      updated[targetSlotIndex] = {
        ...updated[targetSlotIndex],
        url: dataUri,
        alt: file.name.replace(/\.[^/.]+$/, ''),
      };
      onChange({
        story: { ...data.story, photos: updated },
      });
    } catch (err) {
      console.error('Failed to replace photo', err);
    } finally {
      setIsCompressing(false);
      setTargetSlotIndex(null);
      e.target.value = '';
    }
  };

  // Add multiple new gallery photos
  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setIsCompressing(true);
    try {
      const newPhotos: GalleryPhoto[] = [];
      const currentCount = data.story.photos.length;
      const maxAllowed = 10;
      const slotsRemaining = maxAllowed - currentCount;

      const toProcess = Math.min(files.length, Math.max(0, slotsRemaining));
      for (let i = 0; i < toProcess; i++) {
        const file = files[i];
        const dataUri = await optimizeImage(file, 900, 1200, 0.82);
        newPhotos.push({
          id: `photo-${Date.now()}-${i}`,
          url: dataUri,
          caption: `Moment ${currentCount + i + 1}`,
          alt: file.name.replace(/\.[^/.]+$/, ''),
        });
      }

      onChange({
        story: {
          ...data.story,
          photos: [...data.story.photos, ...newPhotos],
        },
      });
    } catch (err) {
      console.error('Failed to optimize gallery photos', err);
    } finally {
      setIsCompressing(false);
      e.target.value = '';
    }
  };

  // Add empty placeholder slot
  const addPlaceholderSlot = () => {
    if (data.story.photos.length >= 10) return;
    const nextNum = data.story.photos.length + 1;
    const newPhoto: GalleryPhoto = {
      id: `photo-${Date.now()}`,
      url: getNumberedPhotoPlaceholder(nextNum, data.theme.primary, data.theme.accent),
      caption: `Moment ${nextNum}`,
      alt: `Photo ${nextNum}`,
    };
    onChange({
      story: { ...data.story, photos: [...data.story.photos, newPhoto] },
    });
  };

  // Reorder photos
  const movePhoto = (fromIndex: number, direction: 'up' | 'down') => {
    const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1;
    if (toIndex < 0 || toIndex >= data.story.photos.length) return;
    const reordered = [...data.story.photos];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);
    onChange({
      story: { ...data.story, photos: reordered },
    });
  };

  // Remove photo
  const removePhoto = (index: number) => {
    const updated = data.story.photos.filter((_, i) => i !== index);
    onChange({
      story: { ...data.story, photos: updated },
    });
  };

  // Update caption
  const updateCaption = (index: number, caption: string) => {
    const updated = [...data.story.photos];
    updated[index] = { ...updated[index], caption };
    onChange({
      story: { ...data.story, photos: updated },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
        <ImageIcon className="w-5 h-5 text-purple-600" />
        <div>
          <h3 className="font-semibold text-gray-900 text-base">Photos &amp; Story Gallery</h3>
          <span className="text-xs text-gray-400 font-normal">(Optional section)</span>
        </div>
      </div>

      {/* Helpful Guidance Note */}
      <div className="p-3.5 bg-indigo-50/70 border border-indigo-200/80 rounded-xl flex items-start gap-3 text-xs text-indigo-900">
        <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">How Photos Work:</p>
          <p className="text-indigo-800 leading-relaxed">
            You can add <strong>up to 10 photos</strong> for your story (we recommend <strong>3 to 6 photos</strong> for the best mobile experience). You can reorder their appearance anytime. The numbers below show the slot order.
          </p>
        </div>
      </div>

      {isCompressing && (
        <div className="p-3 bg-purple-50 text-purple-700 text-xs rounded-xl flex items-center gap-2 border border-purple-200 animate-pulse">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Auto-optimizing photos for lightweight mobile loading...</span>
        </div>
      )}

      {/* Hidden file input for replacing single slot */}
      <input
        ref={singleSlotFileRef}
        type="file"
        accept="image/*"
        onChange={handleSingleSlotUpload}
        className="hidden"
      />

      {/* Hero Cover Photo */}
      <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
              <span>Couple Header Portrait</span>
              <span className="text-xs font-normal text-gray-400 lowercase">(optional)</span>
            </div>
            <div className="text-xs text-gray-500">Arch-shaped photo at the top of the invitation</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={data.heroPhoto.enabled}
              onChange={(e) =>
                onChange({
                  heroPhoto: { ...data.heroPhoto, enabled: e.target.checked },
                })
              }
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>

        {data.heroPhoto.enabled && (
          <div className="flex items-center gap-4 pt-2">
            {data.heroPhoto.url ? (
              <img
                src={data.heroPhoto.url}
                alt="Couple Portrait"
                className="w-16 h-20 object-cover rounded-lg border-2 border-amber-500 shadow-sm"
              />
            ) : (
              <div className="w-16 h-20 bg-purple-100/60 border border-purple-200 rounded-lg flex flex-col items-center justify-center text-center p-1 text-purple-700">
                <ImageIcon className="w-5 h-5 text-purple-500 mb-1" />
                <span className="text-[10px] font-semibold">Header</span>
              </div>
            )}
            <div>
              <button
                type="button"
                onClick={() => heroFileRef.current?.click()}
                className="px-3 py-1.5 text-xs font-semibold bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 rounded-lg inline-flex items-center gap-1.5 shadow-xs transition"
              >
                <Upload className="w-3.5 h-3.5 text-purple-600" />
                {data.heroPhoto.url ? 'Replace Photo' : 'Upload Portrait Photo'}
              </button>
              <input
                ref={heroFileRef}
                type="file"
                accept="image/*"
                onChange={handleHeroUpload}
                className="hidden"
              />
              <div className="text-[11px] text-gray-500 mt-1">Portrait orientation looks best.</div>
            </div>
          </div>
        )}
      </div>

      {/* Story Gallery */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
              <span>Story Photo Carousel</span>
              <span className="text-xs font-normal text-gray-400 lowercase">(optional)</span>
            </div>
            <div className="text-xs text-gray-500">
              Polaroid cards guests swipe through ({data.story.photos.length}/10 slots used)
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={data.story.enabled}
              onChange={(e) =>
                onChange({
                  story: { ...data.story, enabled: e.target.checked },
                })
              }
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>

        {data.story.enabled && (
          <>
            {/* Upload Zone */}
            <div
              onClick={() => galleryFilesRef.current?.click()}
              className="border-2 border-dashed border-gray-300 hover:border-purple-500 rounded-xl p-4 text-center cursor-pointer bg-white transition hover:bg-purple-50/20"
            >
              <Upload className="w-6 h-6 text-purple-600 mx-auto mb-1" />
              <div className="text-xs font-semibold text-gray-800">
                Click to upload your wedding photos (Up to 10)
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5">
                Upload multiple photos at once. They will be auto-optimized for smooth mobile loading.
              </div>
              <input
                ref={galleryFilesRef}
                type="file"
                multiple
                accept="image/*"
                onChange={handleGalleryUpload}
                className="hidden"
              />
            </div>

            {/* Photo Slots List with Explicit Numbers & Reordering */}
            <div className="space-y-2.5">
              {data.story.photos.map((p, idx) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl shadow-xs"
                >
                  {/* Slot Number Badge */}
                  <div className="flex flex-col items-center justify-center shrink-0 w-12">
                    <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center mb-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-gray-400">
                      Photo {idx + 1}
                    </span>
                  </div>

                  {/* Thumbnail / Upload Trigger */}
                  <div className="relative group shrink-0">
                    <img
                      src={p.url || getNumberedPhotoPlaceholder(idx + 1, data.theme.primary, data.theme.accent)}
                      alt={p.caption}
                      className="w-14 h-18 object-cover rounded-md border border-gray-200 bg-gray-50"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setTargetSlotIndex(idx);
                        singleSlotFileRef.current?.click();
                      }}
                      className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center rounded-md transition text-[10px] font-semibold"
                    >
                      <Upload className="w-3.5 h-3.5 mb-0.5" />
                      Replace
                    </button>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[10px] uppercase font-bold text-gray-500">
                        Caption <span className="font-normal lowercase text-gray-400">(optional)</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setTargetSlotIndex(idx);
                          singleSlotFileRef.current?.click();
                        }}
                        className="text-[11px] text-purple-600 hover:text-purple-700 font-medium"
                      >
                        Upload photo for Slot {idx + 1}
                      </button>
                    </div>
                    <input
                      type="text"
                      value={p.caption}
                      onChange={(e) => updateCaption(idx, e.target.value)}
                      placeholder={`e.g. Moment ${idx + 1}`}
                      className="w-full text-xs font-medium text-gray-900 bg-white border border-gray-200 hover:border-gray-300 focus:border-purple-500 rounded-md px-2.5 py-1.5 outline-none font-serif italic"
                    />
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => movePhoto(idx, 'up')}
                      title="Move photo earlier in order"
                      className="p-1.5 text-gray-500 hover:text-purple-600 disabled:opacity-30 disabled:hover:text-gray-500 transition rounded-lg hover:bg-gray-100"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.story.photos.length - 1}
                      onClick={() => movePhoto(idx, 'down')}
                      title="Move photo later in order"
                      className="p-1.5 text-gray-500 hover:text-purple-600 disabled:opacity-30 disabled:hover:text-gray-500 transition rounded-lg hover:bg-gray-100"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      title="Remove this slot"
                      className="p-1.5 text-gray-400 hover:text-rose-600 transition rounded-lg hover:bg-gray-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {data.story.photos.length < 10 && (
              <button
                type="button"
                onClick={addPlaceholderSlot}
                className="w-full py-2.5 border border-dashed border-gray-300 hover:border-purple-500 text-purple-600 hover:bg-purple-50/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add Another Photo Slot (Slot {data.story.photos.length + 1})</span>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};
