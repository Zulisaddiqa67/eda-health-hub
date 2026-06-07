import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Clock, MapPin, Calendar, Pill, CreditCard, Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";



const steps = [
  { label: "Order Confirmed", time: "10:30 AM", status: "done" as const },
  { label: "Pharmacy Processing", time: "~30 mins", status: "done" as const },
  { label: "Out for Delivery", time: "Your order is on the way", status: "active" as const, sub: "In Progress" },
  { label: "Delivered", time: "Expected 11:50 AM", status: "pending" as const },
];

const items = [
  { name: "Paracetamol 500mg", qty: 2, price: 210.97 },
  { name: "Cetirizine 10mg", qty: 1, price: 210.97 },
];

const TrackOrder = () => {
  const navigate = useNavigate();
  const subtotal = items.reduce((s, i) => s + i.price, 0);
  const deliveryFee = 8;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-4 flex items-center gap-3 sticky top-0 z-10 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1">
          <ArrowLeft size={22} className="text-gray-800" />
        </button>
        <div className="flex-1 text-center">
          <h1 className="text-[17px] font-bold text-gray-900">Track Order</h1>
          <p className="text-[11px] text-gray-400 font-medium">#ORD123784008400</p>
        </div>
        <div className="w-7" />
      </div>

      <div className="px-4 pt-4 space-y-4">
        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-44 rounded-2xl overflow-hidden border border-gray-100" style={{ background: "linear-gradient(135deg, #E6F7F2, #CCF0E6)" }}
        >
          <img
            src="https://maps.googleapis.com/maps/api/staticmap?center=13.0827,80.2707&zoom=14&size=600x300&style=feature:all|saturation:-20"
            alt="Delivery map"
            className="w-full h-full object-cover"
            onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
          />
          <div className="absolute top-3 left-3 bg-white rounded-full px-3 py-1.5 shadow-md flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: "hsl(var(--primary))" }} />
            <span className="text-[11px] font-bold text-gray-800">20 mins to drop</span>
          </div>
          <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center">
            <MapPin size={16} style={{ color: "hsl(var(--primary))" }} />
          </div>
        </motion.div>

        {/* Delivery Status */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-bold text-gray-900">Delivery Status</h2>
            <span
              className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={{ background: "#E6F7F2", color: "hsl(var(--primary))" }}
            >
              Out for delivery
            </span>
          </div>
          <div className="relative">
            {steps.map((s, i) => (
              <div key={i} className="flex gap-3 pb-5 last:pb-0 relative">
                <div className="flex flex-col items-center">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center z-10"
                    style={{
                      background: s.status === "pending" ? "#E5E7EB" : "hsl(var(--primary))",
                      boxShadow: s.status === "active" ? `0 0 0 4px hsl(var(--primary) / 0.18)` : "none",
                    }}
                  >
                    {s.status === "done" ? (
                      <CheckCircle2 size={14} className="text-white" />
                    ) : s.status === "active" ? (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    ) : (
                      <Clock size={12} className="text-gray-500" />
                    )}
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      className="w-0.5 flex-1 mt-1"
                      style={{ background: s.status === "done" ? "hsl(var(--primary))" : "#E5E7EB" }}
                    />
                  )}
                </div>
                <div className="flex-1 -mt-0.5">
                  <p
                    className="text-[14px] font-bold"
                    style={{ color: s.status === "active" ? "hsl(var(--primary))" : s.status === "pending" ? "#9CA3AF" : "#111827" }}
                  >
                    {s.label}
                  </p>
                  <p className="text-[12px] text-gray-500 mt-0.5">{s.time}</p>
                  {s.sub && (
                    <p className="text-[12px] font-semibold mt-0.5" style={{ color: "hsl(var(--primary))" }}>
                      {s.sub}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Driver"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <p className="text-[14px] font-bold text-gray-900">Michael Rodriguez</p>
            <p className="text-[12px] text-gray-500">⭐ 4.8 rating</p>
            <p className="text-[11px] text-gray-400">Vehicle: DL-7C-8234</p>
          </div>
          <a
            href="tel:+1000000000"
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-md"
            style={{ background: "hsl(var(--primary))" }}
          >
            <Phone size={15} className="text-white" />
          </a>
          <button
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-md text-white"
            style={{ background: "#F59E0B" }}
            aria-label="Chat with driver"
          >
            <MessageCircle size={15} />
          </button>
        </div>

        {/* Delivery OTP */}
        <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4">
          <p className="text-[12px] font-semibold text-gray-600">Delivery OTP</p>
          <p className="text-[24px] font-bold tracking-[0.3em] text-blue-700 mt-1">5 7 3 8</p>
          <p className="text-[11px] text-blue-500 mt-1">Share this code with delivery person</p>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-[15px] font-bold text-gray-900 mb-1">Order Details</h2>
          <p className="text-[11px] text-gray-400 font-medium mb-4">#ORD123784008400</p>
          <div className="space-y-3.5">
            <Row icon={Calendar} label="Ordered" value="May 16, 2026 at 01:10 AM" />
            <Row icon={MapPin} label="Delivery Address" value="123 Main St, Apt 4B" />
            <Row icon={Pill} label="Pharmacy" value="MedPlus Pharmacy" />
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#E6F7F2] flex items-center justify-center shrink-0">
                <CreditCard size={15} style={{ color: "hsl(var(--primary))" }} />
              </div>
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 font-medium">Payment Method</p>
                  <p className="text-[13px] font-semibold text-gray-800">Visa ***342</p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#E6F7F2]" style={{ color: "hsl(var(--primary))" }}>
                  Paid
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <h2 className="text-[15px] font-bold text-gray-900 mb-4">Order Items ({items.length})</h2>
          <div className="space-y-3">
            {items.map((it, i) => (
              <div key={i} className="flex justify-between items-start">
                <div>
                  <p className="text-[14px] font-semibold text-gray-900">{it.name}</p>
                  <p className="text-[12px] text-gray-500">Qty: {it.qty}</p>
                </div>
                <p className="text-[13px] font-bold text-gray-900">SAR {it.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-dashed border-gray-200 mt-4 pt-3 space-y-2">
            <Line label="Subtotal" value={`SAR ${subtotal.toFixed(2)}`} />
            <Line label="Delivery Fee" value={`SAR ${deliveryFee.toFixed(2)}`} />
            <div className="flex justify-between pt-2 border-t border-gray-100">
              <span className="text-[14px] font-bold text-gray-900">Total Amount</span>
              <span className="text-[15px] font-bold" style={{ color: "hsl(var(--primary))" }}>
                SAR {total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

const Row = ({ icon: Icon, label, value }: any) => (
  <div className="flex items-start gap-3">
    <div className="w-8 h-8 rounded-lg bg-[#E6F7F2] flex items-center justify-center shrink-0">
      <Icon size={15} style={{ color: "hsl(var(--primary))" }} />
    </div>
    <div>
      <p className="text-[11px] text-gray-400 font-medium">{label}</p>
      <p className="text-[13px] font-semibold text-gray-800">{value}</p>
    </div>
  </div>
);

const Line = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between">
    <span className="text-[12px] text-gray-500">{label}</span>
    <span className="text-[12px] font-semibold text-gray-700">{value}</span>
  </div>
);

export default TrackOrder;
