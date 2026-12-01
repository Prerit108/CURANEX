import React, { useState } from 'react';
import { 
  Stethoscope, 
  Bone, 
  Baby, 
  HeartPulse, 
  Activity, 
  Sparkles, 
  Heart, 
  Ear, 
  Smile, 
  Eye, 
  ShieldAlert, 
  Brain, 
  Wind, 
  Droplets,
  ChevronRight,
  ArrowRight,
  Search
} from 'lucide-react';
import { SPECIALTIES } from '../data/mockData';

// Map icon string names to actual Lucide components
const iconMap = {
  Stethoscope,
  Bone,
  Baby,
  HeartPulse,
  Activity,
  Sparkles,
  Heart,
  Ear,
  Smile,
  Eye,
  ShieldAlert,
  Brain,
  Wind,
  Droplets,
};

export default function SpecialtiesGrid({ onSelectSpecialty }) {
  const [showAll, setShowAll] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');

  const filteredSpecialties = SPECIALTIES.filter(s => 
    s.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    s.hindi.includes(filterQuery) ||
    s.popularSymptoms.some(sym => sym.toLowerCase().includes(filterQuery.toLowerCase()))
  );

  const displayedSpecialties = showAll ? filteredSpecialties : filteredSpecialties.slice(0, 10);

  return (
    <section id="specialties" className="py-14 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-blue-700 font-extrabold text-xs uppercase tracking-wider mb-1">
              <span>Verified Medical Specialists</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Most Searched Specialties
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Connect with leading doctors across 20+ specialized healthcare departments.
            </p>
          </div>

          {/* Quick Filter Search */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter by specialty or symptom..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-full pl-8 pr-3 py-1.5 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 w-56"
              />
            </div>
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1 whitespace-nowrap bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-full transition-colors"
            >
              <span>{showAll ? 'Show Top 10' : 'See All (14+)'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {displayedSpecialties.map((item) => {
            const IconComponent = iconMap[item.icon] || Stethoscope;
            return (
              <div
                key={item.id}
                onClick={() => onSelectSpecialty(item)}
                className="group relative bg-slate-50 hover:bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-blue-400 hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Icon Box with gradient */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform mb-3`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title & Hindi Translation */}
                  <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {item.name}
                  </h3>
                  <div className="text-[11px] font-semibold text-slate-400 mt-0.5">
                    {item.hindi}
                  </div>

                  <p className="text-[11px] text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer of card: Doctor count & symptom tags */}
                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                    {item.count}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-blue-600 text-slate-400 group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Popular symptoms quick pills */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-slate-500">Popular concerns:</span>
          {['Fever', 'Knee Pain', 'Pregnancy Care', 'Acne & Hair Fall', 'Chest Pain', 'Thyroid', 'Earache', 'Dental Pain', 'Migraine'].map((symptom) => (
            <button
              key={symptom}
              onClick={() => setFilterQuery(symptom)}
              className="bg-slate-100 hover:bg-blue-100 hover:text-blue-800 text-slate-600 px-3 py-1 rounded-full font-medium transition-colors"
            >
              {symptom}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
