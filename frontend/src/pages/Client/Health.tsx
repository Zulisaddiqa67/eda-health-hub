import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageCircle,
  Video,
  CalendarCheck2,
  FileUp,
  Heart,
  Activity,
  Scale,
  Calendar,
  Clock,
} from "lucide-react";
import BottomNav from "../../components/BottomNav";
import ActiveOrderBanner from "../../components/ActiveOrderBanner";



const SERVICES = [
  { id: "chat", label: "Chat with Pharmacist", sub: "Get instant advice", Icon: MessageCircle, bg: "hsl(var(--primary))", fg: "#fff" },
  { id: "video", label: "Video Consultation", sub: "Face-to-face support", Icon: Video, bg: "#3B82F6", fg: "#fff" },
  { id: "book", label: "Book Appointment", sub: "Schedule a visit", Icon: CalendarCheck2, bg: "#8B5CF6", fg: "#fff" },
  { id: "upload", label: "Upload Prescription", sub: "Quick refills", Icon: FileUp, bg: "#F97316", fg: "#fff" },
];

const METRICS = [
  { id: "hr", label: "Heart Rate", value: "72 bpm", Icon: Heart, tone: "normal" },
  { id: "bp", label: "Blood Pressure", value: "120/80", Icon: Activity, tone: "normal" },
  { id: "wt", label: "Weight", value: "75 kg", Icon: Scale, tone: "normal" },
];

const APPOINTMENTS = [
  { name: "Dr. Sarah Johnson", spec: "General Physician", date: "Apr 25, 2026", time: "10:00 AM", status: "Confirmed" },
  { name: "Dr. Ahmed Ali", spec: "Cardiologist", date: "Apr 28, 2026", time: "2:30 PM", status: "Confirmed" },
];

const TIPS = [
  "Take your medications as prescribed",
  "Get 7-8 hours of sleep each night",
  "Exercise for at least 30 minutes daily",
  "Stay hydrated - drink at least 8 glasses of water daily",
];

export default function Health() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("health");

  return (
    <div
      className="relative flex flex-col"
      style={{ height: "844px", background: "#F7F8FA", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Header */}
      <div className="bg-white px-5 pt-5 pb-3 text-center border-b border-gray-100">
        <h1 className="text-[17px] font-bold text-gray-900">Health Hub</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-4" style={{ paddingBottom: 195 }}>
        {/* Welcome banner */}
        <div
          className="rounded-2xl p-4 text-white mb-5"
          style={{ background: `linear-gradient(135deg, hsl(var(--primary)), #009E73)` }}
        >
          <h2 className="text-[16px] font-bold mb-1">Welcome to Your Health Hub</h2>
          <p className="text-[12px] opacity-90 leading-snug">
            Track your health, consult with experts, and manage your wellness journey
          </p>
        </div>

        {/* Quick Services */}
        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Quick Services</h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                if (s.id === "chat" || s.id === "video" || s.id === "book") navigate("/consult");
              }}
              className="bg-white rounded-2xl p-3 flex flex-col items-start text-left"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                style={{ background: s.bg }}
              >
                <s.Icon size={20} color={s.fg} />
              </div>
              <span className="text-[13px] font-bold text-gray-900 leading-tight">{s.label}</span>
              <span className="text-[11px] text-gray-500 mt-0.5">{s.sub}</span>
            </button>
          ))}
        </div>

        {/* Health Metrics */}
        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Health Metrics</h3>
        <div className="flex flex-col gap-2.5 mb-6">
          {METRICS.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl px-4 py-3 flex items-center gap-3"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: `hsl(var(--primary) / 0.1)` }}
              >
                <m.Icon size={18} color={"hsl(var(--primary))"} />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-gray-900">{m.label}</p>
                <p className="text-[12px] text-gray-500">{m.value}</p>
              </div>
              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "#E6F7F2", color: "hsl(var(--primary))" }}
              >
                {m.tone}
              </span>
            </div>
          ))}
        </div>

        {/* Upcoming Appointments */}
        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Upcoming Appointments</h3>
        <div className="flex flex-col gap-2.5 mb-6">
          {APPOINTMENTS.map((a, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-3.5"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
            >
              <div className="flex justify-between items-start mb-1.5">
                <div>
                  <p className="text-[13.5px] font-bold text-gray-900">{a.name}</p>
                  <p className="text-[11.5px] text-gray-500">{a.spec}</p>
                </div>
                <span
                  className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ background: "#DBEAFE", color: "#2563EB" }}
                >
                  {a.status}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 text-[11.5px] text-gray-600">
                  <Calendar size={13} color="#EF4444" />
                  <span>{a.date}</span>
                </div>
                <div className="flex items-center gap-1 text-[11.5px] text-gray-600">
                  <Clock size={13} color="#6B7280" />
                  <span>{a.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Health Tips */}
        <div
          className="rounded-2xl p-4 mb-2"
          style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}
        >
          <h3 className="text-[14px] font-bold mb-2" style={{ color: "#1D4ED8" }}>
            Health Tips
          </h3>
          <ul className="flex flex-col gap-1.5">
            {TIPS.map((t) => (
              <li key={t} className="text-[12px] text-gray-700 flex gap-2">
                <span style={{ color: "#1D4ED8" }}>•</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ActiveOrderBanner fixed={false} />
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
        cartBadge={2}
        bgColor="#F7F8FA"
        fixed={false}
      />
    </div>
  );
}
