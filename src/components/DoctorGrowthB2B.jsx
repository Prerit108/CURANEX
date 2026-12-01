import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  Radio, 
  Video, 
  CreditCard, 
  CheckCircle2, 
  ArrowRight, 
  PhoneCall,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export default function DoctorGrowthB2B() {
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [doctorForm, setDoctorForm] = useState({
    name: '',
    phone: '',
    hospitalName: '',
    city: '',
    specialty: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!doctorForm.name || !doctorForm.phone) return;
    setLeadSubmitted(true);
  };

  return (
    <section id="for-doctors" className="py-16 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white relative overflow-hidden">
      {/* Background radial highlights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>For Doctors &amp; Healthcare Providers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            Grow your practice with Curanex
          </h2>
          <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
            Run your OPD, billing, live queue displays, and digital patient records on Curanex&apos;s all-in-one Hospital Management Software (HMS). Let patients discover and book you effortlessly.
          </p>
          <div className="inline-block bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full">
            Plans from ₹999 per month &bull; Setup in 24 hours
          </div>
        </div>

        {/* 2-Column Grid: Features on Left, Instant Onboarding Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Feature Points */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  Get found by thousands of patients
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  Your hospital and doctor profiles appear on curanex.com, where patients in your city search for specialists and book OPD slots online.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-md">
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  Live OPD Queue Display &amp; Token Dispenser
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  Patients follow their tokens live on mobile, so your waiting lobby stays calm, doctor cabins stay on schedule, and reception desks get 80% fewer phone queries.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-md">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  Integrated Teleconsultation &amp; E-Prescriptions
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  Offer video slots to patients who cannot travel. Auto-generate compliant digital e-prescriptions saved securely to the patient&apos;s records.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center text-white shrink-0 shadow-md">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  One Unified System for OPD, Billing &amp; Records
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  Replace fragmented paper books and slow legacy software with a lightning-fast cloud HMS built specifically for Indian clinics and nursing homes.
                </p>
              </div>
            </div>

          </div>

          {/* Right Lead Capture Form */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100">
              
              {leadSubmitted ? (
                <div className="text-center py-8 space-y-4 animate-fade-in">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    Thank You, Dr. {doctorForm.name}!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Our hospital onboarding team will reach out to you at <strong>{doctorForm.phone}</strong> within 2 hours with a live software demo and pricing kit.
                  </p>
                  <button
                    onClick={() => setLeadSubmitted(false)}
                    className="text-xs font-bold text-blue-700 underline pt-2"
                  >
                    Submit another clinic inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 block">
                      Quick Onboarding Demo
                    </span>
                    <h3 className="text-xl font-black text-slate-900 mt-0.5">
                      Request Hospital Demo
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      See how Live OPD Tracking runs in your clinic.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Doctor / Administrator Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Alok Mathur"
                        value={doctorForm.name}
                        onChange={(e) => setDoctorForm({...doctorForm, name: e.target.value})}
                        className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Mobile Number (WhatsApp Enabled) *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={doctorForm.phone}
                        onChange={(e) => setDoctorForm({...doctorForm, phone: e.target.value})}
                        className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Clinic / Hospital Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. City Heart Center"
                          value={doctorForm.hospitalName}
                          onChange={(e) => setDoctorForm({...doctorForm, hospitalName: e.target.value})}
                          className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          City
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. New Delhi"
                          value={doctorForm.city}
                          onChange={(e) => setDoctorForm({...doctorForm, city: e.target.value})}
                          className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow-lg shadow-blue-800/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Request Free 1-on-1 Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>No credit card required &bull; 14-day free pilot</span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
