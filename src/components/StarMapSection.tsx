import React, { useState, useRef, useMemo } from 'react';
import { Compass, Download, Search, Sparkles, Grid3X3, Share2 } from 'lucide-react';
import { DeviceViewMode } from './DeviceViewBar';

interface CatalogStar {
  id: string;
  name: string;
  bayer: string;
  constellation: string;
  raHours: number; // 0 to 24
  decDeg: number; // -90 to +90
  magnitude: number;
  spectral: string;
  tempK: string;
  distanceLy: string;
  color: string;
  bestMonths: string;
  summary: string;
}

interface GuideStar {
  id: string;
  raHours: number;
  decDeg: number;
}

const CATALOG_STARS: CatalogStar[] = [
  {
    id: 'sirius',
    name: 'Sirius',
    bayer: 'α Canis Majoris',
    constellation: 'Canis Major',
    raHours: 6.75,
    decDeg: -16.72,
    magnitude: -1.46,
    spectral: 'A1V + DA2',
    tempK: '9,940 K',
    distanceLy: '8.60 ly',
    color: '#bae6fd',
    bestMonths: 'Dec – Mar',
    summary:
      'Brightest star in Earth’s night sky—a brilliant blue-white binary orbited by Earth-sized white dwarf Sirius B.',
  },
  {
    id: 'canopus',
    name: 'Canopus',
    bayer: 'α Carinae',
    constellation: 'Carina',
    raHours: 6.4,
    decDeg: -52.7,
    magnitude: -0.74,
    spectral: 'A9 II',
    tempK: '7,400 K',
    distanceLy: '310 ly',
    color: '#fef9c3',
    bestMonths: 'Dec – Mar (Southern)',
    summary:
      'Second-brightest star in Earth’s sky, a luminous yellow-white bright giant prized by spacecraft star-trackers for attitude navigation.',
  },
  {
    id: 'alpha-centauri',
    name: 'Alpha Centauri',
    bayer: 'α Centauri AB',
    constellation: 'Centaurus',
    raHours: 14.66,
    decDeg: -60.83,
    magnitude: -0.27,
    spectral: 'G2V + K1V',
    tempK: '5,790 K',
    distanceLy: '4.37 ly',
    color: '#fde047',
    bestMonths: 'Apr – Jul (Southern)',
    summary:
      'Closest stellar system to Earth, paired with red dwarf Proxima Centauri (4.24 ly) which hosts exoplanet Proxima b.',
  },
  {
    id: 'arcturus',
    name: 'Arcturus',
    bayer: 'α Boötis',
    constellation: 'Boötes',
    raHours: 14.26,
    decDeg: 19.18,
    magnitude: -0.05,
    spectral: 'K0 III',
    tempK: '4,286 K',
    distanceLy: '36.7 ly',
    color: '#fdba74',
    bestMonths: 'Mar – Jul',
    summary:
      'Brightest star in the Northern celestial hemisphere—an ancient red-orange giant speeding steeply through the Milky Way disk.',
  },
  {
    id: 'vega',
    name: 'Vega',
    bayer: 'α Lyrae',
    constellation: 'Lyra',
    raHours: 18.62,
    decDeg: 38.78,
    magnitude: 0.03,
    spectral: 'A0 Va',
    tempK: '9,602 K',
    distanceLy: '25.04 ly',
    color: '#bae6fd',
    bestMonths: 'Jun – Oct',
    summary:
      'Cornerstone of the Summer Triangle and traditional zero-magnitude photometric baseline; spins once every 12.5 hours.',
  },
  {
    id: 'capella',
    name: 'Capella',
    bayer: 'α Aurigae',
    constellation: 'Auriga',
    raHours: 5.28,
    decDeg: 46.0,
    magnitude: 0.08,
    spectral: 'G8 III + G0 III',
    tempK: '4,970 K',
    distanceLy: '42.9 ly',
    color: '#fde68a',
    bestMonths: 'Nov – Mar',
    summary:
      'Quadruple star system anchored by two golden giant stars orbiting every 104 days high overhead in northern winter.',
  },
  {
    id: 'rigel',
    name: 'Rigel',
    bayer: 'β Orionis',
    constellation: 'Orion',
    raHours: 5.24,
    decDeg: -8.2,
    magnitude: 0.13,
    spectral: 'B8 Ia',
    tempK: '12,100 K',
    distanceLy: '863 ly',
    color: '#93c5fd',
    bestMonths: 'Nov – Mar',
    summary:
      'Massive blue supergiant radiating 120,000 times our Sun’s luminosity at the western foot of Orion.',
  },
  {
    id: 'procyon',
    name: 'Procyon',
    bayer: 'α Canis Minoris',
    constellation: 'Canis Minor',
    raHours: 7.65,
    decDeg: 5.22,
    magnitude: 0.34,
    spectral: 'F5 IV-V',
    tempK: '6,530 K',
    distanceLy: '11.46 ly',
    color: '#fef08a',
    bestMonths: 'Dec – Apr',
    summary:
      'Nearby yellow-white subgiant forming the Winter Triangle alongside Sirius and Betelgeuse.',
  },
  {
    id: 'betelgeuse',
    name: 'Betelgeuse',
    bayer: 'α Orionis',
    constellation: 'Orion',
    raHours: 5.92,
    decDeg: 7.41,
    magnitude: 0.42,
    spectral: 'M1-2 Ia-ab',
    tempK: '3,600 K',
    distanceLy: '548 ly',
    color: '#fb923c',
    bestMonths: 'Nov – Mar',
    summary:
      'Colossal red supergiant spanning over 760 solar radii on Orion’s shoulder, destined for a future core-collapse supernova.',
  },
  {
    id: 'altair',
    name: 'Altair',
    bayer: 'α Aquilae',
    constellation: 'Aquila',
    raHours: 19.85,
    decDeg: 8.87,
    magnitude: 0.77,
    spectral: 'A7 V',
    tempK: '7,550 K',
    distanceLy: '16.73 ly',
    color: '#e0f2fe',
    bestMonths: 'Jul – Nov',
    summary:
      'Southern vertex of the Summer Triangle; spins so rapidly (8.9 hours) that centrifugal forces flatten its poles by 20%.',
  },
  {
    id: 'aldebaran',
    name: 'Aldebaran',
    bayer: 'α Tauri',
    constellation: 'Taurus',
    raHours: 4.6,
    decDeg: 16.51,
    magnitude: 0.85,
    spectral: 'K5+ III',
    tempK: '3,910 K',
    distanceLy: '65.3 ly',
    color: '#fb923c',
    bestMonths: 'Nov – Mar',
    summary:
      'Fiery orange giant marking the eye of Taurus along the Zodiac ecliptic, lying directly in front of the Hyades cluster.',
  },
  {
    id: 'antares',
    name: 'Antares',
    bayer: 'α Scorpii',
    constellation: 'Scorpius',
    raHours: 16.49,
    decDeg: -26.43,
    magnitude: 0.96,
    spectral: 'M1.5 Iab',
    tempK: '3,660 K',
    distanceLy: '550 ly',
    color: '#f87171',
    bestMonths: 'May – Aug',
    summary:
      'Ruby-red supergiant heart of Scorpius whose name translates to "Rival of Mars" due to its glowing crimson hue.',
  },
  {
    id: 'spica',
    name: 'Spica',
    bayer: 'α Virginis',
    constellation: 'Virgo',
    raHours: 13.42,
    decDeg: -11.16,
    magnitude: 0.97,
    spectral: 'B1 III-IV',
    tempK: '25,300 K',
    distanceLy: '250 ly',
    color: '#93c5fd',
    bestMonths: 'Mar – Jul',
    summary:
      'Blistering hot blue-white spectroscopic binary whose two massive stars whip around each other every 4.01 days.',
  },
  {
    id: 'deneb',
    name: 'Deneb',
    bayer: 'α Cygni',
    constellation: 'Cygnus',
    raHours: 20.69,
    decDeg: 45.28,
    magnitude: 1.25,
    spectral: 'A2 Ia',
    tempK: '8,525 K',
    distanceLy: '2,615 ly',
    color: '#dbeafe',
    bestMonths: 'Jul – Nov',
    summary:
      'Extraordinarily distant blue-white supergiant shining ~196,000 times brighter than our Sun at the tail of Cygnus.',
  },
  {
    id: 'polaris',
    name: 'Polaris',
    bayer: 'α Ursae Minoris',
    constellation: 'Ursa Minor',
    raHours: 2.53,
    decDeg: 89.26,
    magnitude: 1.98,
    spectral: 'F7 Ib',
    tempK: '6,015 K',
    distanceLy: '433 ly',
    color: '#fef08a',
    bestMonths: 'Year-round (North)',
    summary:
      'Earth’s Northern Pole Star and a triple Cepheid supergiant anchored within 0.66° of the North Celestial Pole.',
  },
];

