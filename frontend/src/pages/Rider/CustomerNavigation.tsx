import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";

export default function CustomerNavigation() {
  const [showFullMap, setShowFullMap] = useState(false);
  const navigate = useNavigate();

  // Custom Inline SVGs
  const BackArrowIcon = ({ dark = true }: { dark?: boolean }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={dark ? "#111827" : "white"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );

  const HomeIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00B67A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );

  const PhoneIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );

  const ClockIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );

  const NavigationIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1.5">
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );

  const DeliveryTruckIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#00B67A]">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );

  // Mini Map SVG for Summary Card
  const MiniMapSvg = () => (
    <svg viewBox="0 0 400 180" className="w-full h-full bg-[#E5E9F0]" style={{ borderRadius: "1.25rem" }}>
      <rect x="0" y="0" width="400" height="180" fill="#F4F6F9" />
      <path d="M0 40 Q 120 80 200 30 T 400 60 L 400 180 L 0 180 Z" fill="#EAF0F6" opacity="0.8" />
      <path d="M150 0 L 250 80 L 320 0 Z" fill="#DFE6EE" opacity="0.6" />
      <path d="M 0,90 Q 200,80 400,95" stroke="white" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M 120,0 L 150,180" stroke="white" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M 280,0 L 260,180" stroke="white" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M 270,85 L 340,110" stroke="#00B67A" strokeWidth="4" strokeDasharray="6,4" fill="none" />
      <circle cx="270" cy="85" r="14" fill="#0066CC" fillOpacity="0.15" />
      <circle cx="270" cy="85" r="4.5" fill="#0066CC" />
      <g transform="translate(340,110)">
        <circle cx="0" cy="-12" r="10" fill="#00B67A" />
        <path d="M 0,0 L -4,-8 L 4,-8 Z" fill="#00B67A" />
        <circle cx="0" cy="-12" r="4.5" fill="white" />
      </g>
    </svg>
  );

  // High-Fidelity Street Map SVG for Full Navigation View (en route to client)
  const FullMapSvg = () => (
    <svg viewBox="0 0 375 600" className="w-full h-full bg-[#E5E9F0]">
      {/* Map Terrain */}
      <rect width="375" height="600" fill="#F4F6F9" />
      <path d="M-50 100 Q 100 150 180 80 T 425 120 L 425 650 L -50 650 Z" fill="#EAF0F6" opacity="0.9" />
      <path d="M200 50 L 350 250 L 420 50 Z" fill="#DFE6EE" opacity="0.7" />
      
      {/* Intersecting Streets */}
      <path d="M -50,300 Q 187,280 425,310" stroke="white" strokeWidth="20" fill="none" />
      <path d="M 120,-50 L 170,650" stroke="white" strokeWidth="18" fill="none" />
      <path d="M 290,-50 L 250,650" stroke="white" strokeWidth="18" fill="none" />
      <path d="M -50,150 L 425,135" stroke="white" strokeWidth="14" fill="none" />
      <path d="M -50,480 Q 187,500 425,470" stroke="white" strokeWidth="16" fill="none" />

      {/* Street names */}
      <text x="180" y="80" fill="#9CA3AF" fontSize="9" fontWeight="bold" transform="rotate(78 180 80)">Abdullah Ibn Selim</text>
      <text x="245" y="380" fill="#9CA3AF" fontSize="9" fontWeight="bold" transform="rotate(-85 245 380)">Baljurshi Street</text>
      <text x="160" y="260" fill="#9CA3AF" fontSize="9" fontWeight="bold">Tavola Thalatherin Street</text>
      
      {/* Route line (extended to client) */}
      <path d="M 270,85 L 270,140 L 340,140 L 340,240" stroke="#111827" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 270,85 L 270,140 L 340,140 L 340,240" stroke="#00B67A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Rider blue arrow pointer */}
      <g transform="translate(270,140) rotate(0)">
        <circle cx="0" cy="0" r="16" fill="#0066CC" fillOpacity="0.15" />
        <circle cx="0" cy="0" r="10" fill="#0066CC" fillOpacity="0.3" />
        <path d="M 0,-6 L 6,6 L 0,3 L -6,6 Z" fill="#0066CC" />
      </g>
      
      {/* Target Customer Dot */}
      <circle cx="340" cy="240" r="8" fill="#00B67A" fillOpacity="0.2" />
      <circle cx="340" cy="240" r="5" fill="#00B67A" />
      <circle cx="340" cy="240" r="2.5" fill="white" />
    </svg>
  );

  if (showFullMap) {
    /* FULL SCREEN MAP NAVIGATION TO CLIENT (LEFT SCREEN IN NEW MOCKUP) */
    return (
      <div className="min-h-screen bg-white text-[#111827] relative flex flex-col max-w-xl mx-auto overflow-hidden shadow-2xl">
        {/* Full screen Map Background */}
        <div className="absolute inset-0 z-0">
          <FullMapSvg />
        </div>

        {/* TOP STATUS BAR AND DIRECTIONS HEADER */}
        <div className="relative z-10 p-4 space-y-3 pointer-events-none">
          {/* Top Notch & Info */}
          <div className="flex justify-between items-center text-[12px] font-semibold px-2">
            <span className="text-[#111827] drop-shadow-sm">9:41</span>
            <div className="flex items-center gap-1.5">
              <svg width="17" height="11" viewBox="0 0 17 11" fill="#111827">
                <rect x="0" y="3" width="3" height="8" rx="0.5" />
                <rect x="4.5" y="2" width="3" height="9" rx="0.5" />
                <rect x="9" y="0" width="3" height="11" rx="0.5" />
              </svg>
              <svg width="15" height="11" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" className="h-[12px] w-[12px]">
                <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                <line x1="12" y1="20" x2="12.01" y2="20" strokeWidth="3" />
              </svg>
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
                <rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke="#111827" />
                <rect x="2" y="2" width="12" height="7" rx="1.5" fill="#111827" />
              </svg>
            </div>
          </div>

          {/* Navigation Title row */}
          <div className="flex items-start justify-between mt-2 px-1 pointer-events-auto">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFullMap(false)}
                className="w-10 h-10 rounded-full border border-slate-200/60 bg-white/90 backdrop-blur-md flex items-center justify-center shadow-md hover:bg-white transition shrink-0"
              >
                <BackArrowIcon />
              </button>
              <div>
                <p className="text-[9px] font-bold text-[#6B7280] uppercase tracking-wider leading-none">Deliver to</p>
                <p className="text-sm font-extrabold text-[#111827] drop-shadow-sm mt-0.5">Sarah Johnson</p>
              </div>
            </div>
            <div className="text-right leading-tight">
              <p className="text-sm font-extrabold text-[#111827] drop-shadow-sm">7 min</p>
              <p className="text-[10px] font-bold text-[#6B7280]">2.2 km</p>
            </div>
          </div>

          {/* BLUE DIRECTIONS CARD */}
          <div className="mx-1 bg-[#0066CC] text-white rounded-2xl p-4 shadow-xl flex items-center gap-3.5 pointer-events-auto mt-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8L2 12L6 16" />
                <path d="M22 12H2" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-extrabold leading-tight">Turn Left onto Oak Avenue</p>
              <p className="text-[10px] text-white/80 font-medium mt-0.5">In 250 meters</p>
            </div>
          </div>
        </div>

        {/* BOTTOM FLOATING CARD AND CONTROLS */}
        <div className="absolute bottom-0 inset-x-0 z-10 p-4 space-y-4">
          {/* Re-center button */}
          <div className="flex justify-end pr-1">
            <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xl border border-slate-100 hover:bg-slate-50 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="3"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
              </svg>
            </button>
          </div>

          {/* Bottom Card (Sarah Johnson, phone, chat, button) */}
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-extrabold text-[#111827] text-sm">Sarah Johnson</p>
                <p className="text-[11px] text-[#6B7280] mt-0.5">455 Oak Avenue, Apt 40</p>
              </div>
              <div className="flex gap-2 shrink-0">
                {/* Green Phone Button */}
                <a
                  href="tel:4155550458"
                  className="w-10 h-10 rounded-full bg-[#00B67A] hover:bg-[#009E6A] flex items-center justify-center text-white shadow-md transition"
                >
                  <PhoneIcon />
                </a>
                {/* Orange Message Button */}
                <a
                  href="sms:4155550458"
                  className="w-10 h-10 rounded-full bg-[#FF9500] hover:bg-[#E08500] flex items-center justify-center text-white shadow-md transition"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </a>
              </div>
            </div>

            {/* Arrived at Client Button */}
            <button
              onClick={() => navigate("/rider/otp")}
              className="w-full bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-extrabold h-12 transition-colors shadow-md flex items-center justify-center"
            >
              Arrived at Client
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* RIGHT SCREEN: SUMMARY DELIVERY ACTIVE VIEW */
  return (
    <RiderLayout>
      {/* HEADER ROW */}
      <div className="mb-4 flex items-center gap-4 px-1">
        <button
          onClick={() => navigate("/rider/pickup")}
          className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-sm hover:bg-slate-50 transition shrink-0"
        >
          <BackArrowIcon />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-[#111827]">Order Details</h1>
          <p className="text-[10px] text-[#9CA3AF] font-bold mt-0.5">#ORD123758</p>
        </div>
      </div>

      <div className="space-y-4 pb-10">
        {/* STEPPER / DELIVERY ACTIVE CARD */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#00B67A]/10 flex items-center justify-center shrink-0">
                <DeliveryTruckIcon />
              </div>
              <span className="text-xs font-extrabold text-[#111827]">Delivery Active</span>
            </div>
            <span className="bg-[#E6F8F2] text-[#00B67A] px-2 py-1 rounded-md text-[9px] font-extrabold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00B67A] animate-pulse" />
              LIVE
            </span>
          </div>

          {/* Horizontal Stepper UI */}
          <div className="relative pt-2 px-3">
            <div className="absolute top-[18px] left-8 right-8 h-[3px] bg-slate-100 -z-0" />
            <div className="absolute top-[18px] left-8 w-[65%] h-[3px] bg-[#00B67A] -z-0" />

            <div className="flex justify-between items-start relative z-10">
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#00B67A] flex items-center justify-center text-white font-bold text-[10px]">
                  ✓
                </div>
                <span className="text-[9px] font-bold text-[#00B67A]">Accepted</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#00B67A] flex items-center justify-center text-white font-bold text-[10px]">
                  ✓
                </div>
                <span className="text-[9px] font-bold text-[#00B67A]">Pickup</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 rounded-full border-2 border-[#00B67A] bg-white flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00B67A]" />
                </div>
                <span className="text-[9px] font-bold text-[#00B67A]">On Way</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 rounded-full border border-slate-200 bg-white flex items-center justify-center" />
                <span className="text-[9px] font-bold text-[#9CA3AF]">Delivered</span>
              </div>
            </div>
          </div>
        </div>

        {/* DELIVERY LOCATION CARD WITH MAP */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
          <span className="text-xs font-extrabold text-[#6B7280] block">Delivery Location</span>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#00B67A]/10 flex items-center justify-center shrink-0 mt-0.5">
              <HomeIcon />
            </div>
            <div className="flex-1 space-y-1">
              <p className="font-extrabold text-[#00B67A] text-sm">Sarah Johnson</p>
              <p className="text-[11px] text-[#6B7280]">455 Oak Avenue, Apt 40</p>
            </div>
          </div>

          {/* Mini Map street view */}
          <div className="w-full h-44 rounded-2xl overflow-hidden border border-slate-100">
            <MiniMapSvg />
          </div>

          {/* Start driving to client Button */}
          <button 
            onClick={() => setShowFullMap(true)}
            className="w-full bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-extrabold h-[44px] transition-colors shadow-sm flex items-center justify-center"
          >
            <NavigationIcon />
            Start driving to client
          </button>
        </div>

        {/* ORDER ITEMS CARD */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3.5">
          <span className="text-xs font-extrabold text-[#6B7280] block">Order Items (2)</span>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <div>
                <p className="font-bold text-[#111827]">Paracetamol 500mg</p>
                <p className="text-[10px] text-[#9CA3AF] font-bold mt-0.5">Qty: 1</p>
              </div>
              <span className="font-extrabold text-[#111827]">SAR 10.00</span>
            </div>
            <div className="flex justify-between text-xs pt-3 border-t border-slate-55">
              <div>
                <p className="font-bold text-[#111827]">Cetirizine 10mg</p>
                <p className="text-[10px] text-[#9CA3AF] font-bold mt-0.5">Qty: 1</p>
              </div>
              <span className="font-extrabold text-[#111827]">SAR 43.00</span>
            </div>
          </div>
        </div>

        {/* PAYMENT METHOD CARD */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#6B7280]">Payment Method</span>
            <span className="text-[9px] font-bold text-[#00B67A] bg-[#E6F8F2] border border-[#BFF2E2]/30 px-2 py-0.5 rounded-md">Paid</span>
          </div>
          <div className="space-y-2 text-[11px] text-[#6B7280] font-medium pl-1">
            <div className="flex justify-between">
              <span>Split 1 - Visa1006*</span>
              <span className="font-bold text-[#111827]">SAR 20.00</span>
            </div>
            <div className="flex justify-between">
              <span>Split 2 - ApplePay</span>
              <span className="font-bold text-[#111827]">SAR 28.22</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3.5 border-t border-slate-100">
            <span className="text-xs font-bold text-[#111827]">Grand Total</span>
            <span className="text-[13px] font-extrabold text-[#00B67A]">SAR 48.22</span>
          </div>
        </div>
      </div>
    </RiderLayout>
  );
}
