import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Video, 
  Calendar, 
  Sparkles, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  Users, 
  ArrowRight,
  Activity,
  CheckCircle2
} from 'lucide-react';

export default function HeroBanner({ onOpenTrackModal, onOpenAarohiModal, onSelectBookingType }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      badge: "India's First Live OPD Tracking",
      title: "Live OPD Tracking",
      subtitle: "Watch your token from home. Arrive just in time.",
      description: "No more spending hours in crowded waiting halls. See the exact token currently inside the doctor cabin and reach hospital right before your turn.",
      highlight: "Over 85,000+ patient hours saved",
      tag: "Live Tracking",
      buttonText: "Track Your OPD Token",
      action: onOpenTrackModal,
    },
    {
      badge: "Personalised AI Health Guidance",
      title: "Meet Aarohi AI Health Coach",
      subtitle: "Better choices for a healthier you in Hindi & English.",
      description: "Personalised guidance on diet, fitness, chronic care and sleep. Prepare consultation questions before visiting your specialist.",
      highlight: "Starts at ₹1 for 3 days",
      tag: "Aarohi Coach",
      buttonText: "Talk to Aarohi AI",
      action: onOpenAarohiModal,
    },
    {
      badge: "Zero Waiting Room Chaos",
      title: "Avoid Crowded Hospital Waiting Rooms",
      subtitle: "Get top quality care, without the risk and crowd.",
      description: "Book verified doctors across Delhi, Mumbai, Jodhpur, Thane and more. Get automatic SMS and push notifications as queue advances.",
      highlight: "100% verified hospitals & specialists",
      tag: "Instant Care",
      buttonText: "Explore Top Hospitals",
      action: () => {
        const el = document.getElementById('hospitals');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-700 via-blue-800 to-indigo-900 text-white pt-6 pb-16">
      {/* Background dot matrix pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-15 sx-grid-pattern"></div>

      {/* Decorative ambient glowing orbs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-4 right-10 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[380px]">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-100 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              <span>{slides[activeSlide].badge}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15]">
                <span className="text-amber-300">{slides[activeSlide].title.split(" ")[0]}</span>{" "}
                <span>{slides[activeSlide].title.split(" ").slice(1).join(" ")}</span>
              </h1>
              <p className="text-lg sm:text-xl font-bold text-blue-100">
                {slides[activeSlide].subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-blue-200/90 max-w-xl leading-relaxed">
              {slides[activeSlide].description}
            </p>

            {/* Quick trust metrics */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-blue-200">
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Verified Specialists</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Real-time Live Token</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>No Waiting Room Crowds</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={slides[activeSlide].action}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-amber-950/20 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{slides[activeSlide].buttonText}</span>
                <ChevronRight className="w-4 h-4 text-slate-950" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('live-opd');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm px-5 py-3.5 rounded-xl backdrop-blur-sm flex items-center gap-2 transition-all"
              >
                <span>See How It Works</span>
                <ArrowRight className="w-4 h-4 text-blue-200" />
              </button>
            </div>

            {/* Carousel Dot Indicators */}
            <div className="flex items-center gap-2 pt-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx ? 'w-8 bg-amber-400' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Right Floating OPD Card Illustration Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-sm">
              
              {/* Backing decorative glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-amber-400/20 rounded-3xl blur-2xl transform -rotate-3 scale-105"></div>

              {/* Main 3D Floating Token Widget */}
              <div className="relative bg-white text-slate-900 rounded-3xl p-5 shadow-2xl border border-white/30 transform transition-transform hover:scale-[1.02]">
                
                {/* Header of Token Badge */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                    <span className="text-xs font-black tracking-wider text-slate-800 uppercase">
                      BLK-Max Hospital OPD
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-red-600 text-white font-extrabold text-[11px] px-2.5 py-1 rounded-full animate-pulse shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-white"></span>
                    LIVE QUEUE
                  </div>
                </div>

                {/* Live Token Grid */}
                <div className="grid grid-cols-2 gap-3 my-4">
                  
                  {/* Your Token Box */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100/70 p-3.5 rounded-2xl border border-blue-200 text-center">
                    <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block">
                      YOUR TOKEN
                    </span>
                    <span className="text-3xl font-black text-blue-900 mt-1 block">
                      #24
                    </span>
                    <span className="text-[10px] font-semibold text-blue-600 mt-0.5 block">
                      Dr. Ramesh Chandra
                    </span>
                  </div>

                  {/* Now Serving Box */}
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/70 p-3.5 rounded-2xl border border-emerald-200 text-center relative overflow-hidden">
                    <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                      NOW SERVING
                    </span>
                    <span className="text-3xl font-black text-emerald-900 mt-1 block">
                      #21
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 mt-0.5 block">
                      Inside Cabin 03
                    </span>
                  </div>

                </div>

                {/* Queue Progress Bar & Status */}
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      Estimated Wait Time:
                    </span>
                    <span className="text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full font-black">
                      ~15 mins
                    </span>
                  </div>

                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-emerald-500 h-full w-[80%] rounded-full animate-pulse"></div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold pt-0.5">
                    <span>3 patients ahead</span>
                    <span className="text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md text-[10px] font-bold">
                      Leave home now
                    </span>
                  </div>
                </div>

                {/* Interactive Action inside card */}
                <button
                  onClick={onOpenTrackModal}
                  className="mt-3.5 w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <Radio className="w-3.5 h-3.5 text-amber-300" />
                  <span>Track Your Live Token Now</span>
                </button>

              </div>

            </div>
          </div>

        </div>

        {/* 4 Core Service Quick Action Cards (Under Hero) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10">
          
          {/* Card 1: In-Hospital OPD */}
          <button
            onClick={() => onSelectBookingType('opd')}
            className="group bg-white/10 hover:bg-white text-left p-3.5 sm:p-4 rounded-2xl backdrop-blur-md border border-white/20 transition-all shadow-lg hover:shadow-2xl hover:text-slate-900"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 group-hover:bg-blue-600 flex items-center justify-center text-blue-200 group-hover:text-white transition-all mb-3">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="font-extrabold text-sm sm:text-base leading-snug">
              Book OPD Visit
            </div>
            <p className="text-[11px] sm:text-xs text-blue-100 group-hover:text-slate-600 mt-1 line-clamp-2">
              Book specialist in-clinic slot with verified token.
            </p>
            <div className="mt-3 flex items-center text-[11px] font-bold text-amber-300 group-hover:text-blue-700 gap-1">
              <span>Book Appointment</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Card 2: Live OPD Tracking */}
          <button
            onClick={onOpenTrackModal}
            className="group bg-white/10 hover:bg-white text-left p-3.5 sm:p-4 rounded-2xl backdrop-blur-md border border-white/20 transition-all shadow-lg hover:shadow-2xl hover:text-slate-900"
          >
            <div className="w-10 h-10 rounded-xl bg-red-500/20 group-hover:bg-red-600 flex items-center justify-center text-red-300 group-hover:text-white transition-all mb-3">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div className="font-extrabold text-sm sm:text-base leading-snug flex items-center gap-1.5">
              <span>Track OPD Live</span>
              <span className="text-[9px] bg-red-500 text-white font-black px-1.5 py-0.5 rounded-full">
                LIVE
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-blue-100 group-hover:text-slate-600 mt-1 line-clamp-2">
              Monitor queue position & wait time from home.
            </p>
            <div className="mt-3 flex items-center text-[11px] font-bold text-amber-300 group-hover:text-blue-700 gap-1">
              <span>Track My Token</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Card 3: Video Consultation */}
          <button
            onClick={() => onSelectBookingType('video')}
            className="group bg-white/10 hover:bg-white text-left p-3.5 sm:p-4 rounded-2xl backdrop-blur-md border border-white/20 transition-all shadow-lg hover:shadow-2xl hover:text-slate-900"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 group-hover:bg-emerald-600 flex items-center justify-center text-emerald-300 group-hover:text-white transition-all mb-3">
              <Video className="w-5 h-5" />
            </div>
            <div className="font-extrabold text-sm sm:text-base leading-snug">
              Video Consult
            </div>
            <p className="text-[11px] sm:text-xs text-blue-100 group-hover:text-slate-600 mt-1 line-clamp-2">
              Consult top doctors online with instant digital e-prescription.
            </p>
            <div className="mt-3 flex items-center text-[11px] font-bold text-amber-300 group-hover:text-blue-700 gap-1">
              <span>Start Video Call</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Card 4: Aarohi AI Coach */}
          <button
            onClick={onOpenAarohiModal}
            className="group bg-white/10 hover:bg-white text-left p-3.5 sm:p-4 rounded-2xl backdrop-blur-md border border-white/20 transition-all shadow-lg hover:shadow-2xl hover:text-slate-900"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 group-hover:bg-amber-500 flex items-center justify-center text-amber-300 group-hover:text-slate-950 transition-all mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="font-extrabold text-sm sm:text-base leading-snug flex items-center gap-1.5">
              <span>Aarohi AI Coach</span>
              <span className="text-[9px] bg-amber-400 text-slate-950 font-black px-1.5 py-0.5 rounded-full">
                AI
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-blue-100 group-hover:text-slate-600 mt-1 line-clamp-2">
              Diet, symptom analysis & lifestyle coach in Hindi & English.
            </p>
            <div className="mt-3 flex items-center text-[11px] font-bold text-amber-300 group-hover:text-blue-700 gap-1">
              <span>Chat with Aarohi</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

        </div>

      </div>
    </section>
  );
}
