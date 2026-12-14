import React, { useState, useRef } from 'react';
import { TopBar } from './components/TopBar';
import { DeviceViewBar, DeviceViewMode } from './components/DeviceViewBar';
import { StartingPortalPage } from './components/StartingPortalPage';
import { EarthSpaceSection } from './components/EarthSpaceSection';
import { SolarSystemScopeSection } from './components/SolarSystemScopeSection';
import { StarMapSection } from './components/StarMapSection';
import { StarPhotoIdentifier } from './components/StarPhotoIdentifier';
import { SpaceChatbot } from './components/SpaceChatbot';
import { ImageLightboxModal, LightboxImage } from './components/ImageLightboxModal';

export default function App() {
  const [hasEnteredMainApp, setHasEnteredMainApp] = useState<boolean>(false);
  const [chatbotPrompt, setChatbotPrompt] = useState<string>('');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [deviceView, setDeviceView] = useState<DeviceViewMode>('full');
  const frameRef = useRef<HTMLDivElement | null>(null);

  const handleEnterMainApp = () => {
    setHasEnteredMainApp(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnHome = () => {
    setHasEnteredMainApp(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStarClick = (starName: string) => {
    setChatbotPrompt(starName);
    const chatbotElement = document.getElementById('space-chatbot-section');
    if (chatbotElement) {
      chatbotElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    if (!hasEnteredMainApp) {
      setHasEnteredMainApp(true);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const frameWrapperClass =
    deviceView === 'phone'
      ? 'max-w-[390px] mx-auto w-full my-4 rounded-2xl border border-slate-700/90 bg-[#04060a] shadow-2xl overflow-hidden'
      : deviceView === 'tablet'
      ? 'max-w-[768px] mx-auto w-full my-4 rounded-2xl border border-slate-700/90 bg-[#04060a] shadow-2xl overflow-hidden'
      : 'w-full';

  return (
    <div className="min-h-screen bg-[#030509] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Main Top Navigation appears inside workspace (clean start page shows Device View Bar + Starting Portal) */}
      {hasEnteredMainApp && (
        <TopBar
          onNavigateSection={handleNavigateSection}
          onReturnHome={handleReturnHome}
        />
      )}

      {/* Compact Device Viewport Switcher Bar (Phone / Tablet / Full) */}
      <DeviceViewBar deviceView={deviceView} onChange={setDeviceView} />

      {/* Viewport Frame (Full, Tablet 768px, or Phone 390px) */}
      <div ref={frameRef} className={`flex-1 flex flex-col ${frameWrapperClass}`}>
        {!hasEnteredMainApp ? (
          <StartingPortalPage
            deviceView={deviceView}
            onEnter={handleEnterMainApp}
          />
        ) : (
          <>
            {/* 1. Full-Width Embedded Solar System Scope Website */}
            <div
              id="solar-system-section"
              className={`${
                deviceView === 'full' ? 'max-w-[1360px] mx-auto w-full' : 'w-full'
              } px-4 sm:px-6 pt-6 sm:pt-8`}
            >
              <SolarSystemScopeSection deviceView={deviceView} />
            </div>

            <main
              className={`flex-1 ${
                deviceView === 'full' ? 'max-w-5xl mx-auto' : 'w-full'
              } px-4 sm:px-6 py-8 sm:py-10 space-y-12 sm:space-y-14`}
            >
              {/* 2. Earth in Space Section (with gliding gallery & clickable full-screen/download images) */}
              <div id="earth-space-section">
                <EarthSpaceSection
                  deviceView={deviceView}
                  onStarClick={handleStarClick}
                  onImageClick={setLightboxImage}
                />
              </div>

              {/* 3. Interactive Star Map View */}
              <div id="star-map-section">
                <StarMapSection
                  deviceView={deviceView}
                  onStarClick={handleStarClick}
                />
              </div>

              {/* 3. Photo Star Scanner */}
              <div id="star-photo-section">
                <StarPhotoIdentifier
                  deviceView={deviceView}
                  onAskAboutStar={handleStarClick}
                  onImageClick={setLightboxImage}
                />
              </div>

              {/* 4. Space AI Chat (Page stays locked where user types) */}
              <div id="space-chatbot-section">
                <SpaceChatbot
                  deviceView={deviceView}
                  externalPrompt={chatbotPrompt}
                  onClearExternalPrompt={() => setChatbotPrompt('')}
                  onImageClick={setLightboxImage}
                />
              </div>
            </main>

            {/* Clean Editorial Footer */}
            <footer className="border-t border-slate-800/80 bg-[#030508] py-8 px-6 mt-14 text-xs text-slate-400">
              <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">Chroma AI</span>
                  <span aria-hidden="true">·</span>
                  <span>Earth &amp; Space Intelligence</span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                  <span>Solar System Scope</span>
                  <span aria-hidden="true">·</span>
                  <span>Earth in Space</span>
                  <span aria-hidden="true">·</span>
                  <span>Celestial Star Map</span>
                  <span aria-hidden="true">·</span>
                  <span>Optical Star Identifier</span>
                </div>
              </div>
            </footer>
          </>
        )}
      </div>

      {/* Full-Screen Image View & Download Modal */}
      <ImageLightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
