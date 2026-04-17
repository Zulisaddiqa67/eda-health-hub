import { useState, useEffect } from "react";
import { Package, Clock, CheckCircle2, Truck, MapPin, Phone, MessageCircle, Shield, Eye, ChevronRight, Loader2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type OrderStatus = "CREATED" | "VALIDATED" | "PREPARING" | "READY" | "PICKED_UP" | "DELIVERED";

interface OrderItem {
  medicineId: number;
  medicineName?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface Order {
  id: number;
  status: OrderStatus;
  pharmacyId: number;
  pharmacyName?: string;
  items: OrderItem[];
  totalAmount: number;
  createdAt: string;
  otpCode?: string;
  address?: string; // We'll mock this for now
}

const statusConfig: Record<OrderStatus, { label: string; icon: any; color: string; bg: string }> = {
  CREATED: { label: "Confirmed", icon: CheckCircle2, color: "text-info", bg: "bg-info/10" },
  VALIDATED: { label: "Validated", icon: CheckCircle2, color: "text-info", bg: "bg-info/10" },
  PREPARING: { label: "Preparing", icon: Clock, color: "text-warning", bg: "bg-warning/10" },
  READY: { label: "Ready", icon: Package, color: "text-success", bg: "bg-success/10" },
  PICKED_UP: { label: "In Delivery", icon: Truck, color: "text-primary", bg: "bg-primary/10" },
  DELIVERED: { label: "Delivered", icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
};

const timelineSteps: OrderStatus[] = ["CREATED", "PREPARING", "PICKED_UP", "DELIVERED"];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.3 } }),
};

