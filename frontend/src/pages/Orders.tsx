import { useState, useEffect } from "react";
import { Package, Clock, CheckCircle2, Truck, MapPin, Phone, MessageCircle, Shield, Eye, ChevronRight, Loader2, AlertCircle, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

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
  PREPARING: { label: "Preparing", icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
  READY: { label: "Ready", icon: Package, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  PICKED_UP: { label: "In Delivery", icon: Truck, color: "text-primary", bg: "bg-primary/10" },
  DELIVERED: { label: "Delivered", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
    <AppLayout title="Order Tracking" subtitle="Real-time status of your pharmaceutical deliveries">
      <div className="w-full animate-in fade-in duration-500">
        {/* Tabs */}
        <div className="flex items-center gap-1.5 bg-muted/50 rounded-2xl p-1.5 w-fit mb-8 border border-border text-center justify-center mx-auto sm:mx-0">
          {(["active", "history"] as const).map((t) => (
            <button
              key={t}
              onClick={() => { 
                setTab(t); 
                setSelectedOrder(null); 
              }}
              className={cn(
                "px-6 py-2.5 rounded-xl text-[13px] font-bold transition-all capitalize whitespace-nowrap",
                tab === t ? "bg-card text-primary shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t === "active" ? `Shipments (${activeOrders.length})` : `Delivered (${historyOrders.length})`}
            </button>
          ))}
        </div>

        {error && (
          <Alert variant="destructive" className="mb-8 rounded-2xl border-destructive/20 bg-destructive/5">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle className="font-bold">Protocol Error</AlertTitle>
            <AlertDescription className="text-sm font-medium">Could not synchronize order ledger. Please verify connection.</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Order List */}
          <div className="lg:col-span-2 space-y-4">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center p-16 bg-card rounded-2xl border border-dashed border-border text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-4 opacity-40 text-primary" />
                <p className="text-sm font-bold uppercase tracking-widest">Awaiting Ledger...</p>
              </div>
            ) : displayOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-16 bg-card rounded-2xl border border-dashed border-border text-muted-foreground text-center">
                <Package className="h-12 w-12 mb-4 opacity-20" />
                <p className="font-bold text-foreground">Registry Empty</p>
                <p className="text-sm mt-1">No {tab} orders found in your history.</p>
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
                  className={cn(
                    "bg-card rounded-2xl p-5 shadow-sm border cursor-pointer transition-all duration-300",
                    isSelected ? "border-primary ring-4 ring-primary/5 shadow-md scale-[1.02]" : "border-border hover:shadow-md hover:border-primary/20"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold text-primary bg-primary/5 px-2.5 py-1 rounded-lg border border-primary/10">#ORD-{order.id}</span>
                    <Badge variant={isSelected ? "secondary" : "outline"} className={cn("text-[9px] font-bold px-2 py-0.5 rounded-lg border-none uppercase tracking-widest", cfg.bg, cfg.color)}>
                      {cfg.label}
                    </Badge>
                  </div>
                  <p className="text-[15px] font-bold text-foreground">{order.pharmacyName}</p>
                  <p className="text-xs text-muted-foreground mt-1.5 font-medium line-clamp-1">
                    {order.items?.map((item) => `${item.quantity}x ${item.medicineName || "Medicine"}`).join(", ")}
                  </p>
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/50">
                    <span className="text-base font-bold text-primary">{order.totalAmount.toLocaleString()} <span className="text-[10px] text-muted-foreground uppercase">FCFA</span></span>
                    <span className="text-[10px] text-muted-foreground font-bold flex items-center gap-1.5">
                      <Calendar size={12} />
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
                  className="bg-card rounded-[32px] shadow-sm border border-border overflow-hidden sticky top-24"
                >
                  {/* Header */}
                  <div className="p-8 border-b border-border/50 bg-muted/5">
                    <div className="flex items-center justify-between mb-2">
                       <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                                <Package size={20} className="text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold tracking-tight">Order #ORD-{selectedOrder.id}</h2>
                       </div>
                      {(() => {
                        const cfg = statusConfig[selectedOrder.status] || statusConfig.CREATED;
                        return (
                          <Badge className={cn("text-[10px] font-bold px-3 py-1.5 rounded-xl border-none uppercase tracking-widest", cfg.bg, cfg.color)}>
                            {cfg.label}
                          </Badge>
                        );
                      })()}
                    </div>
                    <p className="text-sm text-muted-foreground font-medium ml-13 flex items-center gap-2">
                      {selectedOrder.pharmacyName} <span className="opacity-20">•</span> {new Date(selectedOrder.createdAt).toLocaleString()}
                    </p>
                  </div>

                  {/* Timeline */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-12 overflow-x-auto pb-4 no-scrollbar">
                      {timelineSteps.map((step, i) => {
                        const cfg = statusConfig[step];
                        const currentIdx = getStepIndex(selectedOrder.status);
                        const isPast = i <= currentIdx;
                        const isCurrent = i === currentIdx;
                        return (
                          <div key={step} className="flex items-center flex-1 min-w-[90px]">
                            <div className="flex flex-col items-center">
                              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500", 
                                isCurrent ? "bg-primary text-white shadow-lg shadow-primary/30 scale-110" :
                                isPast ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                              )}>
                                <cfg.icon size={20} />
                              </div>
                              <span className={cn("text-[10px] mt-3 font-bold uppercase tracking-widest leading-none", isPast ? "text-foreground" : "text-muted-foreground/50")}>
                                {cfg.label}
                              </span>
                            </div>
                            {i < timelineSteps.length - 1 && (
                              <div className={cn("flex-1 h-1.5 mx-4 rounded-full mt-[-24px] transition-all duration-1000", 
                                i < currentIdx ? "bg-primary" : "bg-muted"
                              )} />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* OTP */}
                    {selectedOrder.otpCode && (selectedOrder.status === "PICKED_UP" || selectedOrder.status === "READY") && (
                      <div className="bg-primary/5 border-2 border-dashed border-primary/20 rounded-[28px] p-8 mb-8 text-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-primary/10 transition-colors" />
                        <Shield size={24} className="mx-auto text-primary mb-3" />
                        <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-[0.2em] mb-4">Verification Artifact Code</p>
                        <p className="text-4xl font-bold text-primary tracking-[0.5em] mt-2 mb-4 font-mono">{selectedOrder.otpCode}</p>
                        <p className="text-[10px] text-muted-foreground font-medium max-w-[240px] mx-auto leading-relaxed">Present this encrypted code to the fulfillment agent to authorize delivery completion.</p>
                      </div>
                    )}

                    {/* Items */}
                    <div className="space-y-3 mb-8">
                       <div className="flex items-center gap-3 mb-4">
                            <div className="w-1.5 h-5 bg-primary rounded-full" />
                            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Inventory Breakdown</h3>
                       </div>
                      {selectedOrder.items?.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-muted/30 rounded-2xl px-5 py-4 border border-border/40 hover:border-primary/20 transition-colors group">
                          <div className="flex items-center gap-4">
                               <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center text-[10px] font-bold text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    {idx + 1}
                               </div>
                               <span className="text-sm font-bold text-foreground/90">{item.medicineName || `Medicine #${item.medicineId}`}</span>
                          </div>
                          <Badge variant="secondary" className="px-3 py-1 rounded-lg font-bold text-[10px] uppercase">QTY: {item.quantity}</Badge>
                        </div>
                      ))}
                    </div>

                    {/* Delivery Address */}
                    <div className="flex items-start gap-4 bg-muted/40 rounded-[24px] p-6 mb-8 border border-border/50">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-card border border-border flex items-center justify-center shrink-0 shadow-sm">
                           <MapPin size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1.5">Destination Node</p>
                        <p className="text-[15px] font-bold text-foreground/90 leading-tight">{selectedOrder.address}</p>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="flex items-center justify-between pt-6 border-t-2 border-dashed border-border">
                      <div className="flex flex-col">
                           <span className="text-[11px] text-muted-foreground font-bold uppercase tracking-widest">Total Settle Account</span>
                           <span className="text-sm font-medium text-muted-foreground/60">(Incl. service fees)</span>
                      </div>
                      <span className="text-4xl font-bold text-primary tracking-tighter">{selectedOrder.totalAmount.toLocaleString()} <span className="text-lg opacity-60">FCFA</span></span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col h-[600px] items-center justify-center p-12 bg-card rounded-[32px] border border-dashed border-border text-muted-foreground group">
                  <Package size={48} className="opacity-10 mb-6 group-hover:scale-110 transition-transform duration-500" />
                  <p className="font-bold text-foreground/60 text-lg">Lead Inspection Required</p>
                  <p className="text-sm mt-1 max-w-[260px] text-center">Select an entry from the ledger to view detailed shipment metrics and tracking.</p>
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
