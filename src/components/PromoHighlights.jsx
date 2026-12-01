import React from 'react';
import { 
  Radio, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Clock, 
  CalendarCheck 
} from 'lucide-react';

export default function PromoHighlights({ onOpenTrackModal, onOpenAarohiModal, onSelectHospital }) {
  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* 3 Major Highlight Banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Live OPD Tracking */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <div className="inline-flex items-center gap-1.5 bg-red-600 text-white font-black text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider mb-4 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                LIVE OPD TRACKING
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                No more waiting in hospital queues.
              </h3>
              <p className="text-xs sm:text-sm text-blue-200 mt-2 leading-relaxed">
                Track your OPD token live, see how many patients are ahead, and visit only when it&apos;s your turn.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={onOpenTrackModal}
                className="bg-white hover:bg-blue-50 text-blue-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <span>Track Your OPD Token</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <Radio className="w-6 h-6 text-amber-400 animate-pulse" />
            </div>
          </div>

          {/* Card 2: Aarohi Personal AI Health Coach */}
          <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 text-slate-950 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <div className="inline-flex items-center gap-1.5 bg-slate-950 text-amber-300 font-black text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider mb-4">
                <Sparkles className="w-3 h-3 text-amber-300" />
                YOUR PERSONAL HEALTH COACH
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                Better Choices for a Healthier You.
              </h3>
              <p className="text-xs sm:text-sm text-slate-900 font-medium mt-2 leading-relaxed">
                Personalised guidance on diet, fitness and sleep, with daily interactive consultations from Aarohi.
              </p>
              <div className="mt-2 text-xs font-black text-slate-950">
                ₹1 for 3 days, then ₹499/month
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-950/15 flex items-center justify-between">
              <button
                onClick={onOpenAarohiModal}
                className="bg-slate-950 hover:bg-slate-900 text-amber-300 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <span>Start for ₹1</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <Sparkles className="w-6 h-6 text-slate-950" />
            </div>
          </div>

          {/* Card 3: Avoid Crowded Waiting Rooms */}
          <div className="bg-gradient-to-br from-teal-800 via-emerald-900 to-slate-900 text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-400/20 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <div className="inline-flex items-center gap-1.5 bg-emerald-500 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider mb-4">
                <ShieldCheck className="w-3 h-3 text-slate-950" />
                AVOID CROWDED WAITING ROOMS
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                Get quality care, without the crowd.
              </h3>
              <p className="text-xs sm:text-sm text-teal-100 mt-2 leading-relaxed">
                Track your OPD token live and drop in only when it&apos;s your turn. Less crowd, a calmer visit.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={onOpenTrackModal}
                className="bg-white hover:bg-teal-50 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-1.5"
              >
                <span>Track Your OPD Token</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <Clock className="w-6 h-6 text-emerald-400" />
            </div>
          </div>

        </div>

        {/* "Now Live on Curanex" Partner Hospitals Ticker */}
        <div className="mt-8 bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-blue-700 block">
                NOW LIVE ON CURANEX
              </span>
              <span className="text-sm font-extrabold text-slate-900">
                Sonaa Medihub Jodhpur &amp; Yash Aman Hospital Jodhpur
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-semibold hidden md:inline">
              Book an OPD visit online and follow your token live
            </span>
            <button
              onClick={() => {
                const el = document.getElementById('hospitals');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors shadow-sm"
            >
              Book a Visit
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
