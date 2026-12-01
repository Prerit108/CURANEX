import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Star, 
  Phone, 
  CalendarCheck, 
  Radio, 
  CheckCircle, 
  Clock, 
  Users,
  ChevronRight,
  Filter
} from 'lucide-react';
import { HOSPITALS, CITIES } from '../data/mockData';

export default function TrustedHospitals({ selectedCity, onSelectHospital, onBookVisit }) {
  const [cityFilter, setCityFilter] = useState(selectedCity || 'all');
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredHospitals = HOSPITALS.filter(h => {
    if (cityFilter === 'all') return true;
    return h.city === cityFilter;
  });

  const displayedHospitals = filteredHospitals.slice(0, visibleCount);

  return (
    <section id="hospitals" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-blue-700 font-extrabold text-xs uppercase tracking-wider mb-1">
              <span>Verified Healthcare Partners</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Find Trusted Hospitals Around You
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Accredited multi-speciality hospitals and clinics running on Curanex live OPD infrastructure.
            </p>
          </div>

          <div className="text-xs font-semibold text-slate-500">
            Showing <span className="font-bold text-blue-700">{displayedHospitals.length}</span> of {filteredHospitals.length} hospitals
          </div>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" />
            City:
          </span>
          {CITIES.map((city) => (
            <button
              key={city.id}
              onClick={() => setCityFilter(city.id)}
              className={`text-xs px-3.5 py-1.5 rounded-full font-bold whitespace-nowrap transition-all ${
                cityFilter === city.id
                  ? 'bg-blue-700 text-white shadow-md shadow-blue-800/20'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>

        {/* Hospital Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedHospitals.map((hospital) => (
            <div
              key={hospital.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-200 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={hospital.image}
                    alt={hospital.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="bg-blue-700 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm">
                      {hospital.badge}
                    </span>
                    {hospital.isVerified && (
                      <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                        <CheckCircle className="w-3 h-3" />
                        Verified
                      </span>
                    )}
                  </div>

                  {/* Live OPD Badge */}
                  {hospital.hasLiveOpd && (
                    <div className="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-full flex items-center gap-1 shadow-md animate-pulse">
                      <Radio className="w-3 h-3" />
                      LIVE OPD
                    </div>
                  )}

                  {/* Rating Badge at bottom of image */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{hospital.rating}</span>
                    <span className="text-slate-300 text-[10px]">({hospital.reviewsCount})</span>
                  </div>

                  <div className="absolute bottom-3 right-3 text-white text-xs font-semibold bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-xl">
                    Fee: ₹{hospital.consultationFee}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                      {hospital.name}
                    </h3>
                    <div className="text-xs font-semibold text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="truncate">{hospital.address}</span>
                    </div>
                  </div>

                  {/* Specialties & Doctor count */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="bg-blue-50 text-blue-700 font-bold px-2.5 py-1 rounded-lg">
                      {hospital.topSpecialty}
                    </span>
                    <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <Users className="w-3 h-3 text-slate-500" />
                      {hospital.doctorsCount} Doctors
                    </span>
                  </div>

                  {/* Live Queue mini indicator */}
                  {hospital.hasLiveOpd && (
                    <div className="bg-slate-50 border border-slate-200/80 p-2.5 rounded-xl flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-slate-700">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                        <span>Now Serving: Token #{hospital.currentToken}</span>
                      </div>
                      <span className="text-blue-700 font-bold bg-blue-100/70 px-2 py-0.5 rounded-md text-[11px]">
                        ~{hospital.avgWaitTime} wait
                      </span>
                    </div>
                  )}

                  {/* Featured Doctors */}
                  <div className="text-[11px] text-slate-500 pt-1">
                    <span className="font-bold text-slate-600">Top Specialists: </span>
                    {hospital.featuredDoctors.join(', ')}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+919627730711"
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Hospital</span>
                </a>

                <button
                  onClick={() => onBookVisit(hospital)}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                >
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>Book Visit</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Show More Button */}
        {filteredHospitals.length > visibleCount && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisibleCount(prev => prev + 3)}
              className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-sm transition-all"
            >
              Show More Hospitals ({filteredHospitals.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {/* Book doctors by city footer strip */}
        <div className="mt-14 pt-8 border-t border-slate-200">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Book verified doctors by city:
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
            {CITIES.filter(c => c.id !== 'all').map((c) => (
              <button
                key={c.id}
                onClick={() => setCityFilter(c.id)}
                className="hover:text-blue-700 hover:underline font-semibold"
              >
                Doctors in {c.name}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
