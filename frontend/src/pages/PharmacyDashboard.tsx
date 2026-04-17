import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, Clock, CheckCircle2, Eye, X, Image as ImageIcon, AlertTriangle, Pill, User, Phone, ChevronRight, Search, Bell, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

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
  const navigate = useNavigate();

  const moveOrder = (orderId: string, to: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: to, otpCode: to === "ready" ? String(Math.floor(1000 + Math.random() * 9000)) : o.otpCode } : o))
    );
  };

  const toggleStock = (name: string) => {
    setInventory((prev) => prev.map((m) => (m.name === name ? { ...m, inStock: !m.inStock } : m)));
  };

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Sidebar - Consistent with AppSidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border hidden md:flex flex-col z-40">
        <div className="p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-card">
              <Package size={22} />
            </div>
            <div>
              <h1 className="font-display text-base font-bold tracking-tight">EDAH-PHARMA</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Partner Dashboard</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {[
            { icon: Package, label: "Orders", active: true },
            { icon: Pill, label: "Inventory", active: false },
            { icon: Bell, label: "Notifications", active: false },
            { icon: User, label: "Profile", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                item.active
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4">
           <Button 
            variant="ghost" 
            className="w-full h-11 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all justify-start px-4 gap-3"
          >
            <LogOut size={18} />
            <span className="text-xs font-semibold">Logout Business</span>
          </Button>
        </div>
      </aside>

      <div className="md:ml-64 pb-20 md:pb-0">
        {/* Header - Consistent with AppLayout */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border px-6 md:px-8 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-xl font-bold">Pharmacie Centrale</h1>
              <p className="text-sm text-muted-foreground">Manage your pharmacy orders and stock</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden lg:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  placeholder="Search orders..."
                  className="h-10 pl-9 pr-4 rounded-xl bg-muted border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 w-64 transition-shadow"
                />
              </div>
              <button className="relative p-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
                <Bell size={18} className="text-muted-foreground" />
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-[9px] font-bold flex items-center justify-center">3</span>
              </button>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-8 space-y-8">
          {/* Stats - Standardized cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "New Orders", value: orders.filter((o) => o.status === "new").length, color: "text-info", bg: "bg-info/10" },
              { label: "Preparing", value: orders.filter((o) => o.status === "preparing").length, color: "text-warning", bg: "bg-warning/10" },
              { label: "Ready", value: orders.filter((o) => o.status === "ready").length, color: "text-success", bg: "bg-success/10" },
              { label: "Total Today", value: orders.length, color: "text-foreground", bg: "bg-muted" },
            ].map((s) => (
              <div key={s.label} className="bg-card rounded-2xl p-5 border border-border shadow-sm flex flex-col justify-between h-28">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{s.label}</p>
                <p className={`text-3xl font-display font-bold ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Columns */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {columns.map((col) => (
                  <div key={col.key} className="space-y-4">
                    <div className="flex items-center gap-2 px-2">
                      <col.icon size={16} className={col.color} />
                      <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">{col.label}</h3>
                      <span className="ml-auto text-[10px] font-bold bg-muted px-2 py-0.5 rounded-full">
                        {orders.filter((o) => o.status === col.key).length}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <AnimatePresence mode="popLayout">
                        {orders
                          .filter((o) => o.status === col.key)
                          .map((order, i) => (
                            <motion.div
                              key={order.id}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95 }}
                              transition={{ delay: i * 0.05 }}
                              className="bg-card rounded-2xl p-4 border border-border shadow-sm hover:shadow-card hover:border-primary/20 transition-all cursor-pointer group"
                              onClick={() => setSelectedOrder(order)}
                            >
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/5 rounded-lg border border-primary/10">{order.id}</span>
                                <div className="flex items-center gap-1 text-muted-foreground">
                                   <Clock size={10} />
                                   <span className="text-[10px] font-medium">{order.time}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                                   <User size={14} className="text-muted-foreground" />
                                </div>
                                <span className="text-sm font-bold truncate group-hover:text-primary transition-colors">{order.client}</span>
                              </div>
                              <div className="space-y-1.5 mb-4">
                                {order.items.slice(0, 2).map((item) => (
                                  <div key={item.name} className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                                    <span className="text-xs text-muted-foreground line-clamp-1">{item.qty}x {item.name}</span>
                                    {item.requiresPrescription && (
                                      <span className="text-[8px] font-bold bg-warning/15 text-warning px-1.5 py-0.5 rounded-md ml-auto">Rx</span>
                                    )}
                                  </div>
                                ))}
                                {order.items.length > 2 && (
                                  <p className="text-[10px] text-muted-foreground pl-3">+ {order.items.length - 2} more items</p>
                                )}
                              </div>
                              <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
                                <span className="text-sm font-bold text-foreground">{order.total}</span>
                                <div className="flex gap-1.5">
                                  {order.hasPrescription && (
                                    <div className="w-6 h-6 rounded-lg bg-info/10 flex items-center justify-center text-info" title="Prescription attached">
                                      <ImageIcon size={12} />
                                    </div>
                                  )}
                                  {order.otpCode && (
                                    <span className="text-[10px] font-bold font-mono bg-primary text-primary-foreground px-2 py-0.5 rounded-lg ml-auto">
                                      {order.otpCode}
                                    </span>
                                  )}
                                </div>
                              </div>
                              {/* Quick Action */}
                              <div className="mt-3">
                                {col.key === "new" && (
                                  <Button
                                    onClick={(e) => { e.stopPropagation(); moveOrder(order.id, "preparing"); }}
                                    className="w-full h-9 rounded-xl text-[10px] font-bold bg-primary hover:bg-primary/90 text-primary-foreground"
                                  >
                                    Accept & Prepare
                                  </Button>
                                )}
                                {col.key === "preparing" && (
                                  <Button
                                    onClick={(e) => { e.stopPropagation(); moveOrder(order.id, "ready"); }}
                                    className="w-full h-9 rounded-xl text-[10px] font-bold bg-success hover:bg-success/90 text-success-foreground"
                                  >
                                    Mark Ready
                                  </Button>
                                )}
                              </div>
                            </motion.div>
                          ))}
                      </AnimatePresence>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory Sidebar Widget */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 border border-border shadow-sm sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-base font-bold flex items-center gap-2">
                    <Pill size={18} className="text-primary" />
                    Quick Stock
                  </h3>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                    <ChevronRight size={16} />
                  </Button>
                </div>
                <div className="space-y-4">
                  {inventory.map((m) => (
                    <div key={m.name} className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-foreground truncate max-w-[120px]">{m.name}</span>
                        <span className={`text-[9px] font-semibold ${m.inStock ? "text-success" : "text-destructive"}`}>
                          {m.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                      </div>
                      <button
                        onClick={() => toggleStock(m.name)}
                        className={`relative w-9 h-5 rounded-full transition-all duration-300 ${m.inStock ? "bg-primary" : "bg-muted"}`}
                      >
                        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-card shadow-sm transition-all ${m.inStock ? "left-[1.125rem]" : "left-0.5"}`} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-border">
                  <div className="bg-warning/5 rounded-xl p-3 border border-warning/10 flex gap-3">
                    <AlertTriangle size={16} className="text-warning shrink-0" />
                    <p className="text-[10px] text-warning-foreground font-medium italic">1 item is critically low on stock. Update soon.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Order Detail Modal - Consistent with Sheet style */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card rounded-3xl shadow-elevated w-full max-w-4xl max-h-[90vh] overflow-hidden border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Package size={24} />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold">Order Details • {selectedOrder.id}</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">{selectedOrder.client} • {selectedOrder.phone}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-xl hover:bg-muted transition-colors border border-border">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border overflow-y-auto max-h-[calc(90vh - 180px)]">
                {/* Left: Prescription */}
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between">
                     <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                        <ImageIcon size={14} className="text-info" />
                        Patient Prescription
                     </h3>
                     {selectedOrder.hasPrescription && (
                       <span className="text-[10px] font-bold bg-info/10 text-info px-2 py-0.5 rounded-lg border border-info/20">Validated</span>
                     )}
                  </div>
                  {selectedOrder.prescriptionUrl ? (
                    <div className="rounded-2xl overflow-hidden border border-border bg-muted group relative">
                      <img
                        src={selectedOrder.prescriptionUrl}
                        alt="Prescription"
                        className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                         <Button size="sm" variant="secondary" className="bg-white/90 backdrop-blur-sm text-foreground hover:bg-white">
                            <Eye size={14} className="mr-2" /> View Fullscreen
                         </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border-2 border-dashed border-border h-[400px] flex flex-col items-center justify-center text-muted-foreground bg-muted/30">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <ImageIcon size={32} className="opacity-30" />
                      </div>
                      <p className="text-sm font-bold opacity-60">No prescription uploaded</p>
                      <p className="text-xs mt-1 opacity-50">This is an Over-the-Counter (OTC) order</p>
                    </div>
                  )}
                </div>

                {/* Right: Order Items & Verification */}
                <div className="p-6 md:p-8 space-y-8 bg-muted/20">
                  <div className="space-y-6">
                    <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-success" />
                      Order Review
                    </h3>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item) => (
                        <div key={item.name} className="flex items-center justify-between bg-card rounded-2xl p-4 border border-border shadow-sm">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                              <Pill size={18} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-foreground">{item.name}</p>
                              <p className="text-[10px] text-muted-foreground font-semibold mt-0.5">Quantity: {item.qty}</p>
                            </div>
                          </div>
                          {item.requiresPrescription ? (
                            <span className="text-[9px] font-bold bg-warning/10 text-warning px-2.5 py-1 rounded-lg border border-warning/20">Rx Required</span>
                          ) : (
                            <span className="text-[9px] font-bold bg-success/10 text-success px-2.5 py-1 rounded-lg border border-success/20">OTC Safe</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-bold text-muted-foreground">Order Total</span>
                      <span className="text-2xl font-display font-bold text-foreground">{selectedOrder.total}</span>
                    </div>
                    {selectedOrder.otpCode && (
                      <div className="p-4 bg-primary/5 rounded-2xl border border-primary/20 text-center space-y-1">
                        <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Delivery OTP Code</p>
                        <p className="text-3xl font-display font-bold text-primary tracking-[0.4em]">{selectedOrder.otpCode}</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-auto">
                    <Button variant="outline" className="h-12 rounded-xl text-xs font-bold gap-2 border-border hover:border-primary hover:text-primary transition-all">
                      <Phone size={14} />
                      Call Patient
                    </Button>
                    <Button 
                       onClick={() => setSelectedOrder(null)}
                       className="h-12 rounded-xl text-xs font-bold bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-sm"
                    >
                      <CheckCircle2 size={14} />
                      Verify Order
                    </Button>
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
