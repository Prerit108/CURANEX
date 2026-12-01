import React from 'react';
import { 
  Search, 
  UserCheck, 
  Smartphone, 
  Calendar, 
  CreditCard, 
  Radio, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Select your health concern',
      desc: 'Search by symptom, specialty, or doctor name, or browse verified partner hospitals in your city.',
      icon: Search,
      color: 'bg-blue-600',
    },
    {
      num: '02',
      title: 'Choose the doctor',
      desc: 'Compare doctors by specialty, hospital affiliation, consultation timings, and fees. No login needed to browse.',
      icon: UserCheck,
      color: 'bg-indigo-600',
    },
    {
      num: '03',
      title: 'Enter your details',
      desc: 'Quick login with your phone OTP and add the patient name and basic health details securely.',
      icon: Smartphone,
      color: 'bg-amber-500',
    },
    {
      num: '04',
      title: 'Select your preferred slot',
      desc: 'Pick an OPD in-hospital visit or an instant video consultation slot at a date and time that fits your schedule.',
      icon: Calendar,
      color: 'bg-teal-600',
    },
    {
      num: '05',
      title: 'Make the payment',
      desc: 'Pay online securely via UPI, cards, net banking, or pay at the hospital counter where allowed.',
      icon: CreditCard,
      color: 'bg-purple-600',
    },
    {
      num: '06',
      title: 'Track your turn live',
      desc: 'See the token being served and patients ahead in real time, and arrive at the clinic right before your turn.',
      icon: Radio,
      color: 'bg-red-600',
    },
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-blue-700 font-extrabold text-xs uppercase tracking-wider">
            <span>Seamless Patient Journey</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            How to Book a Consultation?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            From discovering the right specialist to stepping into the doctor&apos;s cabin, experience zero queue chaos.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-200 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-slate-200 group-hover:text-blue-100 transition-colors">
                      {step.num}
                    </span>
                    <div className={`w-10 h-10 rounded-xl ${step.color} text-white flex items-center justify-center shadow-md`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center text-[11px] font-bold text-blue-700">
                  <span>Step {step.num} of 06</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