// Secondary asterism nodes for constellation wireframe lines
const GUIDE_NODES: Record<string, GuideStar> = {
  // Orion
  bellatrix: { id: 'bellatrix', raHours: 5.42, decDeg: 6.35 },
  mintaka: { id: 'mintaka', raHours: 5.53, decDeg: -0.3 },
  alnilam: { id: 'alnilam', raHours: 5.6, decDeg: -1.2 },
  alnitak: { id: 'alnitak', raHours: 5.68, decDeg: -1.94 },
  saiph: { id: 'saiph', raHours: 5.8, decDeg: -9.67 },
  // Ursa Major (Big Dipper)
  dubhe: { id: 'dubhe', raHours: 11.06, decDeg: 61.75 },
  merak: { id: 'merak', raHours: 11.03, decDeg: 56.38 },
  phecda: { id: 'phecda', raHours: 11.9, decDeg: 53.69 },
  megrez: { id: 'megrez', raHours: 12.26, decDeg: 57.03 },
  alioth: { id: 'alioth', raHours: 12.9, decDeg: 55.96 },
  alkaid: { id: 'alkaid', raHours: 13.79, decDeg: 49.31 },
  // Ursa Minor (Little Dipper)
  kochab: { id: 'kochab', raHours: 14.85, decDeg: 74.15 },
  pherkad: { id: 'pherkad', raHours: 15.35, decDeg: 71.83 },
  // Cassiopeia W
  caph: { id: 'caph', raHours: 0.15, decDeg: 59.15 },
  schedar: { id: 'schedar', raHours: 0.67, decDeg: 56.54 },
  gammaCas: { id: 'gammaCas', raHours: 0.94, decDeg: 60.72 },
  ruchbah: { id: 'ruchbah', raHours: 1.43, decDeg: 60.24 },
  segin: { id: 'segin', raHours: 1.91, decDeg: 63.67 },
  // Cygnus cross
  sadr: { id: 'sadr', raHours: 20.37, decDeg: 40.26 },
  albireo: { id: 'albireo', raHours: 19.51, decDeg: 27.96 },
  gienahCyg: { id: 'gienahCyg', raHours: 20.77, decDeg: 33.97 },
  fawaris: { id: 'fawaris', raHours: 19.75, decDeg: 45.13 },
  // Crux (Southern Cross)
  acrux: { id: 'acrux', raHours: 12.44, decDeg: -63.1 },
  gacrux: { id: 'gacrux', raHours: 12.52, decDeg: -57.11 },
  mimosa: { id: 'mimosa', raHours: 12.79, decDeg: -59.69 },
  imai: { id: 'imai', raHours: 12.25, decDeg: -58.75 },
};

