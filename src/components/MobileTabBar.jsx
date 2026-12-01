import React from 'react';
import { Home, Stethoscope, Radio, Video, Sparkles } from 'lucide-react';

export default function MobileTabBar({
  activeTab,
  setActiveTab,
  onNavigatePage,
  onNavigateSection,
  onOpenTrackModal,
  onOpenAarohiModal,
}) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 md:hidden px-2 py-1 shadow-2xl">
      <ul className="grid grid-cols-5 items-center text-center">
        
        {/* Tab 1: Home */}
        <li>
          <button
            type="button"
            onClick={() => {
              setActiveTab('home');
              onNavigatePage('home');
            }}
            className={`w-full flex flex-col items-center justify-center py-1 text-[10px] font-bold transition-colors ${
              activeTab === 'home' ? 'text-blue-700' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Home className="w-5 h-5 mb-0.5" />
            <span>Home</span>
          </button>
        </li>

        {/* Tab 2: Doctors */}
        <li>
          <button
            type="button"
            onClick={() => {
              setActiveTab('doctors');
              onNavigateSection('specialties');
            }}
            className={`w-full flex flex-col items-center justify-center py-1 text-[10px] font-bold transition-colors ${
              activeTab === 'doctors' ? 'text-blue-700' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Stethoscope className="w-5 h-5 mb-0.5" />
            <span>Doctors</span>
          </button>
        </li>

        {/* Tab 3: Track OPD (Center highlighted) */}
        <li>
          <button
            type="button"
            onClick={() => {
              setActiveTab('track');
              onOpenTrackModal();
            }}
            className="w-full flex flex-col items-center justify-center py-1 text-[10px] font-extrabold text-red-600 transition-colors relative"
          >
            <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center shadow-md mb-0.5 animate-pulse">
              <Radio className="w-4 h-4" />
            </div>
            <span>Track OPD</span>
          </button>
        </li>

        {/* Tab 4: Hospitals / Video */}
        <li>
          <button
            type="button"
            onClick={() => {
              setActiveTab('video');
              onNavigateSection('hospitals');
            }}
            className={`w-full flex flex-col items-center justify-center py-1 text-[10px] font-bold transition-colors ${
              activeTab === 'video' ? 'text-blue-700' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Video className="w-5 h-5 mb-0.5" />
            <span>Hospitals</span>
          </button>
        </li>

        {/* Tab 5: Aarohi */}
        <li>
          <button
            type="button"
            onClick={() => {
              setActiveTab('aarohi');
              onOpenAarohiModal();
            }}
            className={`w-full flex flex-col items-center justify-center py-1 text-[10px] font-bold transition-colors ${
              activeTab === 'aarohi' ? 'text-amber-600' : 'text-slate-500 hover:text-amber-600'
            }`}
          >
            <Sparkles className="w-5 h-5 mb-0.5 text-amber-500" />
            <span>Aarohi</span>
          </button>
        </li>

      </ul>
    </nav>
  );
}
