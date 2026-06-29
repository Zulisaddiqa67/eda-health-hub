import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";

export default function OrderDetails() {
  const navigate = useNavigate();

  // Custom Inline SVGs
  const BackArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"></line>
      <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
  );

  const LightningIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-[#6A4DFF] shrink-0">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );

  const StoreIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0066CC" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );

  const PinIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00B67A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );

  const PhoneIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1">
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-2">
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );

  return (
    <RiderLayout>
      {/* HEADER ROW */}
      <div className="mb-4 flex items-center gap-4 px-1">
        <button
          onClick={() => navigate("/rider")}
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
        {/* EXPRESS DELIVERY BANNER */}
        <div className="mx-1 bg-[#F5F2FF] border border-[#EBE5FF]/40 rounded-2xl p-4 flex gap-3">
          <div className="w-6 h-6 rounded-full bg-[#E4DCFF]/60 flex items-center justify-center shrink-0 mt-0.5">
            <LightningIcon />
          </div>
          <div>
            <p className="text-xs font-extrabold text-[#6A4DFF]">Express Delivery</p>
            <p className="text-[10px] text-[#6A4DFF]/95 leading-relaxed mt-0.5">
              This order requires priority delivery. Please ensure timely pickup and delivery.
            </p>
          </div>
        </div>

        {/* PICKUP LOCATION CARD */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#6B7280]">Pickup Location</span>
            <span className="bg-[#FFF0EB] text-[#FF5A2B] px-2 py-0.5 rounded-md text-[9px] font-bold border border-[#FFE1D6]/30">New</span>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#0066CC]/10 flex items-center justify-center shrink-0 mt-0.5">
              <StoreIcon />
            </div>
            <div className="flex-1 space-y-1">
              <p className="font-extrabold text-[#0066CC] text-sm">MedPlus Pharmacy</p>
              <p className="text-[11px] text-[#6B7280]">111 Main street, Downtown, CA 94101</p>
              <a href="tel:4155550123" className="text-xs font-bold text-[#0066CC] hover:underline inline-flex items-center mt-1">
                <PhoneIcon />
                (415) 555-0123
              </a>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[10px] text-[#9CA3AF] font-bold">
            <span className="inline-flex items-center">
              <ClockIcon />
              1.3 km away
            </span>
            <span>Estimated time: 10 min</span>
          </div>
        </div>

        {/* DROP OFF LOCATION CARD */}
        <div className="mx-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-3">
          <span className="text-xs font-extrabold text-[#6B7280] block">Drop off Location</span>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#00B67A]/10 flex items-center justify-center shrink-0 mt-0.5">
              <PinIcon />
            </div>
            <div className="flex-1 space-y-1">
              <p className="font-extrabold text-[#111827] text-sm">Sarah Johnson</p>
              <p className="text-[11px] text-[#6B7280]">455 Oak Avenue, Apt 40</p>
              <a href="tel:4155550458" className="text-xs font-bold text-[#0066CC] hover:underline inline-flex items-center mt-1">
                <PhoneIcon />
                (415) 555-0458
              </a>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[10px] text-[#9CA3AF] font-bold">
            <span className="inline-flex items-center">
              <ClockIcon />
              3.2 km away
            </span>
            <span>Estimated time: 23 min</span>
          </div>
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
            <div className="flex justify-between text-xs pt-3 border-t border-slate-50">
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

        {/* CUSTOMER MORE ORDERS BANNER */}
        <div className="mx-1 bg-[#FFF9E6] border border-[#FFE8A3]/40 rounded-2xl p-4 flex flex-col gap-1 text-xs text-[#B25900]">
          <p className="font-extrabold text-[#B25900]">More from This Customer (2)</p>
          <p className="text-[10px] text-[#B25900]/90 leading-relaxed mt-0.5">
            This customer has 2 additional orders from other pharmacies.{" "}
            <span className="font-extrabold underline cursor-pointer">View details.</span>
          </p>
        </div>

        {/* ACCEPT & NAVIGATE BUTTON */}
        <div className="pt-2 px-1">
          <button
            onClick={() => navigate("/rider/pickup")}
            className="w-full bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-extrabold h-12 transition-colors shadow-sm flex items-center justify-center"
          >
            <NavigationIcon />
            Accept & Navigate
          </button>
        </div>
      </div>
    </RiderLayout>
  );
}
