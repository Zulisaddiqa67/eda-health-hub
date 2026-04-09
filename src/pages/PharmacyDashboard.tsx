import { useState } from "react";
import { Package, Clock, CheckCircle2, Eye, X, Image as ImageIcon, AlertTriangle, Pill, User, Phone, ChevronRight, Search, Bell, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type OrderStatus = "new" | "preparing" | "ready";

interface OrderItem {
  name: string;
  qty: number;
  requiresPrescription: boolean;
}

interface Order {
  id: string;
  status: OrderStatus;
  client: string;
  phone: string;
  items: OrderItem[];
  total: string;
  time: string;
  prescriptionUrl?: string;
  hasPrescription: boolean;
  otpCode?: string;
}

const mockOrders: Order[] = [
  { id: "ORD-2401", status: "new", client: "Amara Koné", phone: "+225 07 00 11 22", items: [{ name: "Paracetamol 500mg", qty: 2, requiresPrescription: false }, { name: "Amoxicilline 1g", qty: 1, requiresPrescription: true }], total: "4,500 FCFA", time: "2 min ago", hasPrescription: true, prescriptionUrl: "https://images.unsplash.com/photo-1631549916768-4e9861544c4a?w=400&h=550&fit=crop" },
  { id: "ORD-2402", status: "new", client: "Moussa Diallo", phone: "+225 05 22 33 44", items: [{ name: "Doliprane 1000mg", qty: 1, requiresPrescription: false }], total: "1,200 FCFA", time: "5 min ago", hasPrescription: false },
  { id: "ORD-2403", status: "preparing", client: "Fatou Bamba", phone: "+225 01 55 66 77", items: [{ name: "Augmentin 500mg", qty: 1, requiresPrescription: true }, { name: "Ibuprofène 400mg", qty: 2, requiresPrescription: false }], total: "6,800 FCFA", time: "12 min ago", hasPrescription: true, prescriptionUrl: "https://images.unsplash.com/photo-1631549916768-4e9861544c4a?w=400&h=550&fit=crop" },
  { id: "ORD-2404", status: "preparing", client: "Ibrahim Touré", phone: "+225 07 88 99 00", items: [{ name: "Vitamine C 500mg", qty: 3, requiresPrescription: false }], total: "2,100 FCFA", time: "18 min ago", hasPrescription: false },
  { id: "ORD-2405", status: "ready", client: "Awa Coulibaly", phone: "+225 05 11 22 33", items: [{ name: "Oméprazole 20mg", qty: 1, requiresPrescription: true }], total: "3,500 FCFA", time: "25 min ago", hasPrescription: true, otpCode: "4821", prescriptionUrl: "https://images.unsplash.com/photo-1631549916768-4e9861544c4a?w=400&h=550&fit=crop" },
];

const topMedicines = [
  { name: "Paracetamol 500mg", inStock: true },
  { name: "Amoxicilline 1g", inStock: true },
  { name: "Ibuprofène 400mg", inStock: false },
  { name: "Doliprane 1000mg", inStock: true },
  { name: "Oméprazole 20mg", inStock: true },
  { name: "Vitamine C 500mg", inStock: true },
];

const columns: { key: OrderStatus; label: string; icon: typeof Package; color: string }[] = [
  { key: "new", label: "New Orders", icon: Package, color: "text-info" },
  { key: "preparing", label: "Preparing", icon: Clock, color: "text-warning" },
  { key: "ready", label: "Ready for Pickup", icon: CheckCircle2, color: "text-success" },
];

const PharmacyDashboard = () => {
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [inventory, setInventory] = useState(topMedicines);

  const moveOrder = (orderId: string, to: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: to, otpCode: to === "ready" ? String(Math.floor(1000 + Math.random() * 9000)) : o.otpCode } : o))
    );
  };

  const toggleStock = (name: string) => {
    setInventory((prev) => prev.map((m) => (m.name === name ? { ...m, inStock: !m.inStock } : m)));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Dashboard Header */}
      <header className="bg-card border-b border-border px-6 py-4">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">EP</span>
            </div>
            <div>
              <h1 className="font-display text-lg font-bold">Pharmacie Centrale</h1>
              <p className="text-xs text-muted-foreground">Dashboard • EDAH-PHARMA Partner</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search orders..."
                className="h-9 pl-9 pr-4 rounded-xl bg-muted border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 w-56"
              />
            </div>
            <button className="relative p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
              <Bell size={18} className="text-muted-foreground" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-[9px] font-bold flex items-center justify-center">3</span>
            </button>
            <button className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
              <LogOut size={18} className="text-muted-foreground" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: "New Orders", value: orders.filter((o) => o.status === "new").length, color: "text-info", bg: "bg-info/10" },
            { label: "Preparing", value: orders.filter((o) => o.status === "preparing").length, color: "text-warning", bg: "bg-warning/10" },
            { label: "Ready", value: orders.filter((o) => o.status === "ready").length, color: "text-success", bg: "bg-success/10" },
            { label: "Total Today", value: orders.length, color: "text-foreground", bg: "bg-muted" },
          ].map((s) => (
            <div key={s.label} className={`${s.bg} rounded-2xl p-4 shadow-card`}>
              <p className="text-xs text-muted-foreground font-medium">{s.label}</p>
              <p className={`text-2xl font-display font-bold mt-1 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Order Columns */}
          <div className="col-span-9 grid grid-cols-3 gap-4">
            {columns.map((col) => (
              <div key={col.key}>
                <div className="flex items-center gap-2 mb-3">
                  <col.icon size={16} className={col.color} />
                  <h3 className="font-display text-sm font-semibold">{col.label}</h3>
                  <span className="ml-auto text-xs font-semibold bg-muted px-2 py-0.5 rounded-full">
                    {orders.filter((o) => o.status === col.key).length}
                  </span>
                </div>
                <div className="space-y-3">
                  {orders
                    .filter((o) => o.status === col.key)
                    .map((order) => (
                      <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-card rounded-2xl p-4 shadow-card border border-border hover:shadow-elevated transition-shadow cursor-pointer"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-primary">{order.id}</span>
                          <span className="text-[10px] text-muted-foreground">{order.time}</span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <User size={14} className="text-muted-foreground" />
                          <span className="text-sm font-semibold">{order.client}</span>
                        </div>
                        <div className="space-y-1 mb-3">
                          {order.items.map((item) => (
                            <div key={item.name} className="flex items-center gap-1.5">
                              <Pill size={11} className="text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">{item.qty}x {item.name}</span>
                              {item.requiresPrescription && (
                                <span className="text-[8px] font-bold bg-warning/15 text-warning px-1.5 py-0.5 rounded-full ml-auto">Rx</span>
                              )}
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <span className="text-sm font-bold">{order.total}</span>
                          <div className="flex items-center gap-1.5">
                            {order.hasPrescription && (
                              <span className="flex items-center gap-1 text-[10px] font-semibold text-info bg-info/10 px-2 py-0.5 rounded-full">
                                <ImageIcon size={10} /> Rx
                              </span>
                            )}
                            {order.otpCode && (
                              <span className="text-[10px] font-bold font-mono bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                                OTP: {order.otpCode}
                              </span>
                            )}
                          </div>
                        </div>
                        {/* Action buttons */}
                        <div className="mt-3 flex gap-2">
                          {col.key === "new" && (
                            <button
                              onClick={(e) => { e.stopPropagation(); moveOrder(order.id, "preparing"); }}
                              className="flex-1 text-xs font-semibold bg-primary text-primary-foreground py-2 rounded-xl hover:bg-primary/90 transition-colors"
                            >
                              Accept & Prepare
                            </button>
                          )}
                          {col.key === "preparing" && (
                            <button
                              onClick={(e) => { e.stopPropagation(); moveOrder(order.id, "ready"); }}
                              className="flex-1 text-xs font-semibold bg-success text-success-foreground py-2 rounded-xl hover:bg-success/90 transition-colors"
                            >
                              Mark Ready
                            </button>
                          )}
                          {col.key === "ready" && (
                            <span className="flex-1 text-xs font-semibold text-center text-success py-2">
                              Awaiting Rider
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                </div>
              </div>
            ))}
          </div>

          {/* Inventory Sidebar */}
          <div className="col-span-3">
            <div className="bg-card rounded-2xl p-5 shadow-card border border-border sticky top-6">
              <h3 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
                <Pill size={16} className="text-primary" />
                Quick Inventory
              </h3>
              <div className="space-y-3">
                {inventory.map((m) => (
                  <div key={m.name} className="flex items-center justify-between">
                    <span className="text-xs font-medium truncate mr-2">{m.name}</span>
                    <button
                      onClick={() => toggleStock(m.name)}
                      className={`relative w-10 h-5 rounded-full transition-colors ${m.inStock ? "bg-success" : "bg-muted"}`}
                    >
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-card shadow-sm transition-transform ${m.inStock ? "left-5.5 translate-x-0" : "left-0.5"}`} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <AlertTriangle size={14} className="text-warning" />
                  <span>1 item out of stock</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Detail Modal - Split Screen Prescription Validation */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card rounded-2xl shadow-elevated w-full max-w-3xl max-h-[80vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <div>
                  <h2 className="font-display text-lg font-bold">Order {selectedOrder.id}</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">{selectedOrder.client} • {selectedOrder.phone}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-xl hover:bg-muted transition-colors">
                  <X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 divide-x divide-border">
                {/* Left: Prescription */}
                <div className="p-5">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <ImageIcon size={14} className="text-info" />
                    Prescription
                  </h3>
                  {selectedOrder.prescriptionUrl ? (
                    <div className="rounded-xl overflow-hidden border border-border bg-muted">
                      <img
                        src={selectedOrder.prescriptionUrl}
                        alt="Prescription"
                        className="w-full h-64 object-cover"
                      />
                    </div>
                  ) : (
                    <div className="rounded-xl border-2 border-dashed border-border h-64 flex flex-col items-center justify-center text-muted-foreground">
                      <ImageIcon size={32} className="mb-2 opacity-40" />
                      <p className="text-xs">No prescription uploaded</p>
                      <p className="text-[10px] mt-0.5">OTC order only</p>
                    </div>
                  )}
                </div>

                {/* Right: Order Items */}
                <div className="p-5">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Package size={14} className="text-primary" />
                    Order Items
                  </h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div key={item.name} className="flex items-center justify-between bg-muted rounded-xl p-3">
                        <div className="flex items-center gap-2">
                          <Pill size={14} className="text-primary" />
                          <div>
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-[10px] text-muted-foreground">Qty: {item.qty}</p>
                          </div>
                        </div>
                        {item.requiresPrescription ? (
                          <span className="text-[10px] font-bold bg-warning/15 text-warning px-2 py-1 rounded-lg">Rx Required</span>
                        ) : (
                          <span className="text-[10px] font-bold bg-success/15 text-success px-2 py-1 rounded-lg">OTC</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Total</span>
                      <span className="text-lg font-display font-bold">{selectedOrder.total}</span>
                    </div>
                  </div>
                  {selectedOrder.otpCode && (
                    <div className="mt-4 p-3 bg-primary/5 rounded-xl border border-primary/20 text-center">
                      <p className="text-[10px] text-muted-foreground uppercase font-semibold tracking-wider">Delivery OTP</p>
                      <p className="text-2xl font-display font-bold text-primary tracking-[0.3em] mt-1">{selectedOrder.otpCode}</p>
                    </div>
                  )}
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold bg-primary text-primary-foreground py-2.5 rounded-xl hover:bg-primary/90 transition-colors">
                      <Phone size={14} />
                      Call Client
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold bg-muted text-foreground py-2.5 rounded-xl hover:bg-muted/80 transition-colors">
                      <CheckCircle2 size={14} />
                      Validate
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PharmacyDashboard;
