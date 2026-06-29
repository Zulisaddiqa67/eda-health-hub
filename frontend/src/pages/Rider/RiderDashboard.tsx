import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";

export default function RiderDashboard() {
  const [online, setOnline] = useState(false); // Default to offline state as shown in design
  const [activeTab, setActiveTab] = useState("open"); // "open" or "accepted"
  const navigate = useNavigate();

  // Simple outline bell icon for the header
  const BellIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="opacity-90">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  );

  return (
    <RiderLayout>
      {/* GREEN HEADER CONTAINER */}
      <div className="bg-[#00B67A] text-white pt-6 pb-8 px-6 rounded-b-[2.5rem] relative -mx-4 -mt-6">
        {/* Dynamic Notch / Status Bar Space */}
        <div className="flex justify-between items-center text-[12px] font-semibold opacity-90 mb-4 px-1">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <svg width="17" height="11" viewBox="0 0 17 11" fill="white">
              <rect x="0" y="3" width="3" height="8" rx="0.5" />
              <rect x="4.5" y="2" width="3" height="9" rx="0.5" />
              <rect x="9" y="0" width="3" height="11" rx="0.5" />
            </svg>
            {/* WiFi circle icon */}
            <svg width="15" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-[12px] w-[12px]">
              <path d="M5 12.55a11 11 0 0 1 14.08 0" />
              <path d="M1.42 9a16 16 0 0 1 21.16 0" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <line x1="12" y1="20" x2="12.01" y2="20" strokeWidth="3" />
            </svg>
            {/* Battery outline icon */}
            <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
              <rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke="white" />
              <rect x="2" y="2" width="12" height="7" rx="1.5" fill="white" />
              <path d="M20 3.5V7.5" stroke="white" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Profile Row */}
        <div className="flex items-center justify-between mt-2 px-1">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face"
              alt="Steve"
              className="w-10 h-10 rounded-full object-cover border-2 border-white/20 shadow-md"
            />
            <div>
              <p className="text-sm font-bold text-white leading-tight">Hi Steve</p>
              <p className="text-[10px] text-white/70 font-medium mt-0.5">Today, June 7</p>
            </div>
          </div>
          <button className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition">
            <BellIcon />
          </button>
        </div>

        {/* Three Metrics Boxes */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-[#00A870] rounded-2xl py-4 px-2 text-center shadow-sm">
            <p className="text-xl font-extrabold text-white">24</p>
            <p className="text-[11px] font-medium text-white/90 mt-1">Orders</p>
          </div>
          <div className="bg-[#00A870] rounded-2xl py-4 px-2 text-center shadow-sm">
            <p className="text-xl font-extrabold text-white">S 140</p>
            <p className="text-[11px] font-medium text-white/90 mt-1">Earnings</p>
          </div>
          <div className="bg-[#00A870] rounded-2xl py-4 px-2 text-center shadow-sm">
            <p className="text-xl font-extrabold text-white">4.5</p>
            <p className="text-[11px] font-medium text-white/90 mt-1">Hours</p>
          </div>
        </div>
      </div>

      {/* TOGGLE PILL BAR (SPACED BELOW) */}
      <div className="relative mt-4 mx-2 bg-white rounded-full py-3.5 px-6 shadow-md border border-slate-100/50 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          {/* Status Dot */}
          <div className={`h-6 w-6 rounded-full flex items-center justify-center transition-colors duration-300 ${online ? "bg-[#E6F8F2]" : "bg-slate-100"}`}>
            <span className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${online ? "bg-[#00B67A]" : "bg-slate-400"}`} />
          </div>
          <div className="leading-tight">
            <p className={`text-xs font-extrabold ${online ? "text-[#00B67A]" : "text-[#111827]"}`}>{online ? "Online" : "Offline"}</p>
            <p className="text-[9px] font-bold text-[#9CA3AF] mt-0.5">{online ? "Active and ready" : "System on standby"}</p>
          </div>
        </div>
        <div 
          onClick={() => setOnline(!online)}
          className={`w-12 h-6 rounded-full p-0.5 cursor-pointer transition-colors duration-300 flex items-center ${online ? "bg-[#00B67A]" : "bg-slate-200"}`}
          style={{ height: "24px" }}
        >
          <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${online ? "translate-x-6" : "translate-x-0"}`} style={{ width: "20px", height: "20px" }} />
        </div>
      </div>

      {/* CONDITIONAL RENDER BASED ON STATUS */}
      {!online ? (
        /* OFFLINE PROTOCOL INACTIVE STATE */
        <div className="mt-4 mx-2 bg-white rounded-[2rem] p-10 border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm">
            {/* Phone outline SVG with screen */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
              <line x1="8" y1="6" x2="16" y2="6" strokeWidth="1.5" />
            </svg>
          </div>
          <h2 className="mt-5 text-sm font-bold text-[#111827]">Protocol Inactive</h2>
          <p className="mt-1.5 text-[11px] text-[#9CA3AF] max-w-[200px] leading-relaxed">
            Change status to online to start receiving orders.
          </p>
        </div>
      ) : (
        /* ONLINE STATE: ACTIVE ORDERS FILTER AND LIST */
        <div className="mt-4 space-y-4 pb-10">
          {/* Tab Filters */}
          <div className="flex gap-2 px-1">
            <button 
              onClick={() => setActiveTab("open")}
              className={`text-[11px] font-extrabold px-4 py-2 rounded-full shadow-sm transition-all ${
                activeTab === "open" 
                  ? "bg-[#00B67A] text-white" 
                  : "bg-white text-[#6B7280] border border-slate-200"
              }`}
            >
              Open Orders (2)
            </button>
            <button 
              onClick={() => setActiveTab("accepted")}
              className={`text-[11px] font-extrabold px-4 py-2 rounded-full shadow-sm transition-all ${
                activeTab === "accepted" 
                  ? "bg-[#00B67A] text-white" 
                  : "bg-white text-[#6B7280] border border-slate-200"
              }`}
            >
              Accepted Orders (1)
            </button>
          </div>

          {/* Warning count text */}
          <p className="text-[11px] font-bold text-[#FF5A2B] px-1">
            {activeTab === "open" ? "2 orders are waiting to be accepted." : "Complete your accepted deliveries on time."}
          </p>

          {/* Orders list container */}
          <div className="space-y-4">
            {activeTab === "open" ? (
              <>
                {/* Order Card 1 */}
                <div className="mx-2 bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#111827]">Order ORD123456</span>
                      <p className="text-[10px] text-[#9CA3AF] mt-0.5 font-medium">2 items</p>
                    </div>
                    <div className="flex gap-1.5">
                      <span className="bg-[#FFF0EB] text-[#FF5A2B] px-2 py-0.5 rounded-md text-[9px] font-bold border border-[#FFE1D6]/30">New</span>
                      <span className="bg-[#F1EDFF] text-[#6A4DFF] px-2 py-0.5 rounded-md text-[9px] font-bold border border-[#E4DCFF]/30 flex items-center gap-0.5">
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                        </svg>
                        Express
                      </span>
                    </div>
                  </div>

                  {/* Dotted Route Line Map Block */}
                  <div className="flex gap-3 py-1">
                    {/* Visual Track */}
                    <div className="flex flex-col items-center justify-between py-1.5 shrink-0">
                      <span className="w-3.5 h-3.5 rounded-full border-[3.5px] border-[#0066CC] bg-white" />
                      <div className="w-0.5 flex-1 border-l border-dashed border-slate-200 my-1.5" />
                      <span className="w-3.5 h-3.5 rounded-full border-[3.5px] border-[#00B67A] bg-white" />
                    </div>
                    {/* Text Description */}
                    <div className="flex-1 flex flex-col justify-between text-xs space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-extrabold text-[#111827] text-[12px]">Pick up</p>
                          <p className="font-extrabold text-[#0066CC] text-[12px] mt-0.5">MedPlus Pharmacy</p>
                          <p className="text-[9px] text-[#6B7280] mt-0.5">111 Main street, Downtown</p>
                        </div>
                        <span className="text-[10px] text-[#9CA3AF] font-bold shrink-0">1.3 km away</span>
                      </div>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-extrabold text-[#111827] text-[12px]">Drop off</p>
                          <p className="font-extrabold text-[#00B67A] text-[12px] mt-0.5">Sarah Johnson</p>
                          <p className="text-[9px] text-[#6B7280] mt-0.5">455 Oak Avenue, Apt 40</p>
                        </div>
                        <span className="text-[10px] text-[#9CA3AF] font-bold shrink-0">25 min</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs text-[#6B7280] font-bold">Payment Method</span>
                    <span className="text-[9px] font-bold text-[#00B67A] bg-[#E6F8F2] border border-[#BFF2E2]/30 px-2 py-0.5 rounded-md">Paid</span>
                  </div>

                  <div className="space-y-1.5 text-[11px] text-[#6B7280] font-medium pl-1">
                    <div className="flex justify-between">
                      <span>Split 1 - Visa1006*</span>
                      <span className="font-bold text-[#111827]">SAR 20.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Split 2 - ApplePay</span>
                      <span className="font-bold text-[#111827]">SAR 28.22</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-[#111827]">Grand Total</span>
                    <span className="text-[13px] font-extrabold text-[#00B67A]">SAR 48.22</span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <button 
                      onClick={() => navigate("/rider/details")}
                      className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-[#111827] text-[11px] font-bold rounded-xl h-[38px] transition-colors"
                    >
                      View Details
                    </button>
                    <button 
                      onClick={() => navigate("/rider/details")}
                      className="flex-1 bg-[#00B67A] hover:bg-[#009E6A] text-white text-[11px] font-bold rounded-xl h-[38px] transition-colors shadow-sm"
                    >
                      Accept Order
                    </button>
                  </div>
                </div>

                {/* Order Card 2 */}
                <div className="mx-2 bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#111827]">Order ORD123456</span>
                      <p className="text-[10px] text-[#9CA3AF] mt-0.5 font-medium">4 items</p>
                    </div>
                    <div className="flex gap-1.5">
                      <span className="bg-[#FFF0EB] text-[#FF5A2B] px-2 py-0.5 rounded-md text-[9px] font-bold border border-[#FFE1D6]/30">New</span>
                    </div>
                  </div>

                  {/* Dotted Route Line Map Block */}
                  <div className="flex gap-3 py-1">
                    {/* Visual Track */}
                    <div className="flex flex-col items-center justify-between py-1.5 shrink-0">
                      <span className="w-3.5 h-3.5 rounded-full border-[3.5px] border-[#0066CC] bg-white" />
                      <div className="w-0.5 flex-1 border-l border-dashed border-slate-200 my-1.5" />
                      <span className="w-3.5 h-3.5 rounded-full border-[3.5px] border-[#00B67A] bg-white" />
                    </div>
                    {/* Text Description */}
                    <div className="flex-1 flex flex-col justify-between text-xs space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-extrabold text-[#111827] text-[12px]">Pick up</p>
                          <p className="font-extrabold text-[#0066CC] text-[12px] mt-0.5">MedPlus Pharmacy</p>
                          <p className="text-[9px] text-[#6B7280] mt-0.5">111 Main street, Downtown</p>
                        </div>
                        <span className="text-[10px] text-[#9CA3AF] font-bold shrink-0">1.3 km away</span>
                      </div>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-extrabold text-[#111827] text-[12px]">Drop off</p>
                          <p className="font-extrabold text-[#00B67A] text-[12px] mt-0.5">Sarah Johnson</p>
                          <p className="text-[9px] text-[#6B7280] mt-0.5">455 Oak Avenue, Apt 40</p>
                        </div>
                        <span className="text-[10px] text-[#9CA3AF] font-bold shrink-0">25 min</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs text-[#6B7280] font-bold">Payment Method</span>
                    <span className="text-[9px] font-bold text-[#00B67A] bg-[#E6F8F2] border border-[#BFF2E2]/30 px-2 py-0.5 rounded-md">Paid</span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-xs font-bold text-[#111827]">Grand Total</span>
                    <span className="text-[13px] font-extrabold text-[#00B67A]">SAR 48.22</span>
                  </div>
                </div>
              </>
            ) : (
              /* ACCEPTED ORDERS LIST (LEFT SCREEN OF MOCKUP) */
              <div className="mx-2 bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-[#111827]">Order ORD123456</span>
                    <p className="text-[10px] text-[#9CA3AF] mt-0.5 font-medium">4 items</p>
                  </div>
                  <div>
                    <span className="bg-[#E6F0FA] text-[#0066CC] px-2.5 py-1 rounded-md text-[10px] font-extrabold">Accepted</span>
                  </div>
                </div>

                {/* Light Orange Warning Card */}
                <div className="bg-[#FFF9E6] border border-[#FFE8A3]/30 rounded-2xl p-3.5 text-xs text-[#8A5C00] space-y-1">
                  <p className="font-bold text-[#B25900]">Order Under Preparation</p>
                  <p className="text-[11px] text-[#B25900]/80 leading-relaxed">Please arrive for pickup in approx 20 minutes.</p>
                </div>

                {/* Dotted Route Line Map Block */}
                <div className="flex gap-3 py-1">
                  {/* Visual Track */}
                  <div className="flex flex-col items-center justify-between py-1.5 shrink-0">
                    <span className="w-3.5 h-3.5 rounded-full border-[3.5px] border-[#0066CC] bg-white" />
                    <div className="w-0.5 flex-1 border-l border-dashed border-slate-200 my-1.5" />
                    <span className="w-3.5 h-3.5 rounded-full border-[3.5px] border-[#00B67A] bg-white" />
                  </div>
                  {/* Text Description */}
                  <div className="flex-1 flex flex-col justify-between text-xs space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-extrabold text-[#111827] text-[12px]">Pick up</p>
                        <p className="font-extrabold text-[#0066CC] text-[12px] mt-0.5">Nahda Pharmacy</p>
                        <p className="text-[9px] text-[#6B7280] mt-0.5">111 Main street, Downtown</p>
                      </div>
                      <span className="text-[10px] text-[#9CA3AF] font-bold shrink-0">4.1 km away</span>
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-extrabold text-[#111827] text-[12px]">Drop off</p>
                        <p className="font-extrabold text-[#00B67A] text-[12px] mt-0.5">Michael Chen</p>
                        <p className="text-[9px] text-[#6B7280] mt-0.5">678 Pine road, Building 15, Apt 3</p>
                      </div>
                      <span className="text-[10px] text-[#9CA3AF] font-bold shrink-0">16 min</span>
                    </div>
                  </div>
                </div>

                {/* Payment Summary */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-xs text-[#6B7280] font-bold">Payment Method</span>
                  <span className="text-[9px] font-bold text-[#FF4D4D] bg-[#FFF0F0] border border-[#FFE1E1]/30 px-2 py-0.5 rounded-md">UnPaid</span>
                </div>

                <div className="space-y-1.5 text-[11px] text-[#6B7280] font-medium pl-1">
                  <div className="flex justify-between">
                    <span>Cash on delivery</span>
                    <span className="font-bold text-[#111827]">SAR 55.00</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-xs font-bold text-[#111827]">Grand Total</span>
                  <span className="text-[13px] font-extrabold text-[#00B67A]">SAR 55.22</span>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => navigate("/rider/details")}
                    className="flex-1 bg-white hover:bg-slate-50 border border-slate-200 text-[#111827] text-[11px] font-bold rounded-xl h-[38px] transition-colors"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => navigate("/rider/pickup")}
                    className="flex-1 bg-[#00B67A] hover:bg-[#009E6A] text-white text-[11px] font-bold rounded-xl h-[38px] transition-colors shadow-sm flex items-center justify-center gap-1"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="3 11 22 2 13 21 11 13 3 11" />
                    </svg>
                    Navigate
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </RiderLayout>
  );
}
