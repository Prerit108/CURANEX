import React, { useState } from 'react';
import { 
  X, 
  Radio, 
  Search, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Smartphone,
  AlertCircle
} from 'lucide-react';
import { HOSPITALS } from '../data/mockData';

export default function TrackVisitModal({ isOpen, onClose }) {
  const [phoneOrToken, setPhoneOrToken] = useState('');
  const [selectedHospitalId, setSelectedHospitalId] = useState(HOSPITALS[0].id);
  const [trackedResult, setTrackedResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleTrack = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!phoneOrToken.trim()) {
      setErrorMsg('Please enter your Token Number or Registered Phone Number.');
      return;
    }

    const hospital = HOSPITALS.find(h => h.id === selectedHospitalId) || HOSPITALS[0];
    
    // Simulate lookup
    let userNum = parseInt(phoneOrToken.replace(/\D/g, '').slice(-2), 10) || 24;
    if (userNum <= hospital.currentToken) {
      userNum = hospital.currentToken + 3;
    }

    const patientsAhead = Math.max(0, userNum - hospital.currentToken);
    const estimatedWait = patientsAhead * 5;

    setTrackedResult({
      hospitalName: hospital.name,
      cityName: hospital.cityName,
      currentToken: hospital.currentToken,
      userToken: userNum,
      patientsAhead: patientsAhead,
      estimatedWait: estimatedWait,
      doctorName: hospital.featuredDoctors[0],
      room: 'Cabin 02',
      status: patientsAhead <= 2 ? 'LEAVE NOW' : 'RELAX AT HOME',
      badgeColor: patientsAhead <= 2 ? 'bg-amber-500 text-slate-950' : 'bg-blue-600 text-white'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 via-rose-700 to-red-800 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg leading-none">Live OPD Queue Tracker</h3>
              <p className="text-xs text-red-100 mt-0.5">
                India&apos;s real-time hospital token status
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Tracking Form */}
          <form onSubmit={handleTrack} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Select Hospital / Clinic *
              </label>
              <select
                value={selectedHospitalId}
                onChange={(e) => setSelectedHospitalId(e.target.value)}
                className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500 bg-slate-50 font-semibold"
              >
                {HOSPITALS.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} &bull; {h.cityName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Token Number or Registered Mobile Number *
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Token #24 or 9876543210"
                  value={phoneOrToken}
                  onChange={(e) => setPhoneOrToken(e.target.value)}
                  className="w-full text-xs sm:text-sm pl-4 pr-10 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500 bg-slate-50"
                />
                <Smartphone className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {errorMsg && (
              <div className="text-xs text-red-600 font-semibold flex items-center gap-1.5 bg-red-50 p-2.5 rounded-xl border border-red-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm py-3 rounded-xl shadow-lg shadow-red-900/20 transition-all flex items-center justify-center gap-2"
            >
              <Radio className="w-4 h-4" />
              <span>Track Live Token Status</span>
            </button>
          </form>

          {/* Tracked Result Display Card */}
          {trackedResult && (
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4 animate-slide-up">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">
                    {trackedResult.hospitalName}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {trackedResult.doctorName} &bull; {trackedResult.room}
                  </p>
                </div>
                <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${trackedResult.badgeColor}`}>
                  {trackedResult.status}
                </span>
              </div>

              {/* Counters */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-center">
                  <div className="text-[10px] font-extrabold text-emerald-800 uppercase">
                    Now Serving
                  </div>
                  <div className="text-3xl font-black text-emerald-950 my-1">
                    #{trackedResult.currentToken}
                  </div>
                  <div className="text-[10px] text-emerald-700 font-semibold">
                    Inside Cabin
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl text-center">
                  <div className="text-[10px] font-extrabold text-blue-800 uppercase">
                    Your Token
                  </div>
                  <div className="text-3xl font-black text-blue-950 my-1">
                    #{trackedResult.userToken}
                  </div>
                  <div className="text-[10px] text-blue-700 font-semibold">
                    Confirmed Visit
                  </div>
                </div>
              </div>

              {/* Progress & Estimates */}
              <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Patients Ahead: {trackedResult.patientsAhead}</span>
                  <span className="text-blue-700">Est. Wait: ~{trackedResult.estimatedWait} mins</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-600 to-emerald-500 h-full w-[70%] rounded-full animate-pulse"></div>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  {trackedResult.patientsAhead <= 2 
                    ? "⚠️ Please reach the hospital OPD counter now. Your turn will be called shortly."
                    : "✅ You have comfortable time. Feel free to wait at home or nearby."}
                </p>
              </div>

            </div>
          )}

          <div className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5 pt-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Synced directly with the hospital&apos;s receptionist console</span>
          </div>

        </div>

      </div>
    </div>
  );
}
