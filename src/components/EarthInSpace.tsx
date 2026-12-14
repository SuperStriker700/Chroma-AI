import React, { useState } from 'react';
import {
  Globe2,
  Shield,
  Compass,
  Zap,
  Radio,
  Clock,
  Orbit,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import {
  EARTH_IN_SPACE_METRICS,
  EARTH_VANTAGE_POINTS,
} from '../data/celestialData';

interface EarthInSpaceProps {
  onAskAI?: (prompt: string) => void;
  onOpenIdentifier?: () => void;
}

export const EarthInSpace: React.FC<EarthInSpaceProps> = ({
  onAskAI,
  onOpenIdentifier,
}) => {
  const [activeVantage, setActiveVantage] = useState(0);

  const currentVantage = EARTH_VANTAGE_POINTS[activeVantage];

  return (
    <div className="space-y-12">
      {/* Hero Section with Cinematic Generated Asset */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
        <div className="relative h-72 md:h-96 w-full overflow-hidden">
          <img
            src="/src/assets/images/earth_orbit_cinematic_1793961615262.jpg"
            alt="Cinematic orbital view of Earth in space with atmospheric limb"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-90"
            onError={(e) => {
              // Graceful styled fallback container
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Measured contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/60 to-transparent" />

          {/* Hero Content Overlay */}
          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Globe2 className="w-4 h-4" />
              <span>EARTH AND THE COSMOS</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white max-w-2xl text-balance">
              Earth in Space: The Cosmic Vessel
            </h1>
            <p className="text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
              Not merely terrestrial spheres, but an orbital world traveling at
              29.78 km/s through interplanetary vacuum, shielded by magnetic
              deflection fields and bathed in stellar photon streams.
            </p>
          </div>
        </div>
      </div>

      {/* Orbital Telemetry KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md">
          <span className="text-xs font-mono text-slate-400 block mb-1">
            ORBITAL VELOCITY
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-mono text-white tabular-nums">
              {EARTH_IN_SPACE_METRICS.orbitalSpeedKmS}
            </span>
            <span className="text-xs font-mono uppercase text-cyan-400">
              km/s
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400 mt-1 block">
            {EARTH_IN_SPACE_METRICS.orbitalSpeedMph.toLocaleString()} mph
            heliocentric
          </span>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md">
          <span className="text-xs font-mono text-slate-400 block mb-1">
            SOLAR PHOTON TRANSIT
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-mono text-white tabular-nums">
              499.0
            </span>
            <span className="text-xs font-mono uppercase text-amber-400">
              sec
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400 mt-1 block">
            8 mins 19 secs light travel time
          </span>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md">
          <span className="text-xs font-mono text-slate-400 block mb-1">
            AXIAL OBLIQUITY
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-mono text-white tabular-nums">
              {EARTH_IN_SPACE_METRICS.axialTilt}°
            </span>
            <span className="text-xs font-mono uppercase text-cyan-400">
              tilt
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400 mt-1 block">
            Drives planetary seasonal cycles
          </span>
        </div>

        <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md">
          <span className="text-xs font-mono text-slate-400 block mb-1">
            CMB REST FRAME SPEED
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-mono text-white tabular-nums">
              {EARTH_IN_SPACE_METRICS.cmbRestFrameVelocityKmS}
            </span>
            <span className="text-xs font-mono uppercase text-emerald-400">
              km/s
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400 mt-1 block">
            Relative to cosmic background
          </span>
        </div>
      </div>

      {/* Deep Space Vantage Points from Orbit */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Vantage Points of Earth from Space
            </h2>
            <p className="text-xs font-mono text-slate-400">
              OBSERVING THE HOME WORLD ACROSS ALTITUDES & LAGRANGE POINTS
            </p>
          </div>

          {/* Vantage selector buttons */}
          <div className="flex items-center gap-1 overflow-x-auto py-1">
            {EARTH_VANTAGE_POINTS.map((vantage, idx) => (
              <button
                key={vantage.orbit}
                type="button"
                onClick={() => setActiveVantage(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                  activeVantage === idx
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {vantage.station}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Vantage Showcase Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-md">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded bg-slate-800 font-mono text-xs text-cyan-300 font-semibold">
                {currentVantage.orbit}
              </span>
              <span className="text-xs font-mono text-slate-400">
                Altitude: {currentVantage.altitude}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white">
              {currentVantage.station}
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              {currentVantage.perspective}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">ORBITAL SPEED</span>
                <span className="text-white font-semibold">{currentVantage.velocity}</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">ORBITAL PERIOD</span>
                <span className="text-white font-semibold">{currentVantage.period}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  onAskAI?.(
                    `Tell me about how Earth appears from ${currentVantage.station} and the astrophysics of this orbit.`
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Chroma AI About This Vantage</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-800 min-h-[220px]">
            <img
              src="/src/assets/images/earth_space_vantage_1793961615116.jpg"
              alt="High resolution scientific view of Earth and Moon in space"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
              <span className="text-xs font-mono text-slate-200">
                Earth &amp; Moon in celestial perspective (384,400 km baseline)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Planetary Defenses & Cosmic Dynamics Grid */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Planetary Physics &amp; Cosmic Shielding
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">
              The Geomagnetic Shield
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Generated by geodynamo convection in Earth’s liquid iron outer core.
              Extends over 65,000 km sunward, deflecting lethal solar wind ions
              and coronal mass ejections that would otherwise strip planetary
              atmospheres into space (as occurred on ancient Mars).
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Orbit className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Earth-Moon Gravitational Anchor
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The Moon acts as a gravitational stabilizer. Without the Moon’s
              tidal mass, Earth’s axial tilt would chaotically wobble between 0°
              and 85° over millions of years, triggering catastrophic global
              climate instability and extreme polar swings.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">
              Cosmic Velocity in the Milky Way
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              While orbiting the Sun at 29.78 km/s, Earth and the entire Solar
              System are hurtling through the Milky Way at 230 km/s (~828,000
              km/h). It takes roughly 230 million Earth years to complete one
              single galactic orbit (a Cosmic Year).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
