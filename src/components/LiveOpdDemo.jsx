import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Clock, 
  MapPin, 
  AlertCircle, 
  CheckCircle, 
  Bell, 
  Volume2, 
  RefreshCw, 
  ChevronRight,
  ShieldCheck,
  Building,
  Smartphone
} from 'lucide-react';
import { HOSPITALS } from '../data/mockData';

export default function LiveOpdDemo({ onOpenTrackModal, onSelectHospital }) {
  const [selectedHospital, setSelectedHospital] = useState(HOSPITALS[0]);
  const [servingToken, setServingToken] = useState(selectedHospital.currentToken);
  const [userToken, setUserToken] = useState(selectedHospital.currentToken + 5);
  const [isSimulating, setIsSimulating] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [lastNotification, setLastNotification] = useState(null);

  // Sync token when hospital changes
  useEffect(() => {
    setServingToken(selectedHospital.currentToken);
    setUserToken(selectedHospital.currentToken + 5);
  }, [selectedHospital]);

  // Simulate queue movement every 7 seconds
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setServingToken((prev) => {
        const next = prev + 1;
        if (next === userToken) {
          setLastNotification(`Ding! It's your turn! Token #${userToken} please proceed to Cabin 02.`);
          if (soundEnabled && typeof window !== 'undefined' && window.AudioContext) {
            try {
              const ctx = new (window.AudioContext || window.webkitAudioContext)();
              const osc = ctx.createOscillator();
              osc.type = 'sine';
              osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
              osc.connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + 0.3);
            } catch (e) {
              // audio context not allowed without interaction
            }
          }
        } else if (userToken - next === 2) {
          setLastNotification(`Token #${next} is now inside. Only 2 patients ahead - please reach OPD lounge.`);
        }
        return next;
      });
    }, 7000);

    return () => clearInterval(interval);
  }, [isSimulating, userToken, soundEnabled]);

  const patientsAhead = Math.max(0, userToken - servingToken);
  const estimatedMins = patientsAhead * 5;

  const getStatusNotice = () => {
    if (patientsAhead === 0) {
      return {
        text: 'Your Turn! Please enter Cabin 02 immediately.',
        color: 'bg-emerald-600 text-white animate-bounce-gentle',
        status: 'CURRENT'
      };
    }
    if (patientsAhead <= 2) {
      return {
        text: 'Leave Home Now! Arrive at hospital waiting lounge.',
        color: 'bg-amber-500 text-slate-950 font-extrabold',
        status: 'LEAVE NOW'
      };
    }
    return {
      text: 'Relax at home or office. We will notify you when 2 patients remain.',
      color: 'bg-blue-100 text-blue-900 font-semibold',
      status: 'RELAX'
    };
  };

  const statusNotice = getStatusNotice();

  return (
    <section id="live-opd" className="py-16 bg-slate-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5 animate-pulse text-red-600" />
            <span>India&apos;s First Live OPD Tracking System</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Check the hospital queue from home. <br className="hidden sm:block" />
            <span className="text-blue-700">Arrive just in time.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            At hospitals running on Curanex, watch the token currently being served, how many patients are ahead, and your estimated wait time in real-time.
          </p>
        </div>

        {/* Live Interactive Queue Simulator Box */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200/90 overflow-hidden">
          
          {/* Top Control Bar */}
          <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base sm:text-lg">Live OPD Simulation Console</h3>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-black px-2 py-0.5 rounded-full border border-emerald-400/30">
                    REALTIME SYNC
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Select a hospital below to observe how patients track OPD visits live.
                </p>
              </div>
            </div>

            {/* Hospital Selector for Demo */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-300 font-semibold hidden sm:inline">Simulate Hospital:</span>
              <select
                value={selectedHospital.id}
                onChange={(e) => {
                  const h = HOSPITALS.find(item => item.id === e.target.value);
                  if (h) setSelectedHospital(h);
                }}
                className="bg-slate-800 text-white text-xs font-bold rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {HOSPITALS.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.cityName})
                  </option>
                ))}
              </select>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all ${
                  soundEnabled ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
                title="Toggle alert chime sound"
              >
                <Volume2 className="w-4 h-4" />
                <span className="hidden md:inline">{soundEnabled ? 'Chime ON' : 'Chime OFF'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Status Display */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Alert banner */}
            <div className={`p-4 rounded-2xl flex items-center justify-between gap-3 text-xs sm:text-sm font-medium shadow-sm transition-all ${statusNotice.color}`}>
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{statusNotice.text}</span>
              </div>
              <span className="shrink-0 text-[10px] font-black uppercase tracking-wider bg-black/20 px-2.5 py-1 rounded-full">
                {statusNotice.status}
              </span>
            </div>

            {/* Main Counters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Box 1: Token Now Being Served */}
              <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100/60 p-5 rounded-2xl border-2 border-emerald-300 text-center relative overflow-hidden shadow-sm">
                <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                  INSIDE CABIN
                </div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-1">
                  Now Serving
                </div>
                <div className="text-4xl sm:text-5xl font-black text-emerald-950 my-2">
                  #{servingToken}
                </div>
                <div className="text-xs font-semibold text-emerald-700">
                  Room 104 &bull; Dr. Ramesh Chandra
                </div>
              </div>

              {/* Box 2: Your OPD Token */}
              <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100/70 p-5 rounded-2xl border-2 border-blue-400 text-center shadow-sm relative">
                <div className="text-xs font-extrabold uppercase tracking-wider text-blue-800 mb-1">
                  Your Token
                </div>
                <div className="text-4xl sm:text-5xl font-black text-blue-900 my-2">
                  #{userToken}
                </div>
                <div className="text-xs font-semibold text-blue-700">
                  Patient: Rajesh Kumar
                </div>
              </div>

              {/* Box 3: Patients Ahead */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-center">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                  Patients Ahead
                </div>
                <div className="text-4xl sm:text-5xl font-black text-slate-800 my-2">
                  {patientsAhead}
                </div>
                <div className="text-xs font-medium text-slate-600">
                  {patientsAhead === 0 ? 'No wait left' : `${patientsAhead} consults in queue`}
                </div>
              </div>

              {/* Box 4: Estimated Wait Time */}
              <div className="bg-amber-50/80 p-5 rounded-2xl border border-amber-200 text-center">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1 flex items-center justify-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Estimated Wait</span>
                </div>
                <div className="text-4xl sm:text-5xl font-black text-amber-950 my-2">
                  {patientsAhead === 0 ? '0m' : `~${estimatedMins}m`}
                </div>
                <div className="text-xs font-semibold text-amber-700">
                  Calculated dynamically
                </div>
              </div>

            </div>

            {/* Notification alert simulator message if present */}
            {lastNotification && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-blue-900 animate-slide-up">
                <Bell className="w-4 h-4 text-blue-600 shrink-0" />
                <span><strong>SMS Alert Dispatched:</strong> {lastNotification}</span>
              </div>
            )}

            {/* Workflow summary steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Book online or walk-in</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Receive your SMS with live tracking URL and unique Token ID.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Track from home or office</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Watch the doctor cabin speed. Leave only when 2 tokens remain.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Walk right into consult</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    Zero wasted hours, zero germ exposure in crowded waiting halls.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Compatible with all smartphones &bull; No app download compulsory</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={onOpenTrackModal}
                  className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Track Your Own Token Now</span>
                </button>

                <button
                  onClick={() => {
                    setServingToken(selectedHospital.currentToken);
                    setUserToken(selectedHospital.currentToken + 4);
                  }}
                  className="p-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors"
                  title="Reset simulation"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
