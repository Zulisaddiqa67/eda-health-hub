import { useNavigate } from "react-router-dom";
import { Package, Clock, CheckCircle2, User, ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDashboard } from "@/context/DashboardContext";
import { DashboardOrderStatus } from "@/lib/dashboardData";
import { Button } from "@/components/ui/button";

const columns: { key: DashboardOrderStatus; label: string; icon: typeof Package; color: string }[] = [
  { key: "New", label: "New Orders", icon: Package, color: "text-blue-500" },
  { key: "Preparing", label: "Preparing", icon: Clock, color: "text-amber-500" },
  { key: "Ready", label: "Ready for Pickup", icon: CheckCircle2, color: "text-emerald-500" },
];

const OrdersList = () => {
  const { orders, updateOrderStatus } = useDashboard();
  const navigate = useNavigate();

  return (
    <div className="py-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Order Management</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Manage incoming orders, track preparation status, and coordinate logistics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((col) => {
          const colOrders = orders.filter((o) => o.status === col.key);
          return (
            <div key={col.key} className="bg-muted/30 border border-border/60 rounded-3xl p-5 space-y-4">
              <div className="flex items-center gap-2 px-2">
                <col.icon size={18} className={col.color} />
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">{col.label}</h3>
                <span className="ml-auto text-[10px] font-bold bg-muted px-2 py-0.5 rounded-full border border-border">
                  {colOrders.length}
                </span>
              </div>
              
              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {colOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-muted-foreground/30 border border-dashed border-border/80 rounded-2xl">
                      <Package size={24} strokeWidth={1} />
                      <p className="mt-2 text-[10px] font-bold uppercase tracking-wider">No Orders</p>
                    </div>
                  ) : (
                    colOrders.map((order, i) => (
                      <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.05 }}
                        className="bg-card rounded-2xl p-5 border border-border/80 shadow-sm hover:shadow-card hover:border-primary/30 transition-all cursor-pointer group flex flex-col"
                        onClick={() => navigate(`/branch-dashboard/orders/${order.id}`)}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-bold text-primary px-2 py-0.5 bg-primary/5 rounded-lg border border-primary/10">{order.id}</span>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock size={11} />
                            <span className="text-[10px] font-medium">{order.elapsedTime}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            <User size={14} className="text-muted-foreground" />
                          </div>
                          <span className="text-sm font-bold truncate group-hover:text-primary transition-colors">{order.customerName}</span>
                        </div>
                        
                        <div className="space-y-1.5 mb-4">
                          {order.items.slice(0, 2).map((item) => (
                            <div key={item.id} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                              <span className="text-xs text-muted-foreground line-clamp-1">{item.quantity}x {item.name}</span>
                              {item.requiresPrescription && (
                                <span className="text-[8px] font-bold bg-warning/15 text-warning px-1.5 py-0.5 rounded-md ml-auto uppercase font-sans">Rx</span>
                              )}
                            </div>
                          ))}
                          {order.items.length > 2 && (
                            <p className="text-[10px] text-muted-foreground pl-3 font-semibold">+ {order.items.length - 2} more items</p>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
                          <span className="text-xs font-bold text-foreground uppercase tracking-tight">{order.totalAmount.toLocaleString()} FCFA</span>
                          <div className="flex gap-1.5">
                            {order.prescriptionUrl && (
                              <div className="w-6 h-6 rounded-lg bg-info/10 flex items-center justify-center text-info" title="Prescription attached">
                                <ImageIcon size={12} />
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* Quick Action */}
                        <div className="mt-4 flex gap-2">
                          {col.key === "New" && (
                            <Button
                              onClick={(e) => { e.stopPropagation(); updateOrderStatus(order.id, "Preparing"); }}
                              className="w-full h-9 rounded-xl text-[10px] font-bold bg-primary hover:bg-primary/90 text-primary-foreground uppercase tracking-widest"
                            >
                              Accept & Prepare
                            </Button>
                          )}
                          {col.key === "Preparing" && (
                            <Button
                              onClick={(e) => { e.stopPropagation(); updateOrderStatus(order.id, "Ready"); }}
                              className="w-full h-9 rounded-xl text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white uppercase tracking-widest"
                            >
                              Mark Ready
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrdersList;
