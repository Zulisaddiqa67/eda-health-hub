import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";

export default function OTPVerification() {
  const [digits, setDigits] = useState(["6", "9", "0", ""]);
  const [timeLeft, setTimeLeft] = useState(30);
  const navigate = useNavigate();

  // Simple countdown timer logic
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const BackArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDigitChange = (index: number, val: string) => {
    if (!/^[0-9]?$/.test(val)) return;
    const updated = [...digits];
    updated[index] = val;
    setDigits(updated);
  };

  return (
    <RiderLayout>
      {/* HEADER ROW */}
      <div className="mb-6 flex items-center justify-between px-1 relative">
        <button
          onClick={() => navigate("/rider/customer")}
          className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-sm hover:bg-slate-50 transition shrink-0 z-10"
        >
          <BackArrowIcon />
        </button>
        <div className="absolute inset-x-0 text-center pointer-events-none">
          <h1 className="text-base font-extrabold text-[#111827]">OTP</h1>
        </div>
        <div className="w-10 h-10 shrink-0" /> {/* Spacer for centering */}
      </div>

      {/* DELIVERY VERIFICATION CARD */}
      <div className="mx-1 bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm space-y-6 flex flex-col items-center">
        <div className="text-center space-y-2 w-full">
          <h2 className="text-lg font-extrabold text-[#111827]">Delivery Verification</h2>
          <p className="text-[11px] text-[#9CA3AF] max-w-[240px] mx-auto leading-relaxed">
            Please ask Sarah for the 4-digit code sent to her mobile.
          </p>
        </div>

        {/* GTK PREFIX & OTP INPUT BOXES */}
        <div className="flex items-center gap-3.5 pt-2">
          <span className="text-lg font-extrabold text-[#6B7280]">GTK -</span>
          <div className="flex gap-2">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                className={`w-[48px] h-[48px] rounded-xl border text-center text-xl font-extrabold transition-all outline-none ${
                  digit 
                    ? "border-[#00B67A] text-[#00B67A] bg-[#E6F8F2]/20" 
                    : "border-slate-300 focus:border-[#00B67A] text-[#111827]"
                }`}
                style={{ caretColor: "#00B67A" }}
              />
            ))}
          </div>
        </div>

        {/* TIME REMAINING & RESEND LINK */}
        <div className="text-center pt-2 w-full space-y-2">
          <p className="text-[11px] text-[#6B7280] font-bold">
            Time remaining to resend code{" "}
            <span className="text-[#00B67A] font-extrabold">{formatTime(timeLeft)}</span>
          </p>
          <button
            disabled={timeLeft > 0}
            onClick={() => setTimeLeft(30)}
            className={`text-xs font-extrabold underline transition ${
              timeLeft > 0 
                ? "text-[#9CA3AF] cursor-not-allowed" 
                : "text-[#00B67A] hover:text-[#009E6A]"
            }`}
          >
            Resend code
          </button>
        </div>

        {/* COMPLETE DELIVERY BUTTON */}
        <div className="w-full pt-2">
          <button
            onClick={() => navigate("/rider/success")}
            className="w-full bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-extrabold h-12 transition-colors shadow-sm flex items-center justify-center"
          >
            Complete Delivery
          </button>
        </div>
      </div>
    </RiderLayout>
  );
}
