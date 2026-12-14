import React from 'react';
import { EarthSphereLogo } from './EarthSphereLogo';
import { DeviceViewMode } from './DeviceViewBar';
import { SPACE_ASSET_URLS } from '../assets/spaceImages';

interface StartingPortalPageProps {
  deviceView: DeviceViewMode;
  onEnter: () => void;
}

const STREAM_IMAGES_ROW_1 = [
  {
    src: SPACE_ASSET_URLS.earthOrbit,
    label: 'Earth in Low Orbit',
  },
  {
    src: SPACE_ASSET_URLS.spaceAuroraOrbit,
    label: 'Aurora Borealis Horizon',
  },
  {
    src: SPACE_ASSET_URLS.milkyWayCore,
    label: 'Milky Way Galactic Core',
  },
  {
    src: SPACE_ASSET_URLS.earthriseLunar,
    label: 'Earthrise Above Moon',
  },
];

const STREAM_IMAGES_ROW_2 = [
  {
    src: SPACE_ASSET_URLS.cosmicNebulaPillars,
    label: 'Deep Space Nebula Pillars',
  },
  {
    src: SPACE_ASSET_URLS.solarCoronaLimb,
    label: 'Orbital Solar Flare',
  },
  {
    src: SPACE_ASSET_URLS.earthSpaceVantage,
    label: 'Earth & Moon Baseline',
  },
  {
    src: SPACE_ASSET_URLS.starfieldConstellations,
    label: 'Stellar Observatory Sky',
  },
];

const AMBIENT_STARS = Array.from({ length: 42 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 23 + 7) % 98}%`,
  top: `${(idx * 37 + 11) % 94}%`,
  size: idx % 4 === 0 ? 3 : 2,
  delay: `${(idx % 7) * 0.45}s`,
}));

export const StartingPortalPage: React.FC<StartingPortalPageProps> = ({
  deviceView,
  onEnter,
}) => {
  const isPhone = deviceView === 'phone';
  const cardWidthClass = isPhone ? 'w-52 h-32' : 'w-72 sm:w-80 h-40 sm:h-48';

  return (
    <section
      aria-label="Chroma AI Starting Page"
      className="relative min-h-[calc(100vh-52px)] bg-[#03050b] overflow-hidden flex flex-col justify-between py-6 sm:py-8"
    >
      {/* Subtle Animated Starfield Layer */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {AMBIENT_STARS.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-white animate-star-pulse"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* Top Row: Smoothly Gliding Space Imagery Stream */}
      <div className="relative z-0 overflow-hidden py-2">
        <div className="flex w-max gap-4 animate-marquee-left">
          {[...STREAM_IMAGES_ROW_1, ...STREAM_IMAGES_ROW_1].map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className={`relative ${cardWidthClass} rounded-xl overflow-hidden border border-slate-800/80 shrink-0 bg-slate-950 shadow-xl`}
            >
              <img
                src={item.src}
                alt={item.label}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-3">
                <span className="text-[11px] font-mono text-cyan-300 truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Center Portal: Compact Spherical Earth Logo */}
      <div className="relative z-10 px-4 py-6 sm:py-8 flex flex-col items-center justify-center text-center">
        <div
          className="relative flex flex-col items-center gap-5 px-7 py-8 sm:px-12 sm:py-10 rounded-3xl border border-slate-800/80 bg-[#040711]/88 backdrop-blur-md shadow-2xl max-w-lg w-full"
        >
          {/* Clickable Earth Logo */}
          <button
            type="button"
            onClick={onEnter}
            aria-label="Enter Chroma AI"
            className="group flex flex-col items-center gap-4 cursor-pointer focus:outline-none"
          >
            <div className="relative flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
              <EarthSphereLogo size="md" />
            </div>

            <div className="space-y-1.5">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white group-hover:text-lime-300 transition-colors">
                Chroma AI
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                Earth in space, interactive star maps, and celestial star identification.
              </p>
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-slate-400">
            <span>Earth &amp; Space</span>
            <span aria-hidden="true">·</span>
            <span>Solar System 3D</span>
            <span aria-hidden="true">·</span>
            <span>Star Map</span>
            <span aria-hidden="true">·</span>
            <span>Photo Star Scanner</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Opposite-Direction Drifting Cosmic Filmstrip */}
      <div className="relative z-0 overflow-hidden py-2">
        <div className="flex w-max gap-4 animate-marquee-right">
          {[...STREAM_IMAGES_ROW_2, ...STREAM_IMAGES_ROW_2].map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className={`relative ${cardWidthClass} rounded-xl overflow-hidden border border-slate-800/80 shrink-0 bg-slate-950 shadow-xl`}
            >
              <img
                src={item.src}
                alt={item.label}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-3">
                <span className="text-[11px] font-mono text-amber-300 truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
