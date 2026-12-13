import React, { useState, useEffect } from 'react';
import {
  Activity,
  Compass,
  Gauge,
  Zap,
  Globe2,
  Radio,
  Search,
  ExternalLink,
  Sliders,
} from 'lucide-react';
import { EARTH_IN_SPACE_METRICS } from '../data/celestialData';
import { Error403Banner } from './Error403Banner';

export const OrbitalTelemetry: React.FC = () => {
  const [telemetry, setTelemetry] = useState<any>(null);
  const [simDistanceAU, setSimDistanceAU] = useState<number>(1.0);
  const [searchQuery, setSearchQuery] = useState('');
  const [error403, setError403] = useState<{ query: string; url: string } | null>(
    null
  );

  useEffect(() => {
    fetch('/api/space/earth-intel')
      .then((res) => res.json())
      .then((data) => setTelemetry(data))
      .catch((err) => console.error('Failed to fetch telemetry:', err));
  }, []);

  // Compute simulated orbital speed based on Vis-Viva equation
  // v = sqrt(GM_sun / r)
  // At 1 AU, v = 29.78 km/s
  const simSpeed = (29.78 / Math.sqrt(simDistanceAU)).toFixed(2);
  const simTransitSeconds = (499.0 * simDistanceAU).toFixed(1);
  const simTransitMinutes = (Number(simTransitSeconds) / 60).toFixed(2);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const validKeywords = [
      'orbit',
      'speed',
      'velocity',
      'earth',
      'sun',
      'magnetosphere',
      'photon',
      'iss',
      'leo',
      'geo',
      'tilt',
      'gravity',
      'van allen',
    ];

    const isMatch = validKeywords.some((k) =>
      searchQuery.toLowerCase().includes(k)
    );

    if (!isMatch) {
      setError403({
        query: searchQuery,
        url: `https://www.google.com/search?q=${encodeURIComponent(searchQuery + ' orbital space physics')}`,
      });
    } else {
      setError403(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Activity className="w-4 h-4" />
          <span>REAL-TIME ORBITAL TELEMETRY</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Earth Orbital Telemetry &amp; Physics
        </h2>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          Dynamic empirical measurements of Earth traversing interplanetary
          space, including solar distance variations, heliocentric velocity, and
          radiation deflection.
        </p>
      </div>

      {/* Query Bar */}
      <form
        onSubmit={handleSearch}
        className="flex gap-2 p-3 rounded-xl border border-slate-800 bg-slate-900/60 max-w-xl"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search orbital parameters (e.g. heliocentric speed, magnetopause)..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-1.5 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
        >
          Verify Parameter
        </button>
      </form>

      {/* Error 403 Google Diversion if triggered */}
      {error403 && (
        <Error403Banner
          query={error403.query}
          googleUrl={error403.url}
          message={`Parameter or subject "${error403.query}" was not found in Earth’s orbital flight dynamics registry. Chroma AI has prepared an immediate Google search diversion.`}
          onDismiss={() => setError403(null)}
        />
      )}

      {/* Live Computed Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-md space-y-2">
          <span className="text-xs font-mono text-slate-400 block uppercase">
            CALCULATED HELIOCENTRIC DISTANCE
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono text-cyan-300 tabular-nums">
              {telemetry?.orbitalTelemetry?.distanceToSunKm || '149,597,870'}
            </span>
            <span className="text-xs font-mono text-slate-400">km</span>
          </div>
          <p className="text-xs text-slate-400 pt-1">
            Current distance between Earth and the center of the Sun along its
            elliptical orbit (eccentricity e = 0.0167).
          </p>
        </div>

        <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-md space-y-2">
          <span className="text-xs font-mono text-slate-400 block uppercase">
            SOLAR PHOTON FLIGHT DURATION
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono text-amber-300 tabular-nums">
              {telemetry?.orbitalTelemetry?.solarTransitTimeSec || '499.0s'}
            </span>
            <span className="text-xs font-mono text-slate-400">
              (~8.32 mins)
            </span>
          </div>
          <p className="text-xs text-slate-400 pt-1">
            Time required for light created at the solar photosphere to travel
            across the vacuum and reach Earth.
          </p>
        </div>

        <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-md space-y-2">
          <span className="text-xs font-mono text-slate-400 block uppercase">
            MAGNETOPAUSE BOW SHOCK
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono text-emerald-300 tabular-nums">
              ~65,000
            </span>
            <span className="text-xs font-mono text-slate-400">km sunward</span>
          </div>
          <p className="text-xs text-slate-400 pt-1">
            Standoff boundary where solar wind supersonic plasma is decelerated
            and deflected by Earth’s magnetic dipole.
          </p>
        </div>
      </div>

      {/* Interactive Orbital Mechanics Simulator */}
      <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-md space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">
              Orbital Mechanics Simulator (Vis-Viva Dynamics)
            </h3>
          </div>
          <span className="text-xs font-mono text-cyan-300">
            SIMULATED SOLAR DISTANCE: {simDistanceAU.toFixed(2)} AU
          </span>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>0.4 AU (Mercury Orbit)</span>
            <span className="text-cyan-300 font-semibold">1.0 AU (Earth Baseline)</span>
            <span>5.2 AU (Jupiter Orbit)</span>
          </div>
          <input
            type="range"
            min="0.3"
            max="5.2"
            step="0.05"
            value={simDistanceAU}
            onChange={(e) => setSimDistanceAU(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer h-2"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-xs font-mono text-slate-400 block mb-1">
              ORBITAL VELOCITY
            </span>
            <span className="text-2xl font-bold font-mono text-white tabular-nums">
              {simSpeed} km/s
            </span>
            <span className="text-xs font-mono text-slate-400 block mt-1">
              Baseline: 29.78 km/s
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-xs font-mono text-slate-400 block mb-1">
              PHOTON TRAVEL TIME
            </span>
            <span className="text-2xl font-bold font-mono text-amber-300 tabular-nums">
              {simTransitMinutes} mins
            </span>
            <span className="text-xs font-mono text-slate-400 block mt-1">
              ({simTransitSeconds} seconds)
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-xs font-mono text-slate-400 block mb-1">
              SOLAR IRRADIANCE SCALING
            </span>
            <span className="text-2xl font-bold font-mono text-emerald-300 tabular-nums">
              {(1361 / (simDistanceAU * simDistanceAU)).toFixed(0)} W/m²
            </span>
            <span className="text-xs font-mono text-slate-400 block mt-1">
              Inverse-square law 1/r²
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