const CONSTELLATION_SEGMENTS: { name: string; pairs: [string, string][] }[] = [
  {
    name: 'Orion',
    pairs: [
      ['betelgeuse', 'bellatrix'],
      ['betelgeuse', 'alnitak'],
      ['bellatrix', 'mintaka'],
      ['mintaka', 'alnilam'],
      ['alnilam', 'alnitak'],
      ['mintaka', 'rigel'],
      ['alnitak', 'saiph'],
      ['rigel', 'saiph'],
    ],
  },
  {
    name: 'Ursa Major',
    pairs: [
      ['dubhe', 'merak'],
      ['merak', 'phecda'],
      ['phecda', 'megrez'],
      ['megrez', 'dubhe'],
      ['megrez', 'alioth'],
      ['alioth', 'alkaid'],
    ],
  },
  {
    name: 'Ursa Minor',
    pairs: [
      ['polaris', 'kochab'],
      ['kochab', 'pherkad'],
    ],
  },
  {
    name: 'Cassiopeia',
    pairs: [
      ['caph', 'schedar'],
      ['schedar', 'gammaCas'],
      ['gammaCas', 'ruchbah'],
      ['ruchbah', 'segin'],
    ],
  },
  {
    name: 'Cygnus',
    pairs: [
      ['deneb', 'sadr'],
      ['sadr', 'albireo'],
      ['fawaris', 'sadr'],
      ['sadr', 'gienahCyg'],
    ],
  },
  {
    name: 'Crux',
    pairs: [
      ['gacrux', 'acrux'],
      ['imai', 'mimosa'],
    ],
  },
  {
    name: 'Winter Triangle',
    pairs: [
      ['sirius', 'betelgeuse'],
      ['betelgeuse', 'procyon'],
      ['procyon', 'sirius'],
    ],
  },
  {
    name: 'Summer Triangle',
    pairs: [
      ['vega', 'deneb'],
      ['deneb', 'altair'],
      ['altair', 'vega'],
    ],
  },
];

