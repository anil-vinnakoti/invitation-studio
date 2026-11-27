import React, { useState } from 'react';
import { X, ExternalLink, Download, Check, Globe, ShieldCheck } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPackage: () => void;
}

export const VercelGuideModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onDownloadPackage,
}) => {
  const [downloadDone, setDownloadDone] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    onDownloadPackage();
    setDownloadDone(true);
  };

  const steps = [
    {
      num: 1,
      title: 'Download Your Wedding Invitation Folder',
      desc: 'First, save your customized invitation to your computer. It comes ready inside a zip folder.',
      action: (
        <button
          type="button"
          onClick={handleDownload}
          className={`mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition ${
            downloadDone
              ? 'bg-emerald-600 text-white'
              : 'bg-rose-600 hover:bg-rose-700 text-white'
          }`}
        >
          {downloadDone ? (
            <>
              <Check className="w-4 h-4" />
              <span>Downloaded! Download Again?</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download Invitation Folder (.zip)</span>
            </>
          )}
        </button>
      ),
    },
    {
      num: 2,
      title: 'Open the Hosting Page (Vercel)',
      desc: 'Click the button below to open the website host. Sign in with your Google account in 5 seconds.',
      action: (
        <a
          href="https://vercel.com/new"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-black hover:bg-zinc-800 text-white rounded-xl text-xs font-semibold shadow-xs transition"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open Host (Vercel) in New Tab</span>
        </a>
      ),
    },
    {
      num: 3,
      title: 'Unzip & Drag the Folder Onto the Screen',
      desc: 'Double-click the downloaded zip file to open the folder. Then simply drag that folder onto the Vercel page and click "Upload". Your website is created instantly!',
      badge: 'Takes 10 Seconds',
    },
    {
      num: 4,
      title: 'Pick Your Personal Link to Share',
      desc: 'Go to Settings > Domains in Vercel to choose a clean link for guests (for example: priya-and-rohit.vercel.app). Copy and send it on WhatsApp!',
      badge: 'No Watermarks',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-linear-to-r from-rose-50 via-white to-amber-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center shadow-sm">
              <Globe className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 text-base">Host on Web</h2>
              <p className="text-xs text-gray-500">Simple 4-step guide to get your wedding link online</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Benefits banner */}
        <div className="px-6 py-2.5 bg-emerald-50/70 border-b border-emerald-100 flex items-center gap-3 text-xs text-emerald-800">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            <strong>Clean &amp; Watermark-Free:</strong> Your guests will see only your wedding invitation with <strong>no ads, no badges, and no branding</strong>.
          </span>
        </div>

        {/* Steps List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {steps.map((st) => (
            <div
              key={st.num}
              className="flex items-start gap-3.5 p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-gray-200 transition shadow-xs"
            >
              <div className="w-7 h-7 rounded-full bg-black text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {st.num}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-sm text-gray-900">{st.title}</h4>
                  {st.badge && (
                    <span className="text-[11px] font-medium text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                      {st.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{st.desc}</p>
                {st.action}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <span>Works on any mobile phone or computer.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-900 hover:bg-black text-white font-medium rounded-xl transition"
          >
            Got it, Let&apos;s Host It!
          </button>
        </div>
      </div>
    </div>
  );
};
