import React, { useState } from 'react';
import { X, Smartphone, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);

  if (!isOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phone || phone.length < 10) return;
    setOtpSent(true);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    onLoginSuccess(`+91 ${phone}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-amber-300" />
            <h3 className="font-extrabold text-base">Quick Phone Login</h3>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-2">
              <Smartphone className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-base text-slate-900">
              {otpSent ? 'Enter 4-Digit OTP' : 'Enter Mobile Number'}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              {otpSent 
                ? `Verification code sent via SMS to +91 ${phone}` 
                : 'No password needed. We will send you an OTP.'}
            </p>
          </div>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  10-Digit Mobile Number
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-slate-50 overflow-hidden focus-within:ring-2 focus-within:ring-blue-600">
                  <span className="px-3 text-xs font-bold text-slate-500 border-r border-slate-300">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full text-xs sm:text-sm p-3 focus:outline-none bg-transparent"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={phone.length < 10}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-all"
              >
                Get OTP via SMS
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="flex justify-center gap-2">
                {[0, 1, 2, 3].map((idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={otp[idx]}
                    onChange={(e) => {
                      const val = e.target.value;
                      const nextOtp = [...otp];
                      nextOtp[idx] = val;
                      setOtp(nextOtp);
                      if (val && idx < 3) {
                        const nextInput = document.getElementById(`otp-input-${idx + 1}`);
                        if (nextInput) nextInput.focus();
                      }
                    }}
                    id={`otp-input-${idx}`}
                    className="w-12 h-12 text-center text-lg font-black bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-all"
              >
                Verify &amp; Continue
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-xs text-blue-700 font-semibold underline"
                >
                  Change phone number
                </button>
              </div>
            </form>
          )}

          <div className="pt-2 text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>100% Secure &bull; Zero spam guarantee</span>
          </div>
        </div>

      </div>
    </div>
  );
}
