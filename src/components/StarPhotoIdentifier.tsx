import React, { useState, useRef, useEffect } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
  Telescope,
  X,
  Crosshair,
  CheckCircle2,
  Compass,
  Maximize2,
} from 'lucide-react';
import { Error403Banner } from './Error403Banner';
import { LightboxImage } from './ImageLightboxModal';
import { analyzeImageOpticalMetrics } from '../utils/imageSkyAnalyzer';
import { DeviceViewMode } from './DeviceViewBar';
import { SPACE_ASSET_URLS } from '../assets/spaceImages';
import { getCachedStarScan, setCachedStarScan } from '../utils/spaceCache';

interface StarPhotoIdentifierProps {
  deviceView?: DeviceViewMode;
  onAskAboutStar?: (starName: string) => void;
  onImageClick?: (image: LightboxImage) => void;
}

export const StarPhotoIdentifier: React.FC<StarPhotoIdentifierProps> = ({
  deviceView = 'full',
  onAskAboutStar,
  onImageClick,
}) => {
  const isPhone = deviceView === 'phone';
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [error403, setError403] = useState<{
    query: string;
    message: string;
    url: string;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Stop camera stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Attach media stream reliably after <video> mounts
  useEffect(() => {
    if (isCameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [isCameraActive]);

  const startCamera = async () => {
    setError403(null);
    setAnalysisResult(null);
    try {
      let stream: MediaStream;
      try {
        // Automatic phone rear camera preference with graceful fallback for laptops
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }
      streamRef.current = stream;
      setIsCameraActive(true);
    } catch (err: any) {
      console.warn('Camera access unavailable, opening file picker:', err);
      fileInputRef.current?.click();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64 = canvas.toDataURL('image/jpeg', 0.88);

    stopCamera();
    setPhotoPreview(base64);
    analyzePhoto(base64);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPhotoPreview(base64);
      analyzePhoto(base64);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleLoadSamplePhoto = async () => {
    try {
      setIsAnalyzing(true);
      setError403(null);
      setAnalysisResult(null);

      const response = await fetch(SPACE_ASSET_URLS.starfieldConstellations);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPhotoPreview(base64);
        analyzePhoto(base64);
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      console.error('Failed to load sample:', err);
      setIsAnalyzing(false);
    }
  };

  const analyzePhoto = async (base64Image: string, forcedQuery?: string) => {
    const scanNote = forcedQuery || 'night sky stars capture';

    // Smart Local Cache check (Memory -> localStorage): instant 0ms hit
    const cachedScan = getCachedStarScan(base64Image, scanNote);
    if (cachedScan) {
      setIsAnalyzing(false);
      if (cachedScan.isForbidden || cachedScan.statusCode === 403) {
        setAnalysisResult(null);
        setError403({
          query: forcedQuery || 'night sky star photo identification',
          message:
            cachedScan.forbiddenMessage ||
            'Error 403: Forbidden - Celestial Star Signature Not Detected. The photo does not match astronomical star charts.',
          url:
            cachedScan.googleSearchUrl ||
            'https://www.google.com/search?q=astronomy+night+sky+star+charts',
        });
      } else {
        setError403(null);
        setAnalysisResult(cachedScan.data);
      }
      return;
    }

    setIsAnalyzing(true);
    setError403(null);
    setAnalysisResult(null);

    try {
      const imageMetrics = await analyzeImageOpticalMetrics(base64Image);

      const res = await fetch('/api/identify-star', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Image,
          mimeType: 'image/jpeg',
          note: scanNote,
          imageMetrics,
        }),
      });

      const data = await res.json();

      if (data.isForbidden || data.statusCode === 403) {
        const forbiddenMsg =
          data.forbiddenMessage ||
          'Error 403: Forbidden - Celestial Star Signature Not Detected. The photo does not match astronomical star charts.';
        const googleUrl =
          data.googleSearchUrl ||
          'https://www.google.com/search?q=astronomy+night+sky+star+charts';

        setCachedStarScan(base64Image, scanNote, {
          data,
          isForbidden: true,
          statusCode: 403,
          forbiddenMessage: forbiddenMsg,
          googleSearchUrl: googleUrl,
        });

        setError403({
          query: forcedQuery || 'night sky star photo identification',
          message: forbiddenMsg,
          url: googleUrl,
        });
      } else {
        setCachedStarScan(base64Image, scanNote, {
          data,
          isForbidden: false,
          statusCode: 200,
        });
        setAnalysisResult(data);
      }
    } catch (err: any) {
      console.error('Failed to analyze photo:', err);
      setError403({
        query: 'astronomy star charts',
        message:
          'Error 403: Star identification signature could not be verified in orbital registry.',
        url: 'https://www.google.com/search?q=astronomy+star+charts',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section aria-label="Photo Star Identifier" className="space-y-6">
      {/* Header */}
      <div
        className={`flex ${
          isPhone ? 'flex-col' : 'flex-col lg:flex-row lg:items-center'
        } justify-between gap-4 border-b border-slate-800 pb-4`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <Telescope className="w-4 h-4" />
            <span>OPTICAL STELLAR RECOGNITION</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-0.5">
            Photo Star Scanner
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
            Take a sky photo on your phone or laptop camera, or upload an image
            to identify stars, spectral properties, coordinates, and viewing tips.
          </p>
        </div>

        {/* Action Controls (Phone + Laptop Friendly >=44px touch targets) */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={startCamera}
            disabled={isCameraActive || isAnalyzing}
            className="flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer shadow-lg shadow-cyan-950/40 whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            <span>{isCameraActive ? 'Camera Active' : 'Take Photo'}</span>
          </button>

          <label className="flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg cursor-pointer transition-colors whitespace-nowrap">
            <Upload className="w-4 h-4" />
            <span>Upload Photo</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={handleLoadSamplePhoto}
            disabled={isAnalyzing}
            className="px-3.5 py-2.5 min-h-[44px] text-xs font-mono text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            Try Sample Sky
          </button>
        </div>
      </div>

      {/* Live Camera Viewfinder */}
      {isCameraActive && (
        <div className="relative rounded-2xl overflow-hidden border-2 border-cyan-500/50 bg-black aspect-video max-h-[460px] flex items-center justify-center shadow-2xl">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 sm:p-6">
            <div className="flex justify-between items-center text-xs font-mono text-cyan-400">
              <span>OPTICAL RETICLE ACTIVE</span>
              <span className="hidden sm:inline">AIM AT NIGHT SKY / STARS</span>
            </div>

            <div className="self-center flex items-center justify-center relative w-32 h-32 sm:w-36 sm:h-36 border border-cyan-400/40 rounded-full">
              <Crosshair className="w-9 h-9 text-cyan-400 opacity-70" />
            </div>

            <div className="flex justify-between items-center text-xs font-mono text-slate-400">
              <span>AUTO-FOCUS</span>
              <span>PHONE &amp; LAPTOP READY</span>
            </div>
          </div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <button
              type="button"
              onClick={capturePhoto}
              className="flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-full shadow-xl shadow-cyan-400/40 cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-4 h-4" />
              <span>Capture &amp; Identify</span>
            </button>

            <button
              type="button"
              onClick={stopCamera}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white border border-slate-700 cursor-pointer"
              title="Close Viewfinder"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ERROR 403 Google Diversion Alert if triggered */}
      {error403 && (
        <Error403Banner
          query={error403.query}
          message={error403.message}
          googleUrl={error403.url}
          onDismiss={() => setError403(null)}
          onTrySample={handleLoadSamplePhoto}
        />
      )}

      {/* Analysis In Progress */}
      {isAnalyzing && (
        <div className="p-8 rounded-2xl border border-cyan-500/40 bg-slate-950/90 text-center space-y-3">
          <div className="inline-flex p-3 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 animate-pulse">
            <Telescope className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">
            Identifying Stars &amp; Celestial Signature...
          </h3>
          <p className="text-xs font-mono text-cyan-300">
            Resolving coordinates, spectral class, luminosity, and constellation geometry
          </p>
        </div>
      )}

      {/* Identified Star Dossier Display */}
      {analysisResult && !error403 && (
        <div className="rounded-2xl border border-cyan-500/40 bg-[#070b14] p-5 sm:p-6 shadow-2xl backdrop-blur-md space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="flex items-start gap-4">
              {photoPreview && (
                <button
                  type="button"
                  onClick={() =>
                    onImageClick?.({
                      src: photoPreview,
                      title: analysisResult.identifiedName || 'Captured Sky Photo',
                      subtitle: analysisResult.constellation
                        ? `Constellation: ${analysisResult.constellation}`
                        : 'Captured via Chroma AI Photo Scanner',
                      filename: 'space_ai_star_capture.jpg',
                    })
                  }
                  className="group relative w-20 h-20 rounded-xl overflow-hidden border border-cyan-500/50 shrink-0 cursor-pointer"
                  title="Click to view and download photo"
                >
                  <img
                    src={photoPreview}
                    alt="Captured star photo"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Maximize2 className="w-4 h-4 text-white" />
                  </div>
                </button>
              )}

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1 text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded">
                    <CheckCircle2 className="w-3 h-3" />
                    STELLAR MATCH
                  </span>
                  {analysisResult.confidence && (
                    <span className="text-xs font-mono text-cyan-300">
                      Confidence: {analysisResult.confidence}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {analysisResult.identifiedName}
                </h3>
                <p className="text-xs font-mono text-slate-300">
                  {[
                    analysisResult.bayerDesignation,
                    analysisResult.constellation && `Constellation: ${analysisResult.constellation}`,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAskAboutStar?.(analysisResult.identifiedName)}
              className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Deep-Dive in Chat</span>
            </button>
          </div>

          {/* Detailed 8-Metric Physical & Orbital Grid */}
          <div className={`grid gap-3 ${isPhone ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'}`}>
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                DISTANCE FROM EARTH
              </span>
              <span className="text-sm sm:text-base font-bold font-mono text-cyan-300 tabular-nums">
                {analysisResult.distanceLightYears || 'N/A'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                MAGNITUDE (APP / ABS)
              </span>
              <span className="text-sm sm:text-base font-bold font-mono text-amber-300 tabular-nums">
                {analysisResult.apparentMagnitude || 'N/A'}
                {analysisResult.absoluteMagnitude ? ` (${analysisResult.absoluteMagnitude})` : ''}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                SPECTRAL CLASS
              </span>
              <span className="text-sm sm:text-base font-bold font-mono text-white">
                {analysisResult.spectralClass || 'N/A'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                SURFACE TEMP
              </span>
              <span className="text-sm sm:text-base font-bold font-mono text-orange-300 tabular-nums">
                {analysisResult.surfaceTemperature || 'N/A'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                LUMINOSITY
              </span>
              <span className="text-sm sm:text-base font-bold font-mono text-emerald-300 tabular-nums">
                {analysisResult.luminosity || 'N/A'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                MASS &amp; RADIUS
              </span>
              <span className="text-xs sm:text-sm font-bold font-mono text-slate-200 tabular-nums">
                {[analysisResult.massSolar, analysisResult.radiusSolar].filter(Boolean).join(' · ') || 'N/A'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                COORDINATES (RA / DEC)
              </span>
              <span className="text-xs font-mono text-slate-200 block truncate">
                {analysisResult.celestialCoordinates?.rightAscension || 'RA'}{' '}
                {analysisResult.celestialCoordinates?.declination || ''}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-xs font-mono text-slate-400 block mb-1">
                BEST VIEWING
              </span>
              <span className="text-xs sm:text-sm font-bold font-mono text-slate-200">
                {analysisResult.bestViewingMonths || 'Seasonal'}
              </span>
            </div>
          </div>

          {/* Comprehensive Scientific Profile */}
          {analysisResult.scientificSummary && (
            <div className="space-y-2 text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
              <span className="text-xs font-mono text-cyan-400 block uppercase font-semibold">
                Astrophysical Profile &amp; Stellar Evolution
              </span>
              <p className="whitespace-pre-wrap">{analysisResult.scientificSummary}</p>
            </div>
          )}

          {analysisResult.earthComparison && (
            <div className="space-y-1 text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/50 p-4 rounded-xl border border-slate-800">
              <span className="text-xs font-mono text-amber-300 block uppercase font-semibold">
                Comparison to Earth &amp; Our Sun
              </span>
              <p>{analysisResult.earthComparison}</p>
            </div>
          )}

          {analysisResult.notableNeighbors && analysisResult.notableNeighbors.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400 uppercase block">
                Neighboring Celestial Objects in Field
              </span>
              <div className="flex flex-wrap gap-2">
                {analysisResult.notableNeighbors.map((neighbor: string) => (
                  <button
                    key={neighbor}
                    type="button"
                    onClick={() => onAskAboutStar?.(neighbor)}
                    className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-md transition-colors cursor-pointer"
                  >
                    {neighbor}
                  </button>
                ))}
              </div>
            </div>
          )}

          {analysisResult.visibilityFromEarth && (
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-cyan-200 bg-cyan-950/30 p-4 rounded-xl border border-cyan-800/40">
              <Compass className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-cyan-300 mr-2">Earth Observational Guide:</span>
                <span>{analysisResult.visibilityFromEarth}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
