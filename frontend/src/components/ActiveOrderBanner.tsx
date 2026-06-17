import { useNavigate, useLocation } from "react-router-dom";

const ActiveOrderBanner = ({ fixed = true }: { fixed?: boolean }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Only show on home ("/") and health ("/health") screens
  const isHomeOrHealth = pathname === "/" || pathname === "/health";
  if (!isHomeOrHealth) return null;

  return (
    <div className={`${fixed ? "fixed md:hidden z-40" : "absolute z-30"} left-0 right-0 px-4 pb-3`} style={{bottom:"6rem"}}>
      <div
        className="max-w-2xl mx-auto flex items-center justify-between gap-3 rounded-3xl px-5 py-1"
        style={{ 
          background: "#E6F4FE", 
          border: "1.5px solid #BFE0FD", 
          boxShadow: "0 4px 18px rgba(3, 105, 161, 0.05)" 
        }}
      >
        <div className="min-w-0">
          <p className="text-[14.5px] font-bold" style={{ color: "#0F52BA" }}>
            Nahda Pharmacy #1024
          </p>
          <p className="text-[12px] font-medium mt-0.5" style={{ color: "#0091FF" }}>
            On the way <span className="opacity-60">•</span> Arrives in 15–20 mins
          </p>
        </div>
        <button
          onClick={() => navigate("/track-order")}
          className="shrink-0 px-2 py-1  rounded-full bg-white text-[12px] font-bold flex items-center transition-all hover:bg-gray-50"
          style={{ 
            color: "#0091FF",
            border: "1px solid #BFE0FD",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
          }}
        >
          Track Now <span className="text-[13px] font-bold">→</span>
        </button>
      </div>
    </div>
  );
};

export default ActiveOrderBanner;
