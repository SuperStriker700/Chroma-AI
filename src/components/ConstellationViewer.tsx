import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  Search,
  Sparkles,
  Info,
  ExternalLink,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import { CONSTELLATIONS, MAJOR_STARS } from '../data/celestialData';
import { Constellation, CelestialStar } from '../types/space';
import { Error403Banner } from './Error403Banner';

interface ConstellationViewerProps {
  onSelectStar?: (starName: string) => void;
}

export const ConstellationViewer: React.FC<ConstellationViewerProps> = ({
  onSelectStar,
}) => {
  const [filterHemisphere, setFilterHemisphere] = useState<string>('All');
  const [selectedConstellation, setSelectedConstellation] =
    useState<Constellation>(CONSTELLATIONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error403, setError403] = useState<{ query: string; url: string } | null>(
    null
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Filter constellations
  const filteredConstellations = CONSTELLATIONS.filter((c) => {
    const matchHemisphere =
      filterHemisphere === 'All' || c.hemisphere === filterHemisphere;
    const matchQuery =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.latinName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.englishMeaning.toLowerCase().includes(searchQuery.toLowerCase());
    return matchHemisphere && matchQuery;
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // Check if matches any constellation or star
    const foundC = CONSTELLATIONS.find((c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const foundS = MAJOR_STARS.find((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (foundC) {
      setSelectedConstellation(foundC);
      setError403(null);
    } else if (foundS) {
      onSelectStar?.(foundS.name);
      setError403(null);
    } else {
      // Not found or out of scope -> Trigger Error 403 Google Diversion
      setError403({
        query: searchQuery,
        url: `https://www.google.com/search?q=${encodeURIComponent(searchQuery + ' astronomy constellation star')}`,
      });
    }
  };

  // Draw procedural celestial dome on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    const height = (canvas.height = 420);

    ctx.fillStyle = '#05070d';
    ctx.fillRect(0, 0, width, height);

    // Grid lines for celestial coordinates (Right Ascension & Declination)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;

    for (let x = 40; x < width; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 40; y < height; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Celestial Equator line
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw background stars
    const seed = 12345;
    const starCount = 350;
    for (let i = 0; i < starCount; i++) {
      const sx = ((i * 137.5) % width);
      const sy = ((i * 293.7 + (i * i) * 0.1) % height);
      const size = (i % 5 === 0 ? 2 : 1) + (i % 11 === 0 ? 1 : 0);
      const alpha = 0.3 + (i % 7) * 0.1;

      ctx.fillStyle = i % 8 === 0 ? '#93c5fd' : i % 13 === 0 ? '#fef08a' : '#ffffff';
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(sx, sy, size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Draw active constellation figure connecting lines
    const cx = width / 2;
    const cy = height / 2;

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();

    // Thematic constellation node patterns based on selected constellation
    const nodes = [
      { x: cx - 80, y: cy - 70, label: selectedConstellation.stars[0] || 'Alpha' },
      { x: cx + 70, y: cy - 80, label: selectedConstellation.stars[1] || 'Beta' },
      { x: cx - 20, y: cy - 10, label: selectedConstellation.stars[2] || 'Gamma' },
      { x: cx + 10, y: cy + 60, label: selectedConstellation.stars[3] || 'Delta' },
      { x: cx - 70, y: cy + 80, label: selectedConstellation.stars[4] || 'Epsilon' },
    ];

    ctx.moveTo(nodes[0].x, nodes[0].y);
    ctx.lineTo(nodes[1].x, nodes[1].y);
    ctx.lineTo(nodes[2].x, nodes[2].y);
    ctx.lineTo(nodes[3].x, nodes[3].y);
    ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.lineTo(nodes[0].x, nodes[0].y);
    ctx.stroke();

    // Draw glowing star nodes
    nodes.forEach((node) => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.beginPath();
      ctx.arc(node.x, node.y, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '10px monospace';
      ctx.fillText(node.label, node.x + 8, node.y - 4);
    });

    // Label watermark
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = '12px monospace';
    ctx.fillText(`CELESTIAL CARTOGRAPHY // ${selectedConstellation.name.toUpperCase()}`, 16, 26);
    ctx.fillText(`HEMISPHERE: ${selectedConstellation.hemisphere.toUpperCase()}`, 16, 42);
  }, [selectedConstellation]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Compass className="w-4 h-4" />
          <span>CELESTIAL SPHERE &amp; CONSTELLATION CARTOGRAPHY</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white">
          The Celestial Dome
        </h2>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          The 88 official IAU constellations mapped as viewed from Earth.
          Examine star asterisms, right ascension coordinates, and celestial
          equator alignments.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md">
        {/* Hemisphere Segmented Control */}
        <div className="flex items-center gap-1 p-1 bg-slate-950/80 rounded-lg border border-slate-800 self-start sm:self-auto">
          {['All', 'Northern', 'Southern', 'Equatorial'].map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setFilterHemisphere(h)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                filterHemisphere === h
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {h}
            </button>
          ))}
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search constellation or star..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950/80 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </form>
      </div>

      {/* Error 403 Google Diversion if triggered */}
      {error403 && (
        <Error403Banner
          query={error403.query}
          googleUrl={error403.url}
          message={`Constellation or celestial pattern "${error403.query}" was not found in the official 88 IAU constellations. Chroma AI has prepared an immediate Google search diversion.`}
          onDismiss={() => setError403(null)}
        />
      )}

      {/* Main Cartography Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Canvas Map */}
        <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-slate-800 bg-[#05070d] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-cyan-300">
              INTERACTIVE CELESTIAL PROJECTION
            </span>
            <span className="text-xs font-mono text-slate-400">
              88 IAU CONSTELLATION GRID
            </span>
          </div>

          <div className="w-full rounded-xl overflow-hidden border border-slate-800/80">
            <canvas ref={canvasRef} className="w-full block" />
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-3">
            <span>Projection: Equatorial &amp; Polar Coordinates</span>
            <span>Scale: Apparent Magnitudes 1 to 6</span>
          </div>
        </div>

        {/* Right: Selected Constellation Dossier */}
        <div className="lg:col-span-4 p-6 rounded-2xl border border-slate-800 bg-slate-900/60 backdrop-blur-md space-y-5">
          <div className="space-y-1 border-b border-slate-800 pb-4">
            <span className="text-xs font-mono text-cyan-400">
              {selectedConstellation.hemisphere.toUpperCase()} CELESTIAL HEMISPHERE
            </span>
            <h3 className="text-2xl font-bold text-white">
              {selectedConstellation.name}
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              {selectedConstellation.latinName} · &quot;{selectedConstellation.englishMeaning}&quot;
            </p>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {selectedConstellation.description}
          </p>

          <div className="space-y-2 text-xs font-mono">
            <div className="flex justify-between p-2 rounded bg-slate-950/70 border border-slate-800">
              <span className="text-slate-400">Brightest Star:</span>
              <span className="text-amber-300 font-semibold">
                {selectedConstellation.brightestStar}
              </span>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-950/70 border border-slate-800">
              <span className="text-slate-400">Optimal Viewing:</span>
              <span className="text-white">
                {selectedConstellation.bestMonth}
              </span>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-950/70 border border-slate-800">
              <span className="text-slate-400">Celestial Area:</span>
              <span className="text-cyan-300 tabular-nums">
                {selectedConstellation.areaSqDeg} sq deg
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <span className="text-xs font-mono text-slate-400 block uppercase">
              Key Associated Stars
            </span>
            <div className="flex flex-wrap gap-1.5">
              {selectedConstellation.stars.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSelectStar?.(s)}
                  className="px-2.5 py-1 text-xs font-mono bg-slate-800 hover:bg-cyan-950 hover:text-cyan-300 border border-slate-700 rounded transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Constellation Selector Carousel / Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold tracking-tight text-white uppercase font-mono">
          Explore Constellations ({filteredConstellations.length})
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {filteredConstellations.map((c) => {
            const isCurrent = selectedConstellation.id === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedConstellation(c)}
                className={`p-3 text-left rounded-xl border transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-cyan-400 bg-slate-900 text-white shadow-md shadow-cyan-950/50'
                    : 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
              >
                <span className="text-xs font-mono text-cyan-400 block">
                  {c.hemisphere}
                </span>
                <span className="text-sm font-bold text-white block">
                  {c.name}
                </span>
                <span className="text-xs text-slate-400 font-mono truncate block">
                  {c.brightestStar}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
