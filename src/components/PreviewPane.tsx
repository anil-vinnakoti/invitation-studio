import React, { useRef, useState, useEffect } from 'react';
import { Smartphone, Monitor, RotateCw, ExternalLink } from 'lucide-react';

interface Props {
  compiledHtml: string;
}

export const PreviewPane: React.FC<Props> = ({ compiledHtml }) => {
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'desktop'>('mobile');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Auto-calculate scale so the phone frame fits inside the container without scroll
  useEffect(() => {
    if (deviceMode !== 'mobile') return;

    const updateScale = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      if (clientWidth === 0 || clientHeight === 0) return;

      const targetW = 340;
      const targetH = 680;
      const padW = 16;
      const padH = 16;

      const scaleW = (clientWidth - padW) / targetW;
      const scaleH = (clientHeight - padH) / targetH;
      const calculated = Math.min(scaleW, scaleH);

      // Clamp between 0.30 and 1.05
      setScale(Math.max(0.3, Math.min(calculated, 1.05)));
    };

    updateScale();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      ro = new ResizeObserver(updateScale);
      ro.observe(containerRef.current);
    }

    window.addEventListener('resize', updateScale);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [deviceMode]);

  const handleRefresh = () => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = compiledHtml;
    }
  };

  const handleOpenNewTab = () => {
    const blob = new Blob([compiledHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 text-white rounded-none md:rounded-2xl overflow-hidden border-0 md:border border-slate-800/80 shadow-none md:shadow-2xl">
      {/* Top Preview Bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-slate-950/80 border-b border-slate-800 text-xs shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1 bg-slate-800/80 p-0.5 sm:p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setDeviceMode('mobile')}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition ${
                deviceMode === 'mobile'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">Mobile Phone</span>
              <span className="xs:hidden sm:hidden">Phone</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceMode('desktop')}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium transition ${
                deviceMode === 'desktop'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">Full Screen</span>
              <span className="xs:hidden sm:hidden">Full</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            title="Reload Preview"
            className="p-1 sm:p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleOpenNewTab}
            title="Open in new browser tab"
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Test in New Tab</span>
            <span className="sm:hidden">New Tab</span>
          </button>
        </div>
      </div>

      {/* Frame Container - Strictly overflow-hidden, no scrollbars allowed */}
      <div
        ref={containerRef}
        className="flex-1 w-full h-full overflow-hidden flex items-center justify-center p-2 bg-radial from-slate-900 to-slate-950 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {deviceMode === 'mobile' ? (
          // Scaled smartphone mock container to fit parent without overflow
          <div
            className="flex items-center justify-center shrink-0 transition-transform duration-150 ease-out"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
            }}
          >
            <div className="relative w-[340px] h-[680px] bg-black rounded-[48px] p-3 shadow-2xl border-4 border-slate-700/80 ring-1 ring-white/10 flex flex-col shrink-0">
              {/* Dynamic Island / Speaker */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-slate-900 ml-auto mr-2"></div>
              </div>

              {/* Screen */}
              <div className="w-full h-full rounded-[38px] overflow-hidden bg-white relative">
                <iframe
                  ref={iframeRef}
                  srcDoc={compiledHtml}
                  title="Mobile Invitation Preview"
                  className="w-full h-full border-0 select-none overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-modals"
                />
              </div>
              {/* Home indicator bar */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full pointer-events-none"></div>
            </div>
          </div>
        ) : (
          // Full Screen View
          <div className="w-full h-full bg-white rounded-xl overflow-hidden shadow-lg border border-slate-800">
            <iframe
              ref={iframeRef}
              srcDoc={compiledHtml}
              title="Full Invitation Preview"
              className="w-full h-full border-0 overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              sandbox="allow-scripts allow-same-origin allow-popups allow-modals"
            />
          </div>
        )}
      </div>

      <div className="hidden md:block py-1.5 px-4 bg-slate-950 text-center text-[11px] text-slate-400 border-t border-slate-800/80 shrink-0">
        💡 <span className="text-slate-300 font-medium">Interactive Demo:</span> Tap the cover to open, swipe cards, or pull the scroll tassel!
      </div>
    </div>
  );
};
