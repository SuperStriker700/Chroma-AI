import React from 'react';
import { ExternalLink, AlertTriangle, Compass, Search } from 'lucide-react';

interface Error403Props {
  query?: string;
  message?: string;
  googleUrl?: string;
  onDismiss?: () => void;
  onTrySample?: (sample: string) => void;
}

export const Error403Banner: React.FC<Error403Props> = ({
  query = 'astronomy celestial space',
  message,
  googleUrl,
  onDismiss,
  onTrySample,
}) => {
  const targetUrl = googleUrl || `https://www.google.com/search?q=${encodeURIComponent(query)}`;

  const handleOpenGoogle = () => {
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="alert"
      className="relative overflow-hidden rounded-xl border border-rose-500/40 bg-gradient-to-b from-rose-950/40 to-slate-950/80 p-5 sm:p-6 shadow-2xl backdrop-blur-md"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-md bg-rose-500/20 px-2.5 py-1 text-xs font-mono font-bold tracking-wider text-rose-400 border border-rose-500/30">
              <AlertTriangle className="w-3.5 h-3.5" />
              ERROR 403
            </span>
            <span className="text-xs font-mono text-slate-400">
              OUT OF ORBITAL SCOPE
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
            Error 403: Not Found in Earth &amp; Space Registry
          </h3>

          <p className="text-sm leading-relaxed text-slate-300">
            {message ||
              `The inquiry "${query}" falls outside Chroma AI's Earth and cosmic astronomy registry. Use the link below to search Google instead.`}
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 pt-0.5">
            <span>External Search Ready</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-rose-300">HTTP 403 Forbidden</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={handleOpenGoogle}
            className="flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 rounded-lg shadow-lg shadow-rose-950/50 transition-all cursor-pointer whitespace-nowrap"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>Search on Google</span>
            <ExternalLink className="w-4 h-4 ml-1 opacity-80 shrink-0" />
          </button>

          {onTrySample && (
            <button
              type="button"
              onClick={() => onTrySample('Tell me in detail about Earth as seen from space and its magnetosphere')}
              className="flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Ask About Earth &amp; Space</span>
            </button>
          )}

          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="px-4 py-1.5 text-xs font-mono text-slate-400 hover:text-slate-200 text-center transition-colors cursor-pointer"
            >
              Dismiss
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
