import React from 'react';
import { 
  Mail, 
  Phone, 
  Sparkles, 
  ExternalLink
} from 'lucide-react';

export default function Footer({ onNavigatePage, onNavigateSection, onOpenTrackModal, onOpenAarohiModal }) {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs pt-16 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top 5-Column Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & Identity */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-lg">
                C+
              </div>
              <div className="flex flex-col">
                <span className="text-white font-black text-lg tracking-tight">
                  Cura<span className="text-blue-500">nex</span>
                </span>
                <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
                  Smart Healthcare Platform
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              India&apos;s pioneering smart healthcare platform enabling real-time OPD token tracking, verified specialist consultations, and AI-assisted health management.
            </p>

            <div className="space-y-1.5 pt-1">
              <a href="tel:+919627730711" className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors">
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>+91 96277 30711</span>
              </a>
              <a href="mailto:support@curanex.com" className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>support@curanex.com</span>
              </a>
            </div>

            <div className="pt-2 text-[11px] text-slate-500">
              CURANEX HEALTHCARE PRIVATE LIMITED &bull; Prototype Demo
            </div>
          </div>

          {/* Column 2: Patient Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Patient Services
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigatePage('home')} className="hover:text-white transition-colors text-left">
                  Home (About Curanex)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('specialties')} className="hover:text-white transition-colors text-left">
                  Find Doctors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('hospitals')} className="hover:text-white transition-colors text-left">
                  Hospitals &amp; Clinics
                </button>
              </li>
              <li>
                <button onClick={onOpenTrackModal} className="hover:text-white text-left transition-colors flex items-center gap-1">
                  <span>Track OPD Live</span>
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('hospitals')} className="hover:text-white transition-colors text-left">
                  Video Consultation
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Aarohi AI & Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Aarohi AI Coach
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenAarohiModal} className="hover:text-amber-300 text-left text-amber-400 transition-colors flex items-center gap-1 font-semibold">
                  <Sparkles className="w-3 h-3" />
                  <span>Start AI Coach (₹1)</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenAarohiModal} className="hover:text-white text-left transition-colors">
                  Symptom Assessment
                </button>
              </li>
              <li>
                <button onClick={onOpenAarohiModal} className="hover:text-white text-left transition-colors">
                  Diet &amp; Nutrition Plans
                </button>
              </li>
              <li>
                <button onClick={onOpenAarohiModal} className="hover:text-white text-left transition-colors">
                  Diabetes Lifestyle Care
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('live-opd')} className="hover:text-white text-left transition-colors">
                  Live OPD Simulator
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Help & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Help &amp; Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigateSection('faqs')} className="hover:text-white transition-colors text-left">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('for-doctors')} className="hover:text-white transition-colors text-left">
                  For Hospitals &amp; Doctors
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="https://play.google.com/store" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                  <span>Download Android App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Emergency Disclaimer */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} CURANEX HEALTHCARE PRIVATE LIMITED. All rights reserved.
          </p>

          <p className="text-center md:text-right max-w-xl">
            Disclaimer: Curanex is not an emergency medical service provider. If you are experiencing a life-threatening medical emergency, please call 112 or 108 immediately.
          </p>
        </div>

      </div>
    </footer>
  );
}
