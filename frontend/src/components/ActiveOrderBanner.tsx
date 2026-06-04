import { useNavigate, useLocation } from "react-router-dom";

const G = "hsl(160, 84%, 39%)";

const ActiveOrderBanner = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (pathname.startsWith("/track-order") || pathname.startsWith("/order-completed")) return null;

  return (
    <div className="px-4 pb-2">
      <div
        className="max-w-2xl mx-auto flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3"
        style={{ border: "1.5px solid #A7F3D0", boxShadow: "0 6px 20px rgba(16,185,129,0.10)" }}
      >
        <div className="min-w-0">
          <p className="text-[14px] font-bold text-gray-900">Active Order # 234728</p>
          <p className="text-[13px] text-gray-600 font-medium">Out for Delivery</p>
          <p className="text-[11px] text-gray-400 mt-0.5">Arrives in 15-20 mins</p>
        </div>
        <button
          onClick={() => navigate("/track-order")}
          className="shrink-0 px-6 py-2.5 rounded-xl text-white text-[14px] font-bold"
          style={{ background: G, boxShadow: `0 4px 14px ${G.replace(")", " / 0.35)")}` }}
        >
          Track
        </button>
      </div>
    </div>
  );
};

export default ActiveOrderBanner;
