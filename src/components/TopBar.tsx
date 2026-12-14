import React from 'react';
import { Camera } from 'lucide-react';
import { EarthSphereLogo } from './EarthSphereLogo';

interface TopBarProps {
  onNavigateSection?: (sectionId: string) => void;
  onReturnHome?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onNavigateSection,
  onReturnHome,
}) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3 bg-[#04060a]/95 backdrop-blur-md border-b border-slate-800/80">
      {/* Zone 1: Single brand element linking back to Starting Page */}
      <button
        type="button"
        onClick={() => {
          if (onReturnHome) {
            onReturnHome();
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className="flex items-center gap-2 text-base sm:text-lg font-bold tracking-tight text-white hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        title="Return to Chroma AI Start Page"
      >
        <EarthSphereLogo size="sm" />
        <span>Chroma AI</span>
      </button>

      {/* Zone 2: Clean single-line nav links available on phone, tablet & laptop */}
      <nav className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-slate-300 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => onNavigateSection?.('solar-system-section')}
          className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
        >
          Solar System
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection?.('earth-space-section')}
          className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
        >
          Earth &amp; Space
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection?.('star-map-section')}
          className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
        >
          Star Map
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection?.('star-photo-section')}
          className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
        >
          Star Scanner
        </button>
        <button
          type="button"
          onClick={() => onNavigateSection?.('space-chatbot-section')}
          className="hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
        >
          Chroma AI Chat
        </button>
      </nav>

      {/* Zone 3: 1 primary action */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={() => onNavigateSection?.('star-photo-section')}
          className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Camera className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Scan Sky</span>
          <span className="sm:hidden">Scan</span>
        </button>
      </div>
    </header>
  );
};
