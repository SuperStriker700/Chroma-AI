import React from 'react';
import { Download, Maximize2 } from 'lucide-react';
import { LightboxImage } from './ImageLightboxModal';
import { DeviceViewMode } from './DeviceViewBar';
import { SPACE_ASSET_URLS } from '../assets/spaceImages';

interface EarthSpaceSectionProps {
  deviceView?: DeviceViewMode;
  onStarClick?: (starName: string) => void;
  onImageClick?: (image: LightboxImage) => void;
}

const SPACE_IMAGES = {
  earthOrbit: {
    src: SPACE_ASSET_URLS.earthOrbit,
    title: 'Earth in Low Orbit',
    subtitle: 'Curved atmospheric limb glowing against deep space',
    filename: 'space_ai_earth_orbit.jpg',
  },
  earthMoon: {
    src: SPACE_ASSET_URLS.earthSpaceVantage,
    title: 'Earth & Moon in the Cosmos',
    subtitle: 'Planetary blue marble perspective across the lunar orbital baseline',
    filename: 'space_ai_earth_and_moon.jpg',
  },
  observatory: {
    src: SPACE_ASSET_URLS.starfieldConstellations,
    title: 'Stellar Observatory & Milky Way',
    subtitle: 'Deep space starry sky night view with celestial constellations',
    filename: 'space_ai_stellar_observatory.jpg',
  },
};

const DRIFTING_GALLERY: LightboxImage[] = [
  {
    src: SPACE_ASSET_URLS.spaceAuroraOrbit,
    title: 'Aurora Borealis from Orbit',
    subtitle: 'Green auroral curtains glowing along Earth’s upper atmosphere',
    filename: 'space_ai_aurora_orbit.jpg',
  },
  {
    src: SPACE_ASSET_URLS.milkyWayCore,
    title: 'Milky Way Galactic Core',
    subtitle: 'Dense stellar nurseries and cosmic dust lanes of our home galaxy',
    filename: 'space_ai_milky_way_core.jpg',
  },
  {
    src: SPACE_ASSET_URLS.earthriseLunar,
    title: 'Earthrise Over the Moon',
    subtitle: 'Planet Earth suspended above the cratered lunar horizon',
    filename: 'space_ai_earthrise_moon.jpg',
  },
  {
    src: SPACE_ASSET_URLS.cosmicNebulaPillars,
    title: 'Star-Forming Nebula Pillars',
    subtitle: 'Deep-space stellar nursery illuminated by ultraviolet starlight',
    filename: 'space_ai_nebula_pillars.jpg',
  },
  {
    src: SPACE_ASSET_URLS.solarCoronaLimb,
    title: 'Orbital Sunrise & Solar Corona',
    subtitle: 'Sunlight skimming Earth’s razor-thin cobalt atmospheric limb',
    filename: 'space_ai_orbital_sunrise.jpg',
  },
  SPACE_IMAGES.earthOrbit,
  SPACE_IMAGES.earthMoon,
  SPACE_IMAGES.observatory,
];