// Deterministic background starfield points (static celestial dots, no motion)
const BACKGROUND_STARS = Array.from({ length: 130 }, (_, idx) => {
  const ra = ((idx * 7.31 + 1.9) % 24);
  const dec = ((idx * 31.7) % 168) - 84;
  const r = idx % 5 === 0 ? 1.45 : idx % 2 === 0 ? 1.05 : 0.75;
  const opacity = 0.25 + ((idx * 13) % 50) / 100;
  return { id: `bg-${idx}`, ra, dec, r, opacity };
});

interface StarMapSectionProps {
  deviceView: DeviceViewMode;
  onStarClick?: (starName: string) => void;
}

const SVG_WIDTH = 960;
const SVG_HEIGHT = 500;
const PAD_X = 48;
const PAD_Y = 34;

export const StarMapSection: React.FC<StarMapSectionProps> = ({
  deviceView,
  onStarClick,
}) => {
  const [hemisphere, setHemisphere] = useState<'all' | 'north' | 'south'>('all');
  const [showConstellations, setShowConstellations] = useState<boolean>(true);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStarId, setSelectedStarId] = useState<string>('sirius');
  const [hoverCoords, setHoverCoords] = useState<{ ra: string; dec: string } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const decBounds = useMemo(() => {
    if (hemisphere === 'north') return { min: -15, max: 90 };
    if (hemisphere === 'south') return { min: -90, max: 15 };
    return { min: -90, max: 90 };
  }, [hemisphere]);

  // East on Left (RA 24h -> 0h left to right), North on Top
  const projectPoint = (raHours: number, decDeg: number) => {
    const plotW = SVG_WIDTH - PAD_X * 2;
    const plotH = SVG_HEIGHT - PAD_Y * 2;
    const x = PAD_X + ((24 - raHours) / 24) * plotW;
    const ratioY = (decBounds.max - decDeg) / (decBounds.max - decBounds.min);
    const y = PAD_Y + ratioY * plotH;
    return { x, y };
  };

  const isInDecView = (decDeg: number) =>
    decDeg >= decBounds.min - 4 && decDeg <= decBounds.max + 4;

  const nodeLookup = useMemo(() => {
    const map: Record<string, { raHours: number; decDeg: number }> = { ...GUIDE_NODES };
    for (const s of CATALOG_STARS) {
      map[s.id] = { raHours: s.raHours, decDeg: s.decDeg };
    }
    return map;
  }, []);

  const filteredStars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_STARS.filter((star) => {
      const inHem = isInDecView(star.decDeg);
      if (!inHem) return false;
      if (!q) return true;
      return (
        star.name.toLowerCase().includes(q) ||
        star.constellation.toLowerCase().includes(q) ||
        star.bayer.toLowerCase().includes(q)
      );
    });
  }, [hemisphere, searchQuery]);

  const selectedStar = useMemo(() => {
    return CATALOG_STARS.find((s) => s.id === selectedStarId) || CATALOG_STARS[0];
  }, [selectedStarId]);

  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * SVG_WIDTH;
    const relY = ((e.clientY - rect.top) / rect.height) * SVG_HEIGHT;

    const plotW = SVG_WIDTH - PAD_X * 2;
    const plotH = SVG_HEIGHT - PAD_Y * 2;
    const raFrac = Math.min(1, Math.max(0, (relX - PAD_X) / plotW));
    const decFrac = Math.min(1, Math.max(0, (relY - PAD_Y) / plotH));

    const raTotalHours = 24 - raFrac * 24;
    const raH = Math.floor(raTotalHours) % 24;
    const raM = Math.floor((raTotalHours - Math.floor(raTotalHours)) * 60);
    const decVal = Math.round(decBounds.max - decFrac * (decBounds.max - decBounds.min));

    setHoverCoords({
      ra: `${String(raH).padStart(2, '0')}h ${String(raM).padStart(2, '0')}m`,
      dec: `${decVal >= 0 ? '+' : ''}${decVal}°`,
    });
  };

  const handleDownloadMapPng = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgRef.current);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1000;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#050811';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `space_ai_star_map_${hemisphere}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const formatRa = (raH: number) => {
    const h = Math.floor(raH);
    const m = Math.round((raH - h) * 60);
    return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`;
  };

  const formatDec = (dec: number) => {
    return `${dec >= 0 ? '+' : ''}${dec.toFixed(1)}°`;
  };

  const eclipticPoints = useMemo(() => {
    const pts: string[] = [];
    for (let ra = 0; ra <= 24; ra += 0.5) {
      const dec = 23.44 * Math.sin((ra / 24) * Math.PI * 2);
      if (isInDecView(dec)) {
        const { x, y } = projectPoint(ra, dec);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
    }
    return pts.join(' ');
  }, [hemisphere]);

  const isPhone = deviceView === 'phone';

  return (
    <section aria-label="Celestial Star Map" className="space-y-5">
      {/* Header & Controls */}
      <div
        className={`flex ${
          isPhone ? 'flex-col items-start' : 'flex-col lg:flex-row lg:items-end'
        } justify-between gap-4 border-b border-slate-800 pb-4`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <Compass className="w-4 h-4" />
            <span>CELESTIAL CARTOGRAPHY · J2000 EQUATORIAL PROJECTION</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-0.5">
            Interactive Star Map
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1">
            Inspect bright stars, constellations, and Right Ascension / Declination coordinates across Earth’s celestial sphere. Tap any star for full telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
            {[
              { id: 'all', label: 'All Sky' },
              { id: 'north', label: 'Northern' },
              { id: 'south', label: 'Southern' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHemisphere(tab.id as 'all' | 'north' | 'south')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  hemisphere === tab.id
                    ? 'bg-cyan-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleDownloadMapPng}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Download Chart</span>
          </button>
        </div>
      </div>

      {/* Filter & Layer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter star or constellation..."
            className="w-full pl-9 pr-3 py-2 min-h-[40px] text-xs sm:text-sm bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowConstellations((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              showConstellations
                ? 'bg-slate-800 border-cyan-500/50 text-cyan-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Constellations</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              showGrid
                ? 'bg-slate-800 border-cyan-500/50 text-cyan-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            <span>RA / Dec Grid</span>
          </button>
        </div>
      </div>

      {/* Main Split Console: SVG Sky Projection + Selected Star Telemetry */}
      <div
        className={`grid gap-5 ${
          isPhone ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3 items-stretch'
        }`}
      >
        {/* Left/Main SVG Celestial Chart */}
        <div
          className={`${
            isPhone ? '' : 'lg:col-span-2'
          } relative rounded-2xl border border-slate-800 bg-[#050811] overflow-hidden shadow-2xl flex flex-col justify-between`}
        >
          {/* Precision Coordinate HUD Bar */}
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/80 bg-[#070b16] text-xs font-mono text-slate-400">
            <span>
              {hemisphere === 'north'
                ? 'NORTHERN HEMISPHERE (-15° to +90°)'
                : hemisphere === 'south'
                ? 'SOUTHERN HEMISPHERE (-90° to +15°)'
                : 'FULL CELESTIAL SPHERE (-90° to +90°)'}
            </span>
            <span className="tabular-nums text-cyan-300">
              {hoverCoords ? `RA ${hoverCoords.ra} · Dec ${hoverCoords.dec}` : 'HOVER TO PROBE'}
            </span>
          </div>

          <div className="relative w-full">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              onMouseMove={handleSvgMouseMove}
              onMouseLeave={() => setHoverCoords(null)}
              className="w-full h-auto block cursor-crosshair select-none"
              role="img"
              aria-label="Interactive Celestial Star Map showing constellations and cataloged bright stars"
            >
              <defs>
                <radialGradient id="skyDomeGlow" cx="50%" cy="50%" r="65%">
                  <stop offset="0%" stopColor="#0f172a" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#040710" stopOpacity="1" />
                </radialGradient>
              </defs>

              <rect width={SVG_WIDTH} height={SVG_HEIGHT} fill="url(#skyDomeGlow)" />

              {/* Coordinate Grid Lines */}
              {showGrid && (
                <g>
                  {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((ra) => {
                    const top = projectPoint(ra, decBounds.max);
                    const bot = projectPoint(ra, decBounds.min);
                    return (
                      <g key={`ra-${ra}`}>
                        <line
                          x1={top.x}
                          y1={top.y}
                          x2={bot.x}
                          y2={bot.y}
                          stroke="#1e293b"
                          strokeWidth="1"
                        />
                        {ra < 24 && (
                          <text
                            x={top.x}
                            y={SVG_HEIGHT - 10}
                            fill="#64748b"
                            fontSize="10"
                            fontFamily="monospace"
                            textAnchor="middle"
                          >
                            {ra}h
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {[-60, -30, 0, 30, 60]
                    .filter((d) => isInDecView(d))
                    .map((dec) => {
                      const left = projectPoint(24, dec);
                      const right = projectPoint(0, dec);
                      const isEquator = dec === 0;
                      return (
                        <g key={`dec-${dec}`}>
                          <line
                            x1={left.x}
                            y1={left.y}
                            x2={right.x}
                            y2={right.y}
                            stroke={isEquator ? '#0e7490' : '#1e293b'}
                            strokeWidth={isEquator ? '1.2' : '1'}
                            strokeDasharray={isEquator ? '5 4' : undefined}
                          />
                          <text
                            x={PAD_X - 8}
                            y={left.y + 3}
                            fill={isEquator ? '#22d3ee' : '#64748b'}
                            fontSize="10"
                            fontFamily="monospace"
                            textAnchor="end"
                          >
                            {dec > 0 ? `+${dec}°` : `${dec}°`}
                          </text>
                        </g>
                      );
                    })}

                  {/* Ecliptic Line */}
                  {eclipticPoints && (
                    <polyline
                      points={eclipticPoints}
                      fill="none"
                      stroke="#b45309"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                      strokeDasharray="3 5"
                    />
                  )}
                </g>
              )}

              {/* Faint Reference Starfield */}
              <g>
                {BACKGROUND_STARS.filter((b) => isInDecView(b.dec)).map((b) => {
                  const pt = projectPoint(b.ra, b.dec);
                  return (
                    <circle
                      key={b.id}
                      cx={pt.x}
                      cy={pt.y}
                      r={b.r}
                      fill="#cbd5e1"
                      opacity={b.opacity}
                    />
                  );
                })}
              </g>

              {/* Constellation Wireframe Lines */}
              {showConstellations && (
                <g>
                  {CONSTELLATION_SEGMENTS.map((constellation) =>
                    constellation.pairs.map(([idA, idB], idx) => {
                      const a = nodeLookup[idA];
                      const b = nodeLookup[idB];
                      if (!a || !b || !isInDecView(a.decDeg) || !isInDecView(b.decDeg)) {
                        return null;
                      }
                      const pA = projectPoint(a.raHours, a.decDeg);
                      const pB = projectPoint(b.raHours, b.decDeg);
                      return (
                        <line
                          key={`${constellation.name}-${idx}`}
                          x1={pA.x}
                          y1={pA.y}
                          x2={pB.x}
                          y2={pB.y}
                          stroke="#38bdf8"
                          strokeOpacity="0.32"
                          strokeWidth="1.15"
                        />
                      );
                    })
                  )}
                </g>
              )}

              {/* Guide Node Dots */}
              {Object.values(GUIDE_NODES)
                .filter((n) => isInDecView(n.decDeg))
                .map((n) => {
                  const pt = projectPoint(n.raHours, n.decDeg);
                  return (
                    <circle
                      key={n.id}
                      cx={pt.x}
                      cy={pt.y}
                      r={2.1}
                      fill="#94a3b8"
                      opacity={0.7}
                    />
                  );
                })}

              {/* Interactive Named Catalog Stars */}
              {filteredStars.map((star) => {
                const pt = projectPoint(star.raHours, star.decDeg);
                const isSelected = star.id === selectedStar.id;
                const radius = Math.max(3.6, 6.2 - Math.max(-1.5, star.magnitude) * 1.1);

                return (
                  <g
                    key={star.id}
                    onClick={() => setSelectedStarId(star.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={radius + 7}
                          fill="none"
                          stroke="#22d3ee"
                          strokeWidth="1.5"
                          strokeDasharray="3 2"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={radius + 11}
                          fill="#22d3ee"
                          fillOpacity="0.09"
                        />
                      </>
                    )}

                    {/* Larger invisible touch target */}
                    <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" />

                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={radius}
                      fill={star.color}
                      stroke={isSelected ? '#22d3ee' : '#020617'}
                      strokeWidth={isSelected ? '1.5' : '1'}
                    />

                    <text
                      x={pt.x + radius + 5}
                      y={pt.y + 4}
                      fill={isSelected ? '#22d3ee' : '#e2e8f0'}
                      fontSize={isSelected ? '12' : '11'}
                      fontWeight={isSelected ? '700' : '500'}
                      fontFamily="sans-serif"
                    >
                      {star.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Chart Legend Footer */}
          <div className="px-4 py-2 border-t border-slate-800/80 bg-[#070b16] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-cyan-500 inline-block" />
                Celestial Equator
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-amber-600 inline-block" />
                Ecliptic Path
              </span>
            </div>
            <span className="font-mono tabular-nums">
              {filteredStars.length} Stars Plotted
            </span>
          </div>
        </div>

        {/* Right Selected Star Telemetry Card */}
        <div className="rounded-2xl border border-slate-800 bg-[#070b14] p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <div className="text-xs font-mono text-cyan-400">
                {selectedStar.constellation.toUpperCase()} · {selectedStar.bayer}
              </div>
              <h3 className="text-xl font-bold text-white mt-0.5">
                {selectedStar.name}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/90">
                <span className="text-[11px] font-mono text-slate-400 block">
                  DISTANCE
                </span>
                <span className="text-sm font-bold font-mono text-cyan-300 tabular-nums">
                  {selectedStar.distanceLy}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/90">
                <span className="text-[11px] font-mono text-slate-400 block">
                  MAGNITUDE
                </span>
                <span className="text-sm font-bold font-mono text-amber-300 tabular-nums">
                  {selectedStar.magnitude > 0 ? `+${selectedStar.magnitude}` : selectedStar.magnitude}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/90">
                <span className="text-[11px] font-mono text-slate-400 block">
                  SPECTRAL
                </span>
                <span className="text-xs font-bold font-mono text-white">
                  {selectedStar.spectral}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/90">
                <span className="text-[11px] font-mono text-slate-400 block">
                  TEMPERATURE
                </span>
                <span className="text-xs font-bold font-mono text-orange-300 tabular-nums">
                  {selectedStar.tempK}
                </span>
              </div>

              <div className="col-span-2 p-2.5 rounded-lg bg-slate-950 border border-slate-800/90 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">
                  COORDINATES (J2000)
                </span>
                <span className="text-xs font-mono text-slate-200 tabular-nums">
                  RA {formatRa(selectedStar.raHours)} · Dec {formatDec(selectedStar.decDeg)}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {selectedStar.summary}
            </p>

            <div className="text-xs text-slate-400 font-mono">
              Best Viewing: <span className="text-slate-200">{selectedStar.bestMonths}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStarClick?.(selectedStar.name)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Analyze {selectedStar.name} in Chat</span>
          </button>
        </div>
      </div>

      {/* Quick Select Star Strip (Touch-Friendly for Phone & Tablet) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filteredStars.map((star) => (
          <button
            key={`chip-${star.id}`}
            type="button"
            onClick={() => setSelectedStarId(star.id)}
            className={`px-3 py-1.5 min-h-[36px] text-xs font-mono rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              star.id === selectedStar.id
                ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 font-semibold'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            {star.name}
          </button>
        ))}
      </div>
    </section>
  );
};
