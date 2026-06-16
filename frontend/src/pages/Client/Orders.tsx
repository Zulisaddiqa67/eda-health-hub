import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { cn } from "@/lib/utils";



type StatusKey =
  | "Pending Approval"
  | "Processing"
  | "Out for delivery"
  | "Delivered"
  | "Cancelled"
  | "Rejected"
  | "Payment Timeout";

const statusStyles: Record<StatusKey, { bg: string; color: string }> = {
  "Pending Approval": { bg: "#EEF2FF", color: "#4F46E5" },
  Processing: { bg: "#FEF3C7", color: "#B45309" },
  "Out for delivery": { bg: "#E6F7F2", color: "#00B887" },
  Delivered: { bg: "#E6F7F2", color: "#00B887" },
  Cancelled: { bg: "#FEE2E2", color: "#B91C1C" },
  Rejected: { bg: "#FEE2E2", color: "#B91C1C" },
  "Payment Timeout": { bg: "#FEF3C7", color: "#B45309" },
};

interface ActiveOrder {
  id: string;
  items: number;
  status: StatusKey;
  deliveryType: string;
  eta: string;
  address: string;
  total: number;
}

interface PastOrder {
  id: string;
  items: number;
  date: string;
  status: StatusKey;
  total: number;
}

const activeOrders: ActiveOrder[] = [
  { id: "ORD123456", items: 2, status: "Pending Approval", deliveryType: "Express Delivery", eta: "15-20 min", address: "Al Olaya, Riyadh", total: 180.97 },
  { id: "ORD123400", items: 7, status: "Processing", deliveryType: "Regular Delivery", eta: "30-40 min", address: "Al Olaya, Riyadh", total: 164.97 },
  { id: "ORD123456", items: 8, status: "Out for delivery", deliveryType: "Express Delivery", eta: "15-20 min", address: "Al Olaya, Riyadh", total: 100.97 },
];

const pastOrders: PastOrder[] = [
  { id: "ORD123456", items: 2, date: "15 May, 2026", status: "Delivered", total: 180.97 },
  { id: "ORD123400", items: 7, date: "10 May, 2026", status: "Cancelled", total: 164.97 },
  { id: "ORD123411", items: 8, date: "30 April, 2026", status: "Rejected", total: 100.97 },
  { id: "ORD123434", items: 8, date: "22 April, 2026", status: "Payment Timeout", total: 22.97 },
];

const StatusBadge = ({ status }: { status: StatusKey }) => {
  const s = statusStyles[status];
  return (
    <span
      className="text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
      style={{ background: s.bg, color: s.color }}
    >
      {status}
    </span>
  );
};

const Orders = () => {
  const [tab, setTab] = useState<"active" | "past">("active");
  const navigate = useNavigate();

  return (
    <AppLayout title="My Orders" subtitle="Track your active orders and review order history" hideHeader={true}>
      <div className="max-w-2xl mx-auto w-full animate-in fade-in duration-300">
        {/* Tabs */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {(["active", "past"] as const).map((t) => {
            const isActive = tab === t;
            const label = t === "active" ? `Active (${activeOrders.length})` : "Past Orders";
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "py-3 rounded-xl text-[14px] font-semibold transition-all",
                  isActive ? "text-white shadow-sm" : "bg-white text-gray-700 border border-gray-200"
                )}
                style={isActive ? { background: "hsl(var(--primary))" } : {}}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Active list */}
        {tab === "active" && (
          <div className="space-y-3">
            {activeOrders.map((o, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate("/track-order")}
                className="w-full text-left bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <p className="text-[14px] font-bold text-gray-900">Order {o.id}</p>
                    <p className="text-[12px] text-gray-500 mt-0.5">{o.items} items</p>
                  </div>
                  <StatusBadge status={o.status} />
                </div>

                <div className="bg-gray-50 rounded-xl px-3 py-2.5 mt-3 space-y-1.5">
                  <div className="flex items-center gap-2 text-[12px] text-gray-700">
                    <Truck size={13} className="text-gray-500" />
                    <span className="font-medium">{o.deliveryType}</span>
                    <span className="text-gray-400">•</span>
                    <span>{o.eta}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[12px] text-gray-700">
                    <MapPin size={13} className="text-gray-500" />
                    <span>Delivering to: {o.address}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <span className="text-[13px] font-semibold text-gray-700">Total Amount</span>
                  <span className="text-[15px] font-bold" style={{ color: "hsl(var(--primary))" }}>
                    SAR {o.total.toFixed(2)}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* Past list */}
        {tab === "past" && (
          <div className="space-y-3">
            {pastOrders.map((o, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate(o.status === "Delivered" ? "/order-completed" : "/track-order")}
                className="w-full text-left bg-white rounded-2xl p-4 border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-[14px] font-bold text-gray-900">Order {o.id}</p>
                    <p className="text-[12px] text-gray-500 mt-0.5">{o.items} items</p>
                    <p className="text-[12px] text-gray-500 mt-0.5">{o.date}</p>
                  </div>
                  <StatusBadge status={o.status} />
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <span className="text-[13px] font-semibold text-gray-700">Total Amount</span>
                  <span className="text-[15px] font-bold" style={{ color: "hsl(var(--primary))" }}>
                    SAR {o.total.toFixed(2)}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Orders;
