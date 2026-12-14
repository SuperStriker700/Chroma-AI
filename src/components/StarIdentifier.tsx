import React, { useState } from 'react';
import {
  Telescope,
  Search,
  Upload,
  Sparkles,
  ExternalLink,
  MapPin,
  Layers,
  Compass,
  AlertOctagon,
  Image as ImageIcon,
} from 'lucide-react';
import { MAJOR_STARS, CONSTELLATIONS } from '../data/celestialData';
import { CelestialStar, StarIdentificationResult } from '../types/space';
import { Error403Banner } from './Error403Banner';

interface StarIdentifierProps {
  initialStar?: string;
  onSelectStar?: (starName: string) => void;
}

export const StarIdentifier: React.FC<StarIdentifierProps> = ({
  initialStar = '',
  onSelectStar,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialStar);
  const [selectedStar, setSelectedStar] = useState<CelestialStar | null>(
    MAJOR_STARS[0]
  );
  const [isLoading, setIsLoading] = useState(false);
  const [identificationResult, setIdentificationResult] =
    useState<StarIdentificationResult | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(
    null
  );
  const [error403Data, setError403Data] = useState<{
    query: string;
    message: string;
    googleUrl: string;
  } | null>(null);

  // Handle direct text search or AI identify
  const handleIdentify = async (overrideQuery?: string, imageBase64?: string) => {
    const queryToUse = overrideQuery !== undefined ? overrideQuery : searchQuery;
    if (!queryToUse && !imageBase64) return;

    setIsLoading(true);
    setError403Data(null);

    // First check local catalog for instant response
    if (!imageBase64 && queryToUse) {
      const match = MAJOR_STARS.find(
        (s) =>
          s.name.toLowerCase().includes(queryToUse.toLowerCase()) ||
          s.bayerDesignation.toLowerCase().includes(queryToUse.toLowerCase()) ||
          s.constellation.toLowerCase().includes(queryToUse.toLowerCase())
      );
      if (match) {
        setSelectedStar(match);
      }
    }

    try {
      const res = await fetch('/api/space/identify-star', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryToUse,
          imageBase64: imageBase64 || (uploadedImagePreview ? uploadedImagePreview : undefined),
        }),
      });

      const data: StarIdentificationResult = await res.json();

      if (data.isForbidden || data.statusCode === 403) {
        setError403Data({
          query: queryToUse || 'non-celestial object',
          message:
            data.forbiddenMessage ||
            'Celestial signature not found in stellar catalog or lies outside the orbital space domain.',
          googleUrl:
            data.googleSearchUrl ||
            `https://www.google.com/search?q=${encodeURIComponent(queryToUse || 'space star')}`,
        });
        setIdentificationResult(null);
      } else {
        setIdentificationResult(data);
      }
    } catch (err) {
      console.error('Star identification error:', err);
      setError403Data({
        query: queryToUse || 'unknown object',
        message: 'Object not recognized in celestial database.',
        googleUrl: `https://www.google.com/search?q=${encodeURIComponent(queryToUse || 'astronomy star')}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // File upload handler for night sky photos
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setUploadedImagePreview(base64String);
      handleIdentify(searchQuery || 'Identify celestial objects in image', base64String);
    };
    reader.readAsDataURL(file);
  };

  // Test out-of-scope trigger
  const handleTestOutOfScope = () => {
    const testQuery = 'Best chocolate chip cookies recipe';
    setSearchQuery(testQuery);
    handleIdentify(testQuery);
  };

  return (
    <div className="space-y-8">
      {/* Header and Controls */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Telescope className="w-4 h-4" />
          <span>STELLAR & CONSTELLATION IDENTIFIER</span>
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Identify Stars & Constellations
        </h2>
        <p className="text-slate-300 max-w-2xl text-sm leading-relaxed">
          Search Earth’s night sky catalog or upload an astrophotography capture.
          Chroma AI identifies spectral classes, light-year distances, and orbital
          viewing geometry. Non-celestial inputs trigger an immediate Error 403
          Google diversion.
        </p>
      </div>

      {/* Search & File Upload Bar */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-md space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleIdentify();
          }}
          className="flex flex-col md:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter star or constellation name (e.g. Sirius, Betelgeuse, Pleiades, Orion)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-950/80 border border-slate-700/80 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 font-sans"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg cursor-pointer transition-colors whitespace-nowrap">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Sky Photo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isLoading ? 'Scanning Orbit...' : 'Identify Star'}</span>
            </button>

            <button
              type="button"
              onClick={handleTestOutOfScope}
              title="Test the user brief's Error 403 Google Diversion rule"
              className="px-3 py-2.5 text-xs font-mono text-rose-300 bg-rose-950/40 hover:bg-rose-900/50 border border-rose-800/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Test 403 Out-of-Scope
            </button>
          </div>
        </form>

        {/* Upload preview tag if photo loaded */}
        {uploadedImagePreview && (
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
            <div className="flex items-center gap-2.5">
              <img
                src={uploadedImagePreview}
                alt="Uploaded night sky capture"
                className="w-10 h-10 object-cover rounded border border-slate-700"
              />
              <span className="text-slate-300">
                Night sky image loaded for AI astrometric analysis
              </span>
            </div>
            <button
              type="button"
              onClick={() => setUploadedImagePreview(null)}
              className="text-xs text-rose-400 hover:underline cursor-pointer"
            >
              Remove
            </button>
          </div>
        )}

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 pt-1">
          <span className="text-slate-400 font-mono">STAR REGISTRY PRESETS:</span>
          {['Sirius', 'Betelgeuse', 'Polaris', 'Vega', 'Alpha Centauri', 'Aldebaran'].map(
            (star) => (
              <button
                key={star}
                type="button"
                onClick={() => {
                  setSearchQuery(star);
                  handleIdentify(star);
                }}
                className="px-2.5 py-1 rounded bg-slate-800/60 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer font-mono"
              >
                {star}
              </button>
            )
          )}
        </div>
      </div>

      {/* ERROR 403 Google Diversion Banner if triggered */}
      {error403Data && (
        <Error403Banner
          query={error403Data.query}
          message={error403Data.message}
          googleUrl={error403Data.googleUrl}
          onDismiss={() => setError403Data(null)}
          onTrySample={(sample) => {
            setSearchQuery(sample);
            handleIdentify(sample);
          }}
        />
      )}

      {/* AI Identification Result (if active) */}
      {identificationResult && !error403Data && (
        <div className="p-6 rounded-xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <span>AI ASTROMETRIC MATCH</span>
                <span aria-hidden="true">·</span>
                <span>CONFIRMED CELESTIAL SIGNATURE</span>
              </div>
              <h3 className="text-2xl font-bold text-white pt-1">
                {identificationResult.identifiedName || 'Identified Star'}
              </h3>
              {identificationResult.constellation && (
                <p className="text-sm text-slate-300 font-medium">
                  Constellation: {identificationResult.constellation}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right font-mono">
                <span className="text-xs text-slate-400 block">DISTANCE FROM EARTH</span>
                <span className="text-lg font-bold text-cyan-300 tabular-nums">
                  {identificationResult.distanceLightYears || 'N/A'}
                </span>
              </div>
              <div className="text-right font-mono">
                <span className="text-xs text-slate-400 block">APPARENT MAG</span>
                <span className="text-lg font-bold text-amber-300 tabular-nums">
                  {identificationResult.apparentMagnitude || 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
              <span className="text-slate-400 block mb-1">SPECTRAL CLASS</span>
              <span className="text-white font-semibold text-sm">
                {identificationResult.spectralClass || 'Standard Classification'}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
              <span className="text-slate-400 block mb-1">RIGHT ASCENSION (RA)</span>
              <span className="text-white font-semibold text-sm">
                {identificationResult.celestialCoordinates?.rightAscension || '06h 45m'}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
              <span className="text-slate-400 block mb-1">DECLINATION (DEC)</span>
              <span className="text-white font-semibold text-sm">
                {identificationResult.celestialCoordinates?.declination || '-16° 42′'}
              </span>
            </div>
          </div>

          {identificationResult.scientificSummary && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                SCIENTIFIC PROFILE
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                {identificationResult.scientificSummary}
              </p>
            </div>
          )}

          {identificationResult.visibilityFromEarth && (
            <div className="p-3.5 rounded-lg bg-cyan-950/30 border border-cyan-800/40 text-xs text-cyan-200 leading-relaxed">
              <span className="font-semibold text-cyan-300 mr-2">Earth Observational Geometry:</span>
              {identificationResult.visibilityFromEarth}
            </div>
          )}
        </div>
      )}

      {/* Catalog Star Showcase Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold tracking-tight text-white">
            Major Stars Observed From Earth
          </h3>
          <span className="text-xs font-mono text-slate-400">
            {MAJOR_STARS.length} CATALOGED CELESTIAL OBJECTS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MAJOR_STARS.map((star) => {
            const isCurrent = selectedStar?.id === star.id;
            return (
              <div
                key={star.id}
                onClick={() => {
                  setSelectedStar(star);
                  onSelectStar?.(star.name);
                }}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-cyan-400 bg-slate-900/90 shadow-lg shadow-cyan-950/40'
                    : 'border-slate-800 bg-slate-900/40 hover:bg-slate-900/70 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-base font-bold text-white flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: star.color }}
                      />
                      {star.name}
                    </h4>
                    <span className="text-xs font-mono text-slate-400">
                      {star.bayerDesignation}
                    </span>
                  </div>

                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                    {star.distanceLightYears} ly
                  </span>
                </div>

                <div className="space-y-1 text-xs text-slate-300 my-2">
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Constellation:</span>
                    <span className="text-white">{star.constellation}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Apparent Mag:</span>
                    <span className="text-amber-300 tabular-nums">
                      {star.apparentMagnitude}
                    </span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400">Spectral Type:</span>
                    <span className="text-cyan-200">{star.spectralClass}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 mt-2 pt-2 border-t border-slate-800">
                  {star.loreAndFacts}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