const mockOrders: Order[] = [
  {
    id: 1001,
    status: "PICKED_UP",
    pharmacyId: 1,
    pharmacyName: "Health Pharmacy",
    items: [
      { medicineId: 1, medicineName: "Doliprane 1000mg", quantity: 2, unitPrice: 1500, totalPrice: 3000 },
      { medicineId: 3, medicineName: "Vitamin C Upsa", quantity: 1, unitPrice: 1200, totalPrice: 1200 }
    ],
    totalAmount: 5200,
    createdAt: new Date().toISOString(),
    otpCode: "8472",
    address: "Rue du Commerce, Plateau, Abidjan"
  },
  {
    id: 1002,
    status: "DELIVERED",
    pharmacyId: 2,
    pharmacyName: "Star Pharmacy",
    items: [
      { medicineId: 4, medicineName: "Ventolin Inhaler", quantity: 1, unitPrice: 4500, totalPrice: 4500 }
    ],
    totalAmount: 5500,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    address: "Boulevard VGE, Marcory"
  },
  {
    id: 1003,
    status: "PREPARING",
    pharmacyId: 5,
    pharmacyName: "North Pharmacy",
    items: [
      { medicineId: 2, medicineName: "Amoxicillin 500mg", quantity: 1, unitPrice: 2500, totalPrice: 2500 },
      { medicineId: 5, medicineName: "Ibuprofen 400mg", quantity: 2, unitPrice: 1800, totalPrice: 3600 }
    ],
    totalAmount: 7100,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    address: "Cocody Centre"
  }
];

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [tab, setTab] = useState<"active" | "history">("active");
  const { token, user } = useAuth();

  const orders = mockOrders;
  const isLoading = false;
  const error = null;

  const activeOrders = orders.filter((o) => o.status !== "DELIVERED");
  const historyOrders = orders.filter((o) => o.status === "DELIVERED");
  const displayOrders = tab === "active" ? activeOrders : historyOrders;

  useEffect(() => {
    if (displayOrders.length > 0 && !selectedOrder) {
      setSelectedOrder(displayOrders[0]);
    }
  }, [displayOrders, selectedOrder]);

  const getStepIndex = (status: OrderStatus) => {
    const idx = timelineSteps.indexOf(status);
    return idx === -1 ? 0 : idx;
  };

  return (
    <AppLayout title="My Orders" subtitle="Track and manage your deliveries">
      <div className="w-full">
        {/* Tabs */}
        <div className="flex items-center gap-1 bg-muted rounded-xl p-1 w-fit mb-6">
          {(["active", "history"] as const).map((t) => (
            <button
              key={t}
              onClick={() => { 
                setTab(t); 
                setSelectedOrder(null); 
              }}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? "bg-card text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t === "active" ? `Active (${activeOrders.length})` : `History (${historyOrders.length})`}
            </button>
          ))}
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Could not load orders. Please try again later.</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Order List */}
          <div className="lg:col-span-2 space-y-3">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center p-12 bg-card rounded-2xl border border-dashed text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-2" />
                <p>Loading orders...</p>
              </div>
            ) : displayOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-12 bg-card rounded-2xl border border-dashed text-muted-foreground text-center">
                <Package className="h-10 w-10 mb-2 opacity-20" />
                <p>No {tab} orders found.</p>
              </div>
            ) : displayOrders.map((order, i) => {
              const cfg = statusConfig[order.status] || statusConfig.CREATED;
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
                    <span className="text-xs font-bold text-primary">ORD-{order.id}</span>
                    <span className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                      <cfg.icon size={10} /> {cfg.label}
                    </span>
                  </div>
                  <p className="text-sm font-semibold">{order.pharmacyName}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {order.items?.map((item) => `${item.quantity}x ${item.medicineName || "Medicine"}`).join(", ")}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
                    <span className="text-sm font-bold">{order.totalAmount.toLocaleString()} FCFA</span>
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Order Detail */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {selectedOrder ? (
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
                      <h2 className="font-display text-lg font-bold">ORD-{selectedOrder.id}</h2>
                      {(() => {
                        const cfg = statusConfig[selectedOrder.status] || statusConfig.CREATED;
                        return (
                          <span className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
                            <cfg.icon size={14} /> {cfg.label}
                          </span>
                        );
                      })()}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {selectedOrder.pharmacyName} • {new Date(selectedOrder.createdAt).toLocaleString()}
                    </p>
                  </div>

                  {/* Timeline */}
                  <div className="px-6 py-5">
                    <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2 px-1">
                      {timelineSteps.map((step, i) => {
                        const cfg = statusConfig[step];
                        const currentIdx = getStepIndex(selectedOrder.status);
                        const isPast = i <= currentIdx;
                        const isCurrent = i === currentIdx;
                        return (
                          <div key={step} className="flex items-center flex-1 min-w-[70px]">
                            <div className="flex flex-col items-center">
                              <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                                isCurrent ? "bg-primary text-primary-foreground shadow-card scale-110" :
                                isPast ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                              }`}>
                                <cfg.icon size={16} />
                              </div>
                              <span className={`text-[9px] mt-1.5 font-medium whitespace-nowrap ${isPast ? "text-foreground" : "text-muted-foreground"}`}>
                                {cfg.label}
                              </span>
                            </div>
                            {i < timelineSteps.length - 1 && (
                              <div className={`flex-1 h-0.5 mx-2 rounded-full mt-[-18px] min-w-[30px] ${
                                i < currentIdx ? "bg-primary" : "bg-border"
                              }`} />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* OTP */}
                    {selectedOrder.otpCode && selectedOrder.status === "PICKED_UP" && (
                      <div className="bg-card border-2 border-dashed border-primary/30 rounded-2xl p-5 mb-5 text-center">
                        <Shield size={20} className="mx-auto text-primary mb-2" />
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Delivery Verification Code</p>
                        <p className="text-3xl font-display font-bold text-primary tracking-[0.4em] mt-2">{selectedOrder.otpCode}</p>
                        <p className="text-[10px] text-muted-foreground mt-2">Share this code with the rider to confirm delivery</p>
                      </div>
                    )}

                    {/* Items */}
                    <div className="space-y-2 mb-5">
                      <h3 className="text-sm font-semibold mb-2">Order Items</h3>
                      {selectedOrder.items?.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-muted rounded-xl px-4 py-3">
                          <span className="text-sm">{item.medicineName || `Medicine #${item.medicineId}`}</span>
                          <span className="text-sm font-medium text-muted-foreground">x{item.quantity}</span>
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

                    {/* Total */}
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                      <span className="text-sm text-muted-foreground">Total</span>
                      <span className="text-xl font-display font-bold">{selectedOrder.totalAmount.toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex h-full items-center justify-center p-12 bg-card/50 rounded-2xl border border-dashed border-border text-muted-foreground">
                  <p>Select an order to view details</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Orders;
