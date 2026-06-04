import { ArrowRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const ActiveOrderBanner = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Hide on the track-order screen itself
  if (pathname.startsWith("/track-order") || pathname.startsWith("/order-completed")) return null;

  return (
    <div className="px-4 pb-2">
      <div className="max-w-2xl mx-auto flex items-center justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-2.5">
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-blue-900 truncate">Nahda Pharmacy #1024</p>
          <p className="text-[11px] text-blue-700/80 truncate">On the way · Arrives in 15–20 mins</p>
        </div>
        <button
          onClick={() => navigate("/track-order")}
          className="shrink-0 inline-flex items-center gap-1 bg-white text-blue-700 text-[12px] font-semibold px-3 py-1.5 rounded-full border border-blue-100 shadow-sm"
        >
          Track Now <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
};

export default ActiveOrderBanner;