export const EarthSpaceSection: React.FC<EarthSpaceSectionProps> = ({
  deviceView = 'full',
  onStarClick,
  onImageClick,
}) => {
  const isPhone = deviceView === 'phone';
  const triggerDownload = async (
    e: React.MouseEvent,
    img: LightboxImage
  ) => {
    e.stopPropagation();
    try {
      const response = await fetch(img.src);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = img.filename || 'space_ai_image.jpg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      const a = document.createElement('a');
      a.href = img.src;
      a.download = img.filename || 'space_ai_image.jpg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <section className="space-y-6">
      {/* Animated Continuous Space Imagery Strip */}
      <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#050811] py-2.5">
        <div className="flex w-max gap-3 px-3 animate-marquee-left-slow hover:[animation-play-state:paused]">
          {[...DRIFTING_GALLERY, ...DRIFTING_GALLERY].map((item, idx) => (
            <button
              key={`strip-${idx}`}
              type="button"
              onClick={() => onImageClick?.(item)}
              className="group relative w-44 sm:w-52 h-24 sm:h-28 rounded-lg overflow-hidden border border-slate-800 hover:border-cyan-400/70 shrink-0 cursor-pointer transition-colors"
              title={`View & download ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2">
                <span className="text-[11px] font-mono text-slate-200 truncate">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Cinematic Main Banner Featuring Earth in Orbit */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onImageClick?.(SPACE_IMAGES.earthOrbit)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onImageClick?.(SPACE_IMAGES.earthOrbit);
          }
        }}
        className="group relative rounded-2xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 bg-[#080b14] shadow-2xl cursor-pointer transition-colors"
      >
        <div className="relative h-64 sm:h-80 md:h-[360px] w-full overflow-hidden">
          <img
            src={SPACE_IMAGES.earthOrbit.src}
            alt="Cinematic orbital view of Earth in space with atmospheric limb"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center brightness-95 group-hover:scale-[1.02] transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04060a] via-[#04060a]/55 to-transparent" />

          {/* Top-right View & Download Action Controls */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950/80 border border-slate-700/80 text-xs font-medium text-slate-200 backdrop-blur-md">
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">View</span>
            </span>
            <button
              type="button"
              onClick={(e) => triggerDownload(e, SPACE_IMAGES.earthOrbit)}
              aria-label="Download Earth in Low Orbit image"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950/80 hover:bg-cyan-400 hover:text-slate-950 border border-slate-700/80 text-xs font-medium text-slate-200 backdrop-blur-md transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </button>
          </div>

          {/* Text Content */}
          <div className="absolute bottom-6 left-6 right-6 space-y-2 max-w-2xl">
            <div className="text-xs font-mono text-cyan-400">
              SPACE AI · EARTH &amp; CELESTIAL HORIZON
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
              Earth and Space
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Exploring Earth beyond terrestrial spheres — a living blue marble
              floating in the silence of deep space, gazing outward into the
              stellar constellations.
            </p>
          </div>
        </div>
      </div>

      {/* Two Companion Cards Showcasing Generated Space Assets */}
      <div className={`grid gap-6 ${isPhone ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
        {/* Card 1: Earth and Moon in Deep Space */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-md overflow-hidden flex flex-col justify-between">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onImageClick?.(SPACE_IMAGES.earthMoon)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onImageClick?.(SPACE_IMAGES.earthMoon);
              }
            }}
            className="group relative h-48 sm:h-52 w-full overflow-hidden cursor-pointer"
          >
            <img
              src={SPACE_IMAGES.earthMoon.src}
              alt="High resolution scientific view of Earth and Moon in space"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/80 border border-slate-700/80 text-cyan-400 backdrop-blur-md">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <button
                type="button"
                onClick={(e) => triggerDownload(e, SPACE_IMAGES.earthMoon)}
                aria-label="Download Earth and Moon image"
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/80 hover:bg-cyan-400 hover:text-slate-950 border border-slate-700/80 text-slate-200 backdrop-blur-md transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-3 pointer-events-none">
              <span className="text-xs font-mono text-cyan-300">
                EARTH &amp; MOON IN THE COSMOS
              </span>
            </div>
          </div>
          <div className="p-4 space-y-2">
            <h3 className="text-base font-bold text-white">
              The Cosmic Vantage
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Viewed from space, Earth reveals its true identity as an oasis in the
              celestial void. Click any image to view full-screen or download, and
              ask Chroma AI below about Earth from orbit, the Moon, or deep space.
            </p>
          </div>
        </div>

        {/* Card 2: Starfield & Night Sky Observatory */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-md overflow-hidden flex flex-col justify-between">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onImageClick?.(SPACE_IMAGES.observatory)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onImageClick?.(SPACE_IMAGES.observatory);
              }
            }}
            className="group relative h-48 sm:h-52 w-full overflow-hidden cursor-pointer"
          >
            <img
              src={SPACE_IMAGES.observatory.src}
              alt="Deep space starry sky view with constellations"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/80 border border-slate-700/80 text-amber-300 backdrop-blur-md">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <button
                type="button"
                onClick={(e) => triggerDownload(e, SPACE_IMAGES.observatory)}
                aria-label="Download Stellar Observatory image"
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/80 hover:bg-cyan-400 hover:text-slate-950 border border-slate-700/80 text-slate-200 backdrop-blur-md transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-3 pointer-events-none">
              <span className="text-xs font-mono text-amber-300">
                STELLAR OBSERVATORY &amp; STAR IDENTIFIER
              </span>
            </div>
          </div>
          <div className="p-4 space-y-2">
            <h3 className="text-base font-bold text-white flex items-center justify-between">
              <span>Star Identifier</span>
              <span className="text-xs font-mono font-normal text-slate-400">
                88 IAU Constellations
              </span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Identify any star or constellation visible from Earth. Tap a
              celestial preset below or use your camera on the chat:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['Sirius', 'Polaris', 'Betelgeuse', 'Rigel', 'Vega', 'Alpha Centauri'].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => onStarClick?.(star)}
                  className="px-2.5 py-1.5 text-xs font-mono bg-slate-800/90 hover:bg-cyan-950 hover:text-cyan-300 border border-slate-700/80 rounded transition-colors cursor-pointer text-slate-300"
                >
                  {star}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
