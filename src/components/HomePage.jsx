import React from 'react';
import {
  Radio,
  CalendarCheck,
  Sparkles,
  Building2,
  Stethoscope,
  Clock,
  ShieldCheck,
  ArrowRight,
  Users,
  CheckCircle2,
  Info,
  Smartphone,
  Video,
  HeartPulse,
  Layers,
} from 'lucide-react';

export default function HomePage({
  onExplorePlatform,
  onNavigateSection,
  onOpenTrackModal,
  onOpenAarohiModal,
  onOpenAuthModal,
  onBookDefault,
}) {
  const corePillars = [
    {
      title: 'Live OPD Queue Tracking',
      desc: 'Patients monitor which token number is currently inside the doctor cabin from home and arrive only when their turn is near.',
      icon: Radio,
      badge: 'Core Feature',
      accent: 'from-red-600 to-rose-700',
      actionLabel: 'Try Token Tracker',
      onClick: onOpenTrackModal,
    },
    {
      title: 'Doctor & Hospital Booking',
      desc: 'Search specialists by city or symptom, compare consultation fees, and book in-person OPD or video slots in 3 quick steps.',
      icon: CalendarCheck,
      badge: '3-Step Flow',
      accent: 'from-blue-600 to-indigo-700',
      actionLabel: 'Try Booking Demo',
      onClick: onBookDefault,
    },
    {
      title: 'Aarohi AI Health Coach',
      desc: 'A bilingual (English & Hindi) AI health companion helping patients prepare consultation questions, diet plans, and symptom notes.',
      icon: Sparkles,
      badge: 'AI Assistant',
      accent: 'from-amber-500 to-orange-600',
      actionLabel: 'Chat with Aarohi',
      onClick: onOpenAarohiModal,
    },
    {
      title: 'Hospital & Clinic HMS',
      desc: 'A unified cloud workflow for hospital receptionists and doctors to issue tokens, manage queues, and issue digital e-prescriptions.',
      icon: Building2,
      badge: 'For Clinics',
      accent: 'from-emerald-600 to-teal-700',
      actionLabel: 'View Clinic Portal',
      onClick: () => onNavigateSection('for-doctors'),
    },
  ];

  const prototypeModules = [
    {
      label: 'Live OPD Queue Simulator',
      detail: 'Auto-advancing token counter with dynamic wait-time estimation and SMS alert preview.',
      action: () => onNavigateSection('live-opd'),
      cta: 'Open Simulator',
    },
    {
      label: 'Specialty & Symptom Explorer',
      detail: '14 medical specialties with Hindi labels and interactive symptom tag filtering.',
      action: () => onNavigateSection('specialties'),
      cta: 'Browse Specialties',
    },
    {
      label: 'Hospital Directory & City Filter',
      detail: 'Filter verified partner hospitals across Indian cities and inspect live token status.',
      action: () => onNavigateSection('hospitals'),
      cta: 'View Hospitals',
    },
    {
      label: 'Phone OTP Demo Login',
      detail: 'Simulated 10-digit mobile number + 4-digit OTP authentication flow.',
      action: onOpenAuthModal,
      cta: 'Test Login',
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* Home Overview Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 text-white pt-10 pb-16">
        <div className="pointer-events-none absolute inset-0 opacity-15 sx-grid-pattern"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-300/40 text-amber-200 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide">
                <Info className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>PROTOTYPE OVERVIEW &bull; FRONTEND CONCEPT DEMO</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15]">
                About <span className="text-amber-300">Curanex</span>: Smarter, Queue-Free Healthcare
              </h1>

              <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-2xl">
                <strong>Curanex</strong> is a digital healthcare and hospital OPD management prototype designed to solve one of the biggest everyday problems in Indian clinics and hospitals: <strong>unpredictable waiting room queues</strong>. Instead of waiting for hours at a clinic, patients can discover doctors, book visits online, track their OPD token live from home, and get AI-guided health support.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={onExplorePlatform}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg flex items-center gap-2 transition-all"
                >
                  <span>Explore Full Care Platform</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenTrackModal}
                  className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm px-5 py-3.5 rounded-xl backdrop-blur-sm flex items-center gap-2 transition-all"
                >
                  <Radio className="w-4 h-4 text-red-300 animate-pulse" />
                  <span>Try Live OPD Tracker</span>
                </button>
              </div>
            </div>

            {/* Right Prototype Summary Card */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-white text-blue-800 font-black flex items-center justify-center shadow-sm">
                      C+
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-white leading-none">Curanex Prototype</div>
                      <div className="text-[11px] text-blue-200 mt-0.5">v1.0 Frontend Demo</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full">
                    No Backend
                  </span>
                </div>

                <div className="space-y-3 text-xs text-blue-100">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span><strong>Problem Solved:</strong> Eliminates long hospital lobby waits with real-time OPD queue visibility.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span><strong>Target Users:</strong> Outpatients, families, private clinics, and multi-speciality hospitals.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span><strong>Demo Data Notice:</strong> Hospitals, doctor schedules, tokens, and OTP logins are simulated locally in the browser for demonstration.</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/15 text-center">
                  <div className="bg-white/10 rounded-xl p-2.5">
                    <div className="text-lg font-black text-white">14+</div>
                    <div className="text-[10px] text-blue-200">Specialties</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-2.5">
                    <div className="text-lg font-black text-amber-300">Live</div>
                    <div className="text-[10px] text-blue-200">OPD Tokens</div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-2.5">
                    <div className="text-lg font-black text-emerald-300">EN / HI</div>
                    <div className="text-[10px] text-blue-200">Aarohi AI</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Curanex Is Doing - 4 Core Pillars */}
      <section className="py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
              What Curanex Does
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Four Core Capabilities in This Prototype
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Basic overview of how Curanex connects patients and clinics from discovery to consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {corePillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-400 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${item.accent} text-white flex items-center justify-center shadow-md`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white border border-slate-200 text-slate-600 px-2.5 py-1 rounded-full">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-base text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <button
                    onClick={item.onClick}
                    className="mt-5 pt-3 border-t border-slate-200/80 w-full flex items-center justify-between text-xs font-bold text-blue-700 hover:text-blue-900"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who It Helps & How the Prototype Works */}
      <section className="py-14 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* For Patients */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">
                    For Patients &amp; Families
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Calm, Predictable Clinic Visits
                  </h3>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Wait at home until only 2 patients remain ahead of your OPD token.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Stethoscope className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Browse verified doctors and hospitals without creating an account first.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Video className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Choose between in-hospital visits or online video consultations.</span>
                </li>
              </ul>
            </div>

            {/* For Hospitals */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                    For Doctors &amp; Hospitals
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Streamlined Front-Desk Operations
                  </h3>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Reduce waiting room overcrowding and repetitive reception status inquiries.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Manage walk-in tokens and online appointments in a single queue flow.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Increase online discoverability across cities with verified clinic profiles.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Prototype Modules Quick Launch */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
                  Prototype Quick-Launch
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  Explore Interactive Prototype Screens
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  All features run client-side with mock healthcare data for demonstration purposes only.
                </p>
              </div>
              <button
                onClick={onExplorePlatform}
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-sm flex items-center gap-2 shrink-0 transition-colors"
              >
                <span>Open Full Landing Experience</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
              {prototypeModules.map((mod) => (
                <div
                  key={mod.label}
                  className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{mod.label}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{mod.detail}</p>
                  </div>
                  <button
                    onClick={mod.action}
                    className="mt-4 text-xs font-extrabold text-blue-700 hover:text-blue-900 flex items-center gap-1"
                  >
                    <span>{mod.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
