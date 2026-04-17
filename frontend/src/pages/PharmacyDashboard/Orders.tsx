
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, ArrowRight, Clock, User, Package, Eye } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { DashboardOrder, DashboardOrderStatus } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";

const statusColors: Record<DashboardOrderStatus, string> = {
  New: "bg-info/10 text-info border-info/20",
  Preparing: "bg-warning/10 text-warning border-warning/20",
  Ready: "bg-success/10 text-success border-success/20",
  Completed: "bg-muted text-muted-foreground border-border",
  Cancelled: "bg-destructive/10 text-destructive border-destructive/20"
};

const OrdersList = () => {
  const { orders } = useDashboard();
  const [activeTab, setActiveTab] = useState<DashboardOrderStatus | "All">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredOrders = orders.filter((order: DashboardOrder) => {
    const matchesStatus = activeTab === "All" || order.status === activeTab;
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerPhone.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black italic tracking-tight">Order Management</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Manage incoming orders and track processing status.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="h-10 px-4 bg-muted text-foreground border border-border rounded-xl text-xs font-bold hover:bg-muted/80 transition-all flex items-center gap-2">
             <Filter size={14} /> Filter
           </button>
           <button className="h-10 px-4 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-sm hover:shadow-md transition-all">
             Export CSV
           </button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search by Order ID, Customer Name, or Phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-card border border-border h-12 pl-10 pr-4 rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all font-bold"
        />
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-5 gap-4">
        {["All", "New", "Preparing", "Ready", "Completed"].map((status) => (
          <button
            key={status}
            onClick={() => setActiveTab(status as any)}
            className={cn(
              "p-4 rounded-2xl border transition-all text-left group",
              activeTab === status 
                ? "bg-card border-primary shadow-sm" 
                : "bg-card border-border hover:border-muted-foreground/30 shadow-card"
            )}
          >
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">{status} Orders</p>
            <p className="text-2xl font-black mt-1">
              {status === "All" ? orders.length : orders.filter((o: DashboardOrder) => o.status === status).length}
            </p>
          </button>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Order ID</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Customer</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Items</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Time Elapsed</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Total</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order: DashboardOrder) => (
                  <tr 
                    key={order.id} 
                    className="hover:bg-muted/30 transition-colors group cursor-pointer"
                    onClick={() => navigate(`/pharmacy-dashboard/orders/${order.id}`)}
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm font-black text-primary group-hover:underline">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-bold text-foreground leading-none mb-1">{order.customerName}</p>
                        <p className="text-[10px] font-medium text-muted-foreground">{order.customerPhone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-lg text-[10px] font-black uppercase border",
                        statusColors[order.status]
                      )}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 overflow-hidden max-w-[150px]">
                        <Package size={14} className="text-muted-foreground shrink-0" />
                        <span className="text-xs font-bold truncate">
                          {order.items.length} {order.items.length === 1 ? 'Item' : 'Items'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                        <Clock size={14} />
                        {order.elapsedTime}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-black italic">{order.totalAmount.toLocaleString()} <span className="text-[9px] not-italic opacity-60">FCFA</span></span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/pharmacy-dashboard/orders/${order.id}`);
                        }}
                        className="h-8 w-8 rounded-lg bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all flex items-center justify-center"
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                      <p className="text-sm font-bold italic">No orders found matching your search.</p>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrdersList;
