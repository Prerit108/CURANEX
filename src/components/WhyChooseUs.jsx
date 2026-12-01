import React from 'react';
import { 
  Radio, 
  ShieldCheck, 
  FileText, 
  Calendar, 
  Video, 
  Star, 
  Quote, 
  CheckCircle2 
} from 'lucide-react';
import { REVIEWS } from '../data/mockData';

export default function WhyChooseUs() {
  const features = [
    {
      title: 'Live OPD Tracking',
      desc: 'Track your token in real-time and see your estimated waiting time on your smartphone.',
      icon: Radio,
      badge: 'Exclusive',
    },
    {
      title: 'Verified Doctors',
      desc: 'Consult trusted medical specialists with verified credentials, degrees, and hospital affiliations.',
      icon: ShieldCheck,
      badge: '100% Verified',
    },
    {
      title: 'Secure Health Records',
      desc: 'Store digital prescriptions, diagnostic lab reports, and consultation histories in one encrypted vault.',
      icon: FileText,
      badge: 'Encrypted',
    },
    {
      title: 'Easy Appointment Booking',
      desc: 'Discover doctors and book your preferred clinic visit slot in just 3 taps without hospital queues.',
      icon: Calendar,
      badge: 'Instant',
    },
    {
      title: 'In-Person & Video Consult',
      desc: 'Flexibility to visit the clinic or connect with your doctor online via secure HD video call.',
      icon: Video,
      badge: 'Flexible',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-blue-700 font-extrabold text-xs uppercase tracking-wider">
            <span>The Curanex Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Choose Us
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Engineered for India&apos;s healthcare ecosystem: transforming congested hospital waiting rooms into calm, modern experiences.
          </p>
        </div>

        {/* 5 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feat, idx) => {
            const IconComponent = feat.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-blue-400 hover:shadow-xl transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-200">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Curanex Guaranteed</span>
                </div>
              </div>
            );
          })}

          {/* Stat highlight card */}
          <div className="bg-gradient-to-br from-blue-700 to-indigo-900 text-white rounded-3xl p-6 flex flex-col justify-between shadow-lg">
            <div>
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                Impact in Numbers
              </span>
              <div className="text-3xl sm:text-4xl font-black mt-2">
                4.8 / 5.0
              </div>
              <div className="flex items-center gap-1 text-amber-300 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-300" />
                ))}
              </div>
              <p className="text-xs text-blue-100 mt-3 leading-relaxed">
                Trusted by 45,000+ patients across Delhi, Mumbai, Thane, Kalyan, Jodhpur and growing.
              </p>
            </div>

            <div className="pt-4 border-t border-white/20 text-xs font-medium text-blue-200">
              ⚡ Over 85,000 hours saved in clinic lobbies
            </div>
          </div>
        </div>

        {/* Patient Testimonials */}
        <div className="mt-12">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Loved by Patients &amp; Doctors
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Real stories from clinics using our real-time OPD tracking system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">{rev.date}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-4">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{rev.name}</h4>
                    <p className="text-[10px] text-slate-500">{rev.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
