import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Clock, CheckCircle2, Truck, MapPin } from "lucide-react";


const G_BG = "hsl(160, 70%, 95%)";

type OrderCard = {
  pharmacy: string;
  orderId: string;
  status: "pending" | "accepted";
  items: number;
  discount?: { code: string; label: string };
  subtotal: number;
  extraLabel: string;
  extraValue: number;
  total: number;
  delivery: string;
  eta: string;
  address: string;
  progressStep?: number;
  progressTotal?: number;
};

const orders: OrderCard[] = [
  {
    pharmacy: "MediPlus Pharmacy",
    orderId: "ORD-1779455422-1",
    status: "pending",
    items: 2,
    discount: { code: "FRIENDS", label: "10% (SAR 13.30)" },
    subtotal: 43.3,
    extraLabel: "Express Delivery",
    extraValue: 18.22,
    total: 48.22,
    delivery: "Express Delivery",
    eta: "15-20 min",
    address: "Al Olaya, Riyadh",
  },
  {
    pharmacy: "NahdaCare Pharmacy",
    orderId: "ORD-15578422-4",
    status: "accepted",
    items: 1,
    subtotal: 43.3,
    extraLabel: "VAT",
    extraValue: 18.22,
    total: 48.22,
    delivery: "Regular Delivery",
    eta: "40-50 min",
    address: "Al Olaya, Riyadh",
    progressStep: 1,
    progressTotal: 4,
  },
];

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as {
    orderNumber?: string;
    paymentMethod?: string;
    address?: string;
    eta?: string;
    itemsCount?: number;
    subtotal?: number;
    total?: number;
  } | null;

  const displayOrders: OrderCard[] = state?.orderNumber
    ? [
        {
          pharmacy: "MediPlus Pharmacy",
          orderId: state.orderNumber,
          status: "pending",
          items: state.itemsCount || 1,
          subtotal: state.subtotal || 184.97,
          extraLabel: "Express Delivery",
          extraValue: 8.00,
          total: state.total || 192.97,
          delivery: "Express Delivery",
          eta: state.eta || "30-45 minutes",
          address: state.address || "Al Olaya, Riyadh",
        },
      ]
    : orders;

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-8">
      <div className="px-4 pt-6 space-y-4 max-w-md mx-auto">
        {/* Success Banner */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-6 text-center border"
          style={{ background: G_BG, borderColor: "hsl(160, 60%, 85%)" }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3"
            style={{ background: "white" }}
          >
            <Check size={28} style={{ color: "hsl(var(--primary))" }} strokeWidth={3} />
          </motion.div>
          <h1 className="text-[18px] font-bold" style={{ color: "hsl(var(--primary))" }}>
            Order Placed!
          </h1>
          <p className="text-[13px] text-gray-600 mt-0.5">Your orders are being processed</p>
        </motion.div>

        {displayOrders.map((o, idx) => (
          <motion.div
            key={o.orderId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + idx * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
          >
            {/* Header */}
            <div
              className="px-5 pt-4 pb-3"
              style={{
                background:
                  o.status === "pending"
                    ? "hsl(35, 100%, 97%)"
                    : o.status === "accepted"
                    ? G_BG
                    : "white",
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">{o.pharmacy}</h2>
                  <p className="text-[11px] text-gray-500 mt-0.5">Order ID: {o.orderId}</p>
                </div>
                <div className="flex items-center gap-1">
                  {o.status === "pending" ? (
                    <>
                      <Clock size={13} className="text-orange-500" />
                      <span className="text-[12px] font-semibold text-orange-500">Order Pending</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={13} style={{ color: "hsl(var(--primary))" }} />
                      <span className="text-[12px] font-semibold" style={{ color: "hsl(var(--primary))" }}>
                        Order Accepted
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Progress */}
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-gray-600">Order Progress</span>
                  {o.progressStep && (
                    <span className="text-[11px] font-semibold text-gray-700">
                      Step {o.progressStep} of {o.progressTotal}
                    </span>
                  )}
                </div>
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => {
                    const filled = o.status === "accepted" && i < (o.progressStep ?? 0);
                    return (
                      <div
                        key={i}
                        className="flex-1 h-1.5 rounded-full"
                        style={{ background: filled ? "hsl(var(--primary))" : "#E5E7EB" }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="px-5 py-4 space-y-2.5">
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-700 font-medium">Items ({o.items})</span>
              </div>

              {o.discount && (
                <div className="flex justify-between items-center text-[13px]">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Discount</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded border border-gray-300 text-gray-700">
                      {o.discount.code}
                    </span>
                  </div>
                  <span className="font-semibold" style={{ color: "hsl(var(--primary))" }}>
                    {o.discount.label}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-[13px]">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold text-gray-800">SAR {o.subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-[13px]">
                <span className="text-gray-600">{o.extraLabel}</span>
                <span className="font-semibold text-gray-800">SAR {o.extraValue.toFixed(2)}</span>
              </div>

              <div className="flex justify-between pt-2.5 border-t border-gray-100">
                <span className="text-[14px] font-bold text-gray-900">Total</span>
                <span className="text-[15px] font-bold" style={{ color: "hsl(var(--primary))" }}>
                  SAR {o.total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="mx-5 mb-4 rounded-xl bg-gray-50 px-3 py-2.5 space-y-1.5">
              <div className="flex items-center gap-2 text-[12px] text-gray-700">
                <Truck size={14} className="text-gray-500" />
                <span className="font-medium">{o.delivery}</span>
                <span className="text-gray-400">•</span>
                <span>{o.eta}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-gray-700">
                <MapPin size={14} className="text-gray-500" />
                <span>Delivering to: {o.address}</span>
              </div>
            </div>

            <div className="px-5 pb-5">
              <button
                onClick={() => navigate("/track-order")}
                className="w-full py-3 rounded-xl text-white text-[14px] font-bold shadow-sm"
                style={{ background: "hsl(var(--primary))" }}
              >
                Track Order
              </button>
            </div>
          </motion.div>
        ))}

        {/* Footer actions */}
        <div className="pt-2 space-y-2.5">
          <button
            onClick={() => navigate("/")}
            className="w-full py-3.5 rounded-xl text-white text-[14px] font-bold shadow-sm"
            style={{ background: "hsl(var(--primary))" }}
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full py-3.5 rounded-xl bg-white border border-gray-200 text-[14px] font-bold text-gray-800"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
