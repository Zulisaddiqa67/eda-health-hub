import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, Pill, CreditCard, Phone } from "lucide-react";
import { motion } from "framer-motion";



const items = [
  { name: "Paracetamol 500mg", qty: 2, price: 210.97 },
  { name: "Cetirizine 10mg", qty: 1, price: 210.97 },
];

const OrderCompleted = () => {
  const navigate = useNavigate();
  const subtotal = 45;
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

      <div className="px-4 pt-4 space-y-4 max-w-2xl mx-auto">
        {/* Order Completed card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 border border-gray-100"
        >
          <div className="flex items-start justify-between mb-1">
            <div>
              <h2 className="text-[16px] font-bold text-gray-900">Order Completed</h2>
              <p className="text-[11px] text-gray-400 font-medium mt-0.5">#ORD123784008400</p>
            </div>
            <span
              className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={{ background: "#E6F7F2", color: "hsl(var(--primary))" }}
            >
              Delivered
            </span>
          </div>

          <div className="mt-4 space-y-3.5">
            <Row icon={Clock} label="Ordered" value="May 16, 2026 at 01:10 AM" />
            <Row icon={MapPin} label="Delivery Address" value="123 Main St, Apt 4B" />
            <Row icon={Pill} label="Pharmacy" value="MedPlus Pharmacy" iconBg="#FEF3C7" iconColor="#B45309" />
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#E6F7F2] flex items-center justify-center shrink-0">
                <CreditCard size={15} style={{ color: "hsl(var(--primary))" }} />
              </div>
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-gray-400 font-medium">Payment Method</p>
                  <p className="text-[13px] font-semibold text-gray-800">Visa ***342</p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ background: "#E6F7F2", color: "hsl(var(--primary))" }}>
                  Paid
                </span>
              </div>
            </div>
          </div>
        </motion.div>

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
            className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
            style={{ background: "hsl(var(--primary))" }}
          >
            <Phone size={16} className="text-white" />
          </a>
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

        <button
          onClick={() => navigate("/")}
          className="w-full py-3.5 rounded-2xl bg-white border border-gray-200 text-[14px] font-bold text-gray-800"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

const Row = ({ icon: Icon, label, value, iconBg, iconColor }: any) => (
  <div className="flex items-start gap-3">
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
      style={{ background: iconBg || "#E6F7F2" }}
    >
      <Icon size={15} style={{ color: iconColor || "hsl(var(--primary))" }} />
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

export default OrderCompleted;
