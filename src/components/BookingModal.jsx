import React, { useState } from 'react';
import { 
  X, 
  CalendarCheck, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  CreditCard, 
  Radio, 
  Video, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function BookingModal({ isOpen, onClose, hospital, onConfirmBooking }) {
  const [step, setStep] = useState(1); // 1: Type & Slot, 2: Patient Info, 3: Confirmation
  const [consultType, setConsultType] = useState('opd'); // 'opd' | 'video'
  const [selectedDate, setSelectedDate] = useState('Today, 21 Nov');
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM');
  const [patientData, setPatientData] = useState({
    name: '',
    phone: '',
    age: '',
    gender: 'Male',
    symptom: '',
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  if (!isOpen || !hospital) return null;

  const dates = ['Today, 21 Nov', 'Tomorrow, 22 Nov', 'Sat, 23 Nov'];
  const slots = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM'];

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (!patientData.name || !patientData.phone) return;
      
      const generatedToken = hospital.currentToken + Math.floor(Math.random() * 5) + 3;
      const confirmation = {
        tokenNumber: generatedToken,
        hospitalName: hospital.name,
        branch: hospital.branch,
        consultType: consultType === 'opd' ? 'In-Hospital OPD' : 'Online Video Consult',
        date: selectedDate,
        time: selectedSlot,
        patientName: patientData.name,
        patientPhone: patientData.phone,
        fee: hospital.consultationFee,
        bookingId: `CNX-${Math.floor(100000 + Math.random() * 900000)}`
      };
      setBookingConfirmed(confirmation);
      setStep(3);
      if (onConfirmBooking) onConfirmBooking(confirmation);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
                Step {step} of 3
              </span>
              <h3 className="font-extrabold text-base sm:text-lg">Book Consultation</h3>
            </div>
            <p className="text-xs text-blue-200 mt-0.5 truncate max-w-xs">
              {hospital.name} &bull; {hospital.branch}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Mode & Slot Selection */}
        {step === 1 && (
          <div className="p-6 overflow-y-auto space-y-5">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">
                Choose Consultation Type:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConsultType('opd')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    consultType === 'opd'
                      ? 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Radio className="w-4 h-4 text-red-600 animate-pulse" />
                    <span className="text-xs font-black text-slate-900">In-Hospital OPD</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Visit hospital with Live Token tracking.
                  </p>
                  <div className="mt-2 text-xs font-bold text-blue-700">
                    Fee: ₹{hospital.consultationFee}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setConsultType('video')}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    consultType === 'video'
                      ? 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Video className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-black text-slate-900">Video Consult</span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Consult doctor online with digital Rx.
                  </p>
                  <div className="mt-2 text-xs font-bold text-blue-700">
                    Fee: ₹{hospital.consultationFee - 100}
                  </div>
                </button>
              </div>
            </div>

            {/* Select Date */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">
                Select Date:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {dates.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDate(d)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      selectedDate === d
                        ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Select Time Slot */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">
                Available Time Slots:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSlot(s)}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-semibold border transition-all ${
                      selectedSlot === s
                        ? 'bg-blue-700 text-white border-blue-700 font-bold shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleNextStep}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-all mt-4"
            >
              Continue to Patient Details
            </button>
          </div>
        )}

        {/* Step 2: Patient Details */}
        {step === 2 && (
          <form onSubmit={handleNextStep} className="p-6 overflow-y-auto space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Patient Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                value={patientData.name}
                onChange={(e) => setPatientData({...patientData, name: e.target.value})}
                className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Mobile Number (For SMS &amp; Token Alerts) *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={patientData.phone}
                onChange={(e) => setPatientData({...patientData, phone: e.target.value})}
                className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Age
                </label>
                <input
                  type="number"
                  placeholder="e.g. 34"
                  value={patientData.age}
                  onChange={(e) => setPatientData({...patientData, age: e.target.value})}
                  className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Gender
                </label>
                <select
                  value={patientData.gender}
                  onChange={(e) => setPatientData({...patientData, gender: e.target.value})}
                  className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Primary Symptom / Health Concern
              </label>
              <input
                type="text"
                placeholder="e.g. Persistent fever &amp; back pain"
                value={patientData.symptom}
                onChange={(e) => setPatientData({...patientData, symptom: e.target.value})}
                className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50"
              />
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-3 rounded-xl transition-colors"
              >
                Back
              </button>

              <button
                type="submit"
                className="w-2/3 bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-all"
              >
                Confirm &amp; Generate Token
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Instant Confirmation Card */}
        {step === 3 && bookingConfirmed && (
          <div className="p-6 overflow-y-auto space-y-5 animate-slide-up text-center">
            
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-xl font-black text-slate-900">
                Appointment Confirmed!
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Booking ID: <strong className="text-slate-800">{bookingConfirmed.bookingId}</strong>
              </p>
            </div>

            {/* Simulated Live Token Pass */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-dashed border-blue-300 rounded-3xl p-5 text-left space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-blue-200">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">
                  {bookingConfirmed.consultType}
                </span>
                <span className="bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full animate-pulse">
                  LIVE TOKEN
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500 font-semibold">Your Token Number</div>
                  <div className="text-4xl font-black text-blue-900">
                    #{bookingConfirmed.tokenNumber}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500 font-semibold">Scheduled Slot</div>
                  <div className="text-sm font-bold text-slate-800">
                    {bookingConfirmed.date}
                  </div>
                  <div className="text-xs text-blue-700 font-bold">
                    {bookingConfirmed.time}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-blue-200 text-xs text-slate-700 space-y-1">
                <div><strong>Patient:</strong> {bookingConfirmed.patientName}</div>
                <div><strong>Hospital:</strong> {bookingConfirmed.hospitalName}</div>
                <div><strong>Mobile:</strong> {bookingConfirmed.patientPhone}</div>
              </div>
            </div>

            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-900 text-left">
              📱 An SMS confirmation with your live tracking URL has been dispatched. Track your token anytime from the home page.
            </div>

            <button
              onClick={onClose}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-sm py-3 rounded-xl shadow-md transition-all"
            >
              Done &amp; Return to Home
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
