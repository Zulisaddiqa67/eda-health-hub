import { useState } from "react";
import { Package, Clock, CheckCircle2, Truck, MapPin, Phone, MessageCircle, Shield, Eye, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";

type OrderStatus = "confirmed" | "preparing" | "in_delivery" | "delivered";

interface Order {
  id: string;
  status: OrderStatus;
  pharmacy: string;
  items: { name: string; qty: number }[];
  total: string;
  date: string;
  rider?: string;
  riderPhone?: string;
  otp?: string;
  estimatedTime?: string;
  address: string;
}

const mockOrders: Order[] = [
  {
    id: "ORD-2401", status: "in_delivery", pharmacy: "Pharmacie Centrale",
    items: [{ name: "Paracetamol 500mg", qty: 2 }, { name: "Amoxicilline 1g", qty: 1 }],
    total: "4,500 FCFA", date: "Today, 14:32", rider: "Kouadio Yves", riderPhone: "+225 07 11 22 33",
    otp: "4821", estimatedTime: "12 min", address: "Cocody Angré, Star 8"
  },
  {
    id: "ORD-2398", status: "preparing", pharmacy: "Pharmacie Soleil",
    items: [{ name: "Oméprazole 20mg", qty: 1 }], total: "3,500 FCFA", date: "Today, 13:15",
    estimatedTime: "25 min", address: "Cocody Angré, Star 8"
  },
  {
    id: "ORD-2395", status: "confirmed", pharmacy: "Pharmacie du Port",
    items: [{ name: "Vitamine C 500mg", qty: 3 }], total: "2,700 FCFA", date: "Today, 11:48",
    estimatedTime: "40 min", address: "Cocody Angré, Star 8"
  },
  {
    id: "ORD-2390", status: "delivered", pharmacy: "Pharmacie Sainte-Anne",
    items: [{ name: "Doliprane 1000mg", qty: 1 }, { name: "Ibuprofène 400mg", qty: 2 }],
    total: "3,500 FCFA", date: "Yesterday, 16:20", address: "Cocody Angré, Star 8"
  },
  {
    id: "ORD-2385", status: "delivered", pharmacy: "Pharmacie Centrale",
    items: [{ name: "Amoxicilline 1g", qty: 1 }], total: "2,500 FCFA", date: "Mar 25, 09:10", address: "Cocody Angré, Star 8"
  },
];

const statusConfig: Record<OrderStatus, { label: string; icon: typeof Package; color: string; bg: string }> = {
  confirmed: { label: "Confirmed", icon: CheckCircle2, color: "text-info", bg: "bg-info/10" },
  preparing: { label: "Preparing", icon: Clock, color: "text-warning", bg: "bg-warning/10" },
  in_delivery: { label: "In Delivery", icon: Truck, color: "text-primary", bg: "bg-primary/10" },
  delivered: { label: "Delivered", icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
};

const timelineSteps: OrderStatus[] = ["confirmed", "preparing", "in_delivery", "delivered"];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.3 } }),
};

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(mockOrders[0]);
  const [tab, setTab] = useState<"active" | "history">("active");

  const activeOrders = mockOrders.filter((o) => o.status !== "delivered");
  const historyOrders = mockOrders.filter((o) => o.status === "delivered");
  const displayOrders = tab === "active" ? activeOrders : historyOrders;

  const getStepIndex = (status: OrderStatus) => timelineSteps.indexOf(status);

  return (
    <AppLayout title="My Orders" subtitle="Track and manage your deliveries">
      <div className="max-w-6xl">
        {/* Tabs */}
        <div className="flex items-center gap-1 bg-muted rounded-xl p-1 w-fit mb-6">
          {(["active", "history"] as const).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setSelectedOrder(t === "active" ? activeOrders[0] : historyOrders[0]); }}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? "bg-card text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "active" ? `Active (${activeOrders.length})` : `History (${historyOrders.length})`}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-6">
          {/* Order List */}
          <div className="col-span-2 space-y-3">
            {displayOrders.map((order, i) => {
              const cfg = statusConfig[order.status];
              const isSelected = selectedOrder?.id === order.id;
              return (
                <motion.div
                  key={order.id}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={fadeUp}
                  onClick={() => setSelectedOrder(order)}
                  className={`bg-card rounded-2xl p-4 shadow-card border cursor-pointer transition-all ${
                    isSelected ? "border-primary shadow-elevated" : "border-border hover:shadow-elevated"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary">{order.id}</span>
                    <span className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                      <cfg.icon size={10} /> {cfg.label}
                    </span>
                  </div>
                  <p className="text-sm font-semibold">{order.pharmacy}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {order.items.map((item) => `${item.qty}x ${item.name}`).join(", ")}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
                    <span className="text-sm font-bold">{order.total}</span>
                    <span className="text-[10px] text-muted-foreground">{order.date}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Order Detail */}
          <div className="col-span-3">
            <AnimatePresence mode="wait">
              {selectedOrder && (
                <motion.div
                  key={selectedOrder.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-card rounded-2xl shadow-card border border-border overflow-hidden sticky top-24"
                >
                  {/* Header */}
                  <div className="p-6 border-b border-border">
                    <div className="flex items-center justify-between mb-1">
                      <h2 className="font-display text-lg font-bold">{selectedOrder.id}</h2>
                      {(() => {
                        const cfg = statusConfig[selectedOrder.status];
                        return (
                          <span className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
                            <cfg.icon size={14} /> {cfg.label}
                          </span>
                        );
                      })()}
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedOrder.pharmacy} • {selectedOrder.date}</p>
                  </div>

                  {/* Timeline */}
                  <div className="px-6 py-5">
                    <div className="flex items-center justify-between mb-6">
                      {timelineSteps.map((step, i) => {
                        const cfg = statusConfig[step];
                        const currentIdx = getStepIndex(selectedOrder.status);
                        const isPast = i <= currentIdx;
                        const isCurrent = i === currentIdx;
                        return (
                          <div key={step} className="flex items-center flex-1">
                            <div className="flex flex-col items-center">
                              <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                                isCurrent ? "bg-primary text-primary-foreground shadow-card scale-110" :
                                isPast ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                              }`}>
                                <cfg.icon size={16} />
                              </div>
                              <span className={`text-[10px] mt-1.5 font-medium ${isPast ? "text-foreground" : "text-muted-foreground"}`}>
                                {cfg.label}
                              </span>
                            </div>
                            {i < timelineSteps.length - 1 && (
                              <div className={`flex-1 h-0.5 mx-2 rounded-full mt-[-18px] ${
                                i < currentIdx ? "bg-primary" : "bg-border"
                              }`} />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {selectedOrder.estimatedTime && selectedOrder.status !== "delivered" && (
                      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-5 text-center">
                        <p className="text-xs text-muted-foreground">Estimated delivery</p>
                        <p className="text-xl font-display font-bold text-primary mt-0.5">{selectedOrder.estimatedTime}</p>
                      </div>
                    )}

                    {/* OTP */}
                    {selectedOrder.otp && selectedOrder.status === "in_delivery" && (
                      <div className="bg-card border-2 border-dashed border-primary/30 rounded-2xl p-5 mb-5 text-center">
                        <Shield size={20} className="mx-auto text-primary mb-2" />
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Delivery Verification Code</p>
                        <p className="text-3xl font-display font-bold text-primary tracking-[0.4em] mt-2">{selectedOrder.otp}</p>
                        <p className="text-[10px] text-muted-foreground mt-2">Share this code with the rider to confirm delivery</p>
                      </div>
                    )}

                    {/* Items */}
                    <div className="space-y-2 mb-5">
                      <h3 className="text-sm font-semibold mb-2">Order Items</h3>
                      {selectedOrder.items.map((item) => (
                        <div key={item.name} className="flex items-center justify-between bg-muted rounded-xl px-4 py-3">
                          <span className="text-sm">{item.name}</span>
                          <span className="text-sm font-medium text-muted-foreground">x{item.qty}</span>
                        </div>
                      ))}
                    </div>

                    {/* Delivery Address */}
                    <div className="flex items-center gap-3 bg-muted rounded-xl px-4 py-3 mb-5">
                      <MapPin size={16} className="text-primary shrink-0" />
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-medium">Delivery Address</p>
                        <p className="text-sm font-medium">{selectedOrder.address}</p>
                      </div>
                    </div>

                    {/* Rider / Communication */}
                    {selectedOrder.rider && (
                      <div className="flex items-center gap-3 bg-card border border-border rounded-xl p-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Truck size={18} className="text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold">{selectedOrder.rider}</p>
                          <p className="text-[10px] text-muted-foreground">Your delivery rider</p>
                        </div>
                        <button className="p-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors">
                          <Phone size={16} className="text-primary" />
                        </button>
                        <button className="p-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
                          <MessageCircle size={16} className="text-muted-foreground" />
                        </button>
                      </div>
                    )}

                    {/* Total */}
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                      <span className="text-sm text-muted-foreground">Total</span>
                      <span className="text-xl font-display font-bold">{selectedOrder.total}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Orders;
