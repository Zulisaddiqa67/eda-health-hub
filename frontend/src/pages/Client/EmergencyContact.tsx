import { useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, Shield, Flame, Cross, MapPin, Navigation } from "lucide-react";
import BottomNav from "../../components/BottomNav";
import { useState } from "react";

const HOTLINES = [
  { id: 1, label: "Police", sub: "Tap to call 911", Icon: Shield, color: "#3B82F6", bg: "#EFF6FF" },
  { id: 2, label: "Fire Department", sub: "Tap to call 911", Icon: Flame, color: "#EF4444", bg: "#FEF2F2" },
  { id: 3, label: "Ambulance", sub: "Tap to call 911", Icon: Cross, color: "#10B981", bg: "#ECFDF5" },
];

const HOSPITALS = [
  { id: 1, name: "City General Hospital", dist: "1.2 km away", tag: "24/7 ER" },
  { id: 2, name: "Central Medical Center", dist: "2.5 km away", tag: "24/7 ER" },
  { id: 3, name: "Community Health Clinic", dist: "3.1 km away", tag: "" },
];

export default function EmergencyContact() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("home");

  const call = (n = "911") => {
    window.location.href = `tel:${n}`;
  };

  return (
    <div
      className="relative flex flex-col"
      style={{ minHeight: "844px", background: "#F7F8FA", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* HEADER */}
      <div className="px-5 pt-5 pb-5 text-white" style={{ background: "#EF4444" }}>
        <div className="flex items-center gap-3 mb-1">
          <button onClick={() => navigate(-1)} className="text-white">
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-[17px] font-bold">Emergency Services</h1>
        </div>
        <p className="text-[12px] opacity-90 pl-8">Quick access to emergency help</p>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: 100 }}>
        {/* Emergency Hotlines */}
        <div className="px-4 pt-4">
          <div
            className="rounded-2xl p-4 bg-white"
            style={{ border: "1.5px solid #FCA5A5", boxShadow: "0 2px 10px rgba(239,68,68,0.06)" }}
          >
            <p className="text-[14px] font-bold mb-3" style={{ color: "#EF4444" }}>
              Emergency Hotlines
            </p>
            <div className="flex flex-col gap-2.5">
              {HOTLINES.map((h) => (
                <button
                  key={h.id}
                  onClick={() => call()}
                  className="flex items-center gap-3 bg-white rounded-xl p-3 w-full text-left"
                  style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: h.bg }}
                  >
                    <h.Icon size={22} color={h.color} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-semibold text-gray-900">{h.label}</p>
                    <p className="text-[11.5px] text-gray-500">{h.sub}</p>
                  </div>
                  <Phone size={20} color="#EF4444" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Nearest Hospitals */}
        <div className="px-4 pt-5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[15px] font-bold text-gray-900">Nearest Hospitals</span>
            <button className="flex items-center gap-1 text-[12px] font-semibold text-gray-600">
              <Navigation size={13} />
              View on Map
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {HOSPITALS.map((h) => (
              <div
                key={h.id}
                className="bg-white rounded-2xl p-3.5"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid #F3F4F6" }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[13.5px] font-semibold text-gray-900">{h.name}</span>
                  {h.tag && (
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                      style={{ background: "#FEE2E2", color: "#DC2626" }}
                    >
                      {h.tag}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 mb-2.5">
                  <MapPin size={12} color="#6B7280" />
                  <span className="text-[11.5px] text-gray-500">{h.dist}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => call()}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-white text-[13px] font-semibold"
                    style={{ background: "#EF4444" }}
                  >
                    <Phone size={14} />
                    Call Now
                  </button>
                  <button className="px-4 py-2 rounded-lg text-[13px] font-semibold text-gray-700 bg-gray-100">
                    Directions
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety & Privacy */}
        <div className="px-4 pt-5">
          <div
            className="bg-white rounded-2xl p-4"
            style={{ border: "1px solid #D1FAE5" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "#ECFDF5" }}
              >
                <Shield size={15} color="#10B981" />
              </div>
              <span className="text-[13.5px] font-bold text-gray-900">Safety & Privacy</span>
            </div>
            <ul className="text-[12px] text-gray-600 space-y-1 pl-2">
              <li>• All calls are secure and encrypted</li>
              <li>• Your location is only shared when you initiate a call</li>
              <li>• Emergency services are verified and licensed</li>
            </ul>
          </div>
        </div>

        {/* Important Notice */}
        <div className="px-4 pt-4">
          <div
            className="rounded-2xl p-4"
            style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}
          >
            <p className="text-[13px] font-bold mb-1" style={{ color: "#1D4ED8" }}>
              Important Notice
            </p>
            <p className="text-[11.5px] text-gray-600 leading-relaxed">
              In a life-threatening emergency, always call emergency services immediately. This app is designed to
              complement, not replace, emergency medical services.
            </p>
          </div>
        </div>
      </div>

      <BottomNav
        activeTab={tab}
        onChange={(t) => {
          if (t === "home") return navigate("/");
          if (t === "health") return navigate("/health");
          if (t === "cart") return navigate("/cart");
          if (t === "orders") return navigate("/orders");
          if (t === "profile") return navigate("/profile");
          setTab(t);
        }}
        bgColor="#FFFFFF"
        fixed={false}
      />
    </div>
  );
}
