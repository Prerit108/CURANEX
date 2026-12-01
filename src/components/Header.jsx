import React, { useState } from 'react';
import { 
  MapPin, 
  Search, 
  User, 
  ChevronDown, 
  Radio, 
  Stethoscope, 
  Building2, 
  Sparkles, 
  Menu, 
  X,
  Home,
  LayoutGrid
} from 'lucide-react';
import { CITIES } from '../data/mockData';

export default function Header({ 
  activePage,
  onNavigatePage,
  onNavigateSection,
  selectedCity, 
  setSelectedCity, 
  searchQuery, 
  setSearchQuery,
  onOpenTrackModal,
  onOpenAarohiModal,
  onOpenAuthModal,
  userPhone,
  onLogout
}) {
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedCityObj = CITIES.find(c => c.id === selectedCity) || CITIES[0];

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white shadow-md">
      {/* Top micro announcement bar */}
      <div className="bg-blue-950/70 border-b border-blue-600/30 px-4 py-1.5 text-xs text-blue-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-red-600 text-white font-bold px-2 py-0.5 rounded-full text-[10px] animate-pulse">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              PROTOTYPE
            </span>
            <span className="hidden sm:inline">Curanex Smart Healthcare &amp; Live OPD Tracking Demo</span>
            <span className="sm:hidden font-medium">Curanex Live OPD Demo</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <button 
              onClick={onOpenAarohiModal}
              className="hover:text-amber-300 flex items-center gap-1 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Aarohi AI Coach</span>
            </button>
            <span className="text-blue-400">|</span>
            <a href="tel:+919627730711" className="hover:text-white transition-colors">
              Support: +91 96277 30711
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-3 md:gap-6">
          
          {/* Logo & Brand: Curanex */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePage('home')}
              className="flex items-center gap-2.5 group bg-white/95 px-3 py-1.5 rounded-xl shadow-sm hover:bg-white transition-all text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-inner">
                C+
              </div>
              <div className="flex flex-col">
                <span className="text-slate-900 font-extrabold text-lg tracking-tight leading-none">
                  Cura<span className="text-blue-700">nex</span>
                </span>
                <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-wider">
                  Smart Healthcare
                </span>
              </div>
            </button>

            {/* City Selector (Desktop) */}
            <div className="relative hidden lg:block">
              <button 
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl text-xs font-medium border border-white/15 transition-all"
              >
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="text-left">
                  <div className="text-[10px] text-blue-200 uppercase tracking-wider font-semibold">Care near</div>
                  <div className="font-bold text-white text-xs flex items-center gap-1">
                    {selectedCityObj.name}
                    <ChevronDown className="w-3 h-3 text-blue-200" />
                  </div>
                </div>
              </button>

              {cityDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl py-2 z-50 border border-slate-200 text-slate-800 animate-fade-in">
                  <div className="px-3 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Select Your City
                  </div>
                  <div className="max-h-60 overflow-y-auto py-1">
                    {CITIES.map((city) => (
                      <button
                        key={city.id}
                        onClick={() => {
                          setSelectedCity(city.id);
                          setCityDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-semibold hover:bg-blue-50 flex items-center justify-between transition-colors ${
                          selectedCity === city.id ? 'text-blue-700 bg-blue-50/80 font-bold' : 'text-slate-700'
                        }`}
                      >
                        <span>{city.name}</span>
                        {selectedCity === city.id && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Search Bar (Center) */}
          <div className="flex-1 max-w-xl mx-2 hidden md:block">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search doctors, hospitals, specialties (e.g. Cardiologist, BLK-Max)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    onNavigateSection('hospitals');
                  }
                }}
                className="w-full bg-white text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-full shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-400 border border-transparent font-medium"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs bg-slate-100 rounded-full w-5 h-5 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Nav Links & Actions (Right) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live OPD Tracker button */}
            <button 
              onClick={onOpenTrackModal}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3 py-2 rounded-full shadow-lg shadow-red-900/30 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
              <span className="hidden sm:inline">Track OPD Live</span>
              <span className="sm:hidden">Live OPD</span>
            </button>

            {/* Aarohi AI button (Desktop) */}
            <button 
              onClick={onOpenAarohiModal}
              className="hidden lg:flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs px-3 py-2 rounded-full shadow-md transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" />
              <span>Aarohi AI</span>
            </button>

            {/* Auth / Profile button */}
            {userPhone ? (
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold">
                  {userPhone.slice(-2)}
                </div>
                <span className="text-xs font-medium hidden sm:inline">{userPhone}</span>
                <button 
                  onClick={onLogout}
                  className="text-[11px] text-blue-200 hover:text-white underline ml-1"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenAuthModal}
                className="flex items-center gap-1.5 bg-white text-blue-800 hover:bg-blue-50 font-bold text-xs sm:text-sm px-4 py-2 rounded-full shadow-sm transition-all"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/10 text-white md:hidden hover:bg-white/20"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Search Input */}
        <div className="mt-3 md:hidden">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search doctors, hospitals, specialties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-slate-900 placeholder:text-slate-400 text-xs pl-10 pr-4 py-2.5 rounded-full shadow-inner focus:outline-none font-medium"
            />
          </div>
        </div>

        {/* Desktop Secondary Navigation Bar */}
        <div className="hidden md:flex items-center justify-between border-t border-white/15 pt-2.5 mt-2.5 text-xs text-blue-100 font-medium">
          <div className="flex items-center gap-5">
            <button
              onClick={() => onNavigatePage('home')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors ${
                activePage === 'home'
                  ? 'bg-white/20 text-white font-bold'
                  : 'hover:text-white hover:bg-white/10'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-amber-300" />
              <span>Home (About)</span>
            </button>
            <button
              onClick={() => onNavigatePage('landing')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors ${
                activePage === 'landing'
                  ? 'bg-white/20 text-white font-bold'
                  : 'hover:text-white hover:bg-white/10'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-blue-300" />
              <span>Care Platform</span>
            </button>
            <button
              onClick={() => onNavigateSection('specialties')}
              className="hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Stethoscope className="w-3.5 h-3.5 text-blue-300" />
              <span>Doctors</span>
            </button>
            <button
              onClick={() => onNavigateSection('hospitals')}
              className="hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Building2 className="w-3.5 h-3.5 text-blue-300" />
              <span>Hospitals &amp; Clinics</span>
            </button>
            <button
              onClick={() => onNavigateSection('live-opd')}
              className="hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Radio className="w-3.5 h-3.5 text-amber-400" />
              <span>How OPD Tracking Works</span>
            </button>
            <button
              onClick={() => onNavigateSection('for-doctors')}
              className="hover:text-white transition-colors"
            >
              For Hospitals &amp; Doctors
            </button>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-blue-200">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-ping"></span>
              1,200+ Live OPD Tokens Served Today
            </span>
          </div>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-900/95 border-t border-blue-700/60 px-4 py-4 space-y-3 animate-fade-in backdrop-blur-md">
          <div className="flex items-center justify-between pb-2 border-b border-blue-700/50">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200">Select City:</span>
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
              }}
              className="bg-blue-800 text-white text-xs rounded-lg px-2 py-1 border border-blue-600 focus:outline-none"
            >
              {CITIES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <button 
              onClick={() => { setMobileMenuOpen(false); onNavigatePage('home'); }}
              className={`flex items-center gap-2 p-2.5 rounded-xl text-left ${
                activePage === 'home' ? 'bg-blue-700 text-white' : 'bg-blue-800/60 hover:bg-blue-800'
              }`}
            >
              <Home className="w-4 h-4 text-amber-300" />
              <span>Home (About)</span>
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onNavigatePage('landing'); }}
              className={`flex items-center gap-2 p-2.5 rounded-xl text-left ${
                activePage === 'landing' ? 'bg-blue-700 text-white' : 'bg-blue-800/60 hover:bg-blue-800'
              }`}
            >
              <LayoutGrid className="w-4 h-4 text-blue-300" />
              <span>Care Platform</span>
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onNavigateSection('specialties'); }}
              className="flex items-center gap-2 p-2.5 bg-blue-800/60 rounded-xl hover:bg-blue-800 text-left"
            >
              <Stethoscope className="w-4 h-4 text-blue-300" />
              <span>Find Doctors</span>
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onNavigateSection('hospitals'); }}
              className="flex items-center gap-2 p-2.5 bg-blue-800/60 rounded-xl hover:bg-blue-800 text-left"
            >
              <Building2 className="w-4 h-4 text-blue-300" />
              <span>Hospitals</span>
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenTrackModal(); }}
              className="flex items-center gap-2 p-2.5 bg-red-700/50 rounded-xl text-left hover:bg-red-700"
            >
              <Radio className="w-4 h-4 text-red-300" />
              <span>Track OPD Live</span>
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenAarohiModal(); }}
              className="flex items-center gap-2 p-2.5 bg-amber-600/40 rounded-xl text-left hover:bg-amber-600/60 text-amber-200"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Aarohi AI Coach</span>
            </button>
          </div>

          <div className="pt-2 border-t border-blue-700/50 flex justify-between text-xs text-blue-200">
            <button onClick={() => { setMobileMenuOpen(false); onNavigateSection('for-doctors'); }} className="hover:underline">
              For Doctors &amp; Hospitals
            </button>
            <button onClick={() => { setMobileMenuOpen(false); onNavigateSection('faqs'); }} className="hover:underline">
              FAQs &amp; Help
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
