import React, { useState, useRef, useEffect } from 'react';
import { Globe2, Maximize2, Minimize2, RotateCw, Layers } from 'lucide-react';
import { DeviceViewMode } from './DeviceViewBar';

interface SolarSystemScopeSectionProps {
  deviceView?: DeviceViewMode;
}

const SOLAR_SYSTEM_EMBED_URL = 'https://www.solarsystemscope.com/iframe';

export const SolarSystemScopeSection: React.FC<SolarSystemScopeSectionProps> = ({
  deviceView = 'full',
}) => {
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    if (isLoaded) return;
    const timer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [isLoaded, reloadKey]);

  const handleReload = () => {
    setIsLoaded(false);
    setReloadKey((prev) => prev + 1);
  };

  const handleToggleFullscreen = async () => {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted in nested sandboxed iframes; ignore gracefully
    }
  };

  const isPhone = deviceView === 'phone';
  const iframeHeightClass = isFullscreen
    ? 'h-full'
    : isPhone
    ? 'h-[500px]'
    : 'h-[76vh] min-h-[560px] max-h-[860px]';

  return (
    <section aria-label="Solar System Scope 3D Model" className="space-y-4">
      {/* Section Header & Viewport Controls */}
      <div
        className={`flex ${
          isPhone ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-end'
        } justify-between gap-4 border-b border-slate-800 pb-4`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <Globe2 className="w-4 h-4" />
            <span>SOLAR SYSTEM SCOPE · 3D INTERACTIVE MODEL</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-0.5">
            Solar System Scope
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1">
            Interactive 3D Solar System and night sky model—orbit planets, inspect moons, and explore constellations without external page clutter.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReload}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title="Reload Solar System Scope"
          >
            <RotateCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Reload</span>
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
            )}
            <span>{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {/* Embedded Viewport Frame */}
      <div
        ref={stageRef}
        className={`relative rounded-2xl border border-slate-800 bg-[#050811] overflow-hidden shadow-2xl flex flex-col ${
          isFullscreen ? 'w-screen h-screen rounded-none border-0' : ''
        }`}
      >
        {/* Top Precision Console Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-slate-800/80 bg-[#070b16] text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            <Layers className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">solarsystemscope.com/iframe</span>
          </div>
          <span className="text-slate-300 whitespace-nowrap shrink-0">
            {isLoaded ? 'Interactive Ready' : 'Loading Model...'}
          </span>
        </div>

        {/* Iframe Container */}
        <div className={`relative w-full ${isFullscreen ? 'flex-1' : iframeHeightClass} bg-[#03050a]`}>
          {!isLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#040710]/90 px-6 text-center pointer-events-none">
              <div className="w-8 h-8 rounded-full border-2 border-slate-700 border-t-cyan-400 animate-spin" />
              <p className="text-xs sm:text-sm font-mono text-slate-300">
                Loading Solar System Scope 3D model...
              </p>
            </div>
          )}

          <iframe
            key={reloadKey}
            src={SOLAR_SYSTEM_EMBED_URL}
            title="Solar System Scope 3D Interactive Model"
            onLoad={() => setIsLoaded(true)}
            allow="fullscreen; autoplay; accelerometer; gyroscope"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="w-full h-full border-0 block bg-[#03050a]"
          />
        </div>

        {/* Clean Footer Attribution Bar */}
        <div className="px-4 py-2 border-t border-slate-800/80 bg-[#070b16] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>Click Start inside the viewport · Drag to orbit · Scroll to zoom</span>
          <span className="font-mono text-slate-500">solarsystemscope.com</span>
        </div>
      </div>
    </section>
  );
};
