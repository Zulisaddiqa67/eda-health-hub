import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";

export default function DeliverySuccess() {
  const navigate = useNavigate();

  // Custom Inline SVGs
  const BackArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );

  const CheckCircleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-[#00B67A]">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );

  const DistanceIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00B67A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12s4.48 10 10 10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10" />
      <path d="M12 2a15.3 15.3 0 0 0-4 10 15.3 15.3 0 0 0 4 10" />
      <path d="M2 12h20" />
    </svg>
  );

  const ClockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00B67A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );

  const PinIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );

  const SignatureIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h4L18.5 9.5a2.828 2.828 0 1 0-4-4L4 16v4" />
      <line x1="13.5" y1="6.5" x2="17.5" y2="10.5" />
    </svg>
  );

  return (
    <RiderLayout>
      {/* HEADER ROW */}
      <div className="mb-4 flex items-center justify-between px-1 relative">
        <button
          onClick={() => navigate("/rider")}
          className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-sm hover:bg-slate-50 transition shrink-0 z-10"
        >
          <BackArrowIcon />
        </button>
        <div className="absolute inset-x-0 text-center pointer-events-none">
          <h1 className="text-base font-extrabold text-[#111827]">Order Details</h1>
          <p className="text-[9px] text-[#9CA3AF] font-bold mt-0.5">#ORD123758</p>
        </div>
        <div className="w-10 h-10 shrink-0" />
      </div>

      <div className="space-y-4 pb-10">
        {/* DELIVERED SUCCESSFULLY BANNER */}
        <div className="mx-1 bg-[#E6F8F2]/70 border border-[#BFF2E2]/30 rounded-3xl p-5 flex flex-col items-center text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
            <CheckCircleIcon />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-base font-extrabold text-[#008A5B]">Delivered Successfully</h2>
            <p className="text-[11px] text-[#008A5B]/85 font-medium">Medical supplies delivered successfully</p>
          </div>
        </div>

        {/* TOTAL EARNINGS CARD */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-3">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-[#9CA3AF] tracking-[0.2em] uppercase">Total Earnings</p>
            <p className="text-3xl font-extrabold text-[#111827] flex items-baseline justify-center">
              <span className="text-2xl font-extrabold mr-1">SR</span>
              12.50
            </p>
          </div>
          <span className="bg-[#E6F8F2] text-[#00B67A] px-3 py-1 rounded-full text-[10px] font-bold border border-[#BFF2E2]/30">
            +15% bonus included
          </span>
        </div>

        {/* DISTANCE & TIME SIDE-BY-SIDE STATS */}
        <div className="grid grid-cols-2 gap-3 mx-1">
          {/* Distance */}
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-3">
            <div className="w-8 h-8 rounded-full bg-[#E6F8F2]/60 flex items-center justify-center text-[#00B67A] shrink-0">
              <DistanceIcon />
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#9CA3AF] tracking-wider leading-none">Distance</p>
              <p className="text-sm font-extrabold text-[#111827] mt-1">4.2 km</p>
            </div>
          </div>
          {/* Time */}
          <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-3">
            <div className="w-8 h-8 rounded-full bg-[#E6F8F2]/60 flex items-center justify-center text-[#00B67A] shrink-0">
              <ClockIcon />
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#9CA3AF] tracking-wider leading-none">Time</p>
              <p className="text-sm font-extrabold text-[#111827] mt-1">18 mins</p>
            </div>
          </div>
        </div>

        {/* RECIPIENT VERIFICATION CARD */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                <SignatureIcon />
              </div>
              <div>
                <p className="text-xs font-bold text-[#111827]">Recipient Verified</p>
                <p className="text-xs font-extrabold text-[#00B67A] mt-0.5">Dr. Sarah Johnson</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-[#00B67A] flex items-center justify-center text-white text-xs shadow-sm">
              ✓
            </div>
          </div>

          {/* Pharmacy Location Details inside card */}
          <div className="pt-4 border-t border-slate-100 flex gap-2">
            <div className="mt-0.5 text-[#0066CC]">
              <PinIcon />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#111827]">MediPlus Pharmacy</p>
              <p className="text-[10px] text-[#9CA3AF] font-bold mt-0.5">Pharmacy Dept, Level 2</p>
            </div>
          </div>
        </div>

        {/* GOTO DASHBOARD BUTTONS */}
        <div className="pt-2 px-1 space-y-3 text-center">
          <button
            onClick={() => navigate("/rider")}
            className="w-full bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-extrabold h-12 transition-colors shadow-sm flex items-center justify-center"
          >
            Goto Dashboard
          </button>
          <button
            onClick={() => navigate("/rider")}
            className="text-xs font-extrabold text-[#00B67A] hover:text-[#009E6A] transition underline block mx-auto"
          >
            View Earnings Breakdown
          </button>
        </div>
      </div>
    </RiderLayout>
  );
}
