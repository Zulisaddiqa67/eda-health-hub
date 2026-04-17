import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, ArrowRight, Clock, User, Package, Eye, FileDown } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { DashboardOrder, DashboardOrderStatus } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const statusColors: Record<DashboardOrderStatus, string> = {
  New: "bg-blue-100/50 text-blue-600 border-blue-200",
  Preparing: "bg-amber-100/50 text-amber-600 border-amber-200",
  Ready: "bg-emerald-100/50 text-emerald-600 border-emerald-200",
  Completed: "bg-muted/50 text-muted-foreground border-border",
  Cancelled: "bg-red-100/50 text-red-600 border-red-200"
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight">Order Management</h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Manage incoming orders and track preparation status.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
           <Button variant="outline" className="h-11 px-6 bg-card border-border rounded-xl text-xs font-bold hover:shadow-sm transition-all flex-1 sm:flex-none">
             <Filter size={16} className="mr-2" /> Filter
           </Button>
           <Button className="h-11 px-6 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-sm hover:shadow-card transition-all flex-1 sm:flex-none">
             <FileDown size={16} className="mr-2" /> Export CSV
           </Button>
        </div>
      </div>

      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder="Search by Order ID, Customer Name, or Phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-card border border-border h-12 pl-12 pr-4 rounded-2xl text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary/30 outline-none transition-all font-semibold shadow-sm"
        />
      </div>

      {/* Stats Bar - Harmonized with premium style */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {["All", "New", "Preparing", "Ready", "Completed"].map((status) => {
          const count = status === "All" ? orders.length : orders.filter((o: DashboardOrder) => o.status === status).length;
          return (
            <button
              key={status}
              onClick={() => setActiveTab(status as any)}
              className={cn(
                "p-5 rounded-2xl border transition-all text-left relative overflow-hidden group",
                activeTab === status 
                  ? "bg-primary text-primary-foreground border-primary shadow-card" 
                  : "bg-card border-border hover:border-primary/20 shadow-sm"
              )}
            >
              <p className={cn(
                "text-[10px] font-bold uppercase tracking-widest",
                activeTab === status ? "text-primary-foreground/80" : "text-muted-foreground"
              )}>{status} Orders</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-2xl font-bold tracking-tight">{count}</p>
                <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    activeTab === status ? "bg-white/20" : "bg-primary/5 text-primary"
                )}>
                    {status === 'All' ? <Package size={16} /> : <Clock size={16} />}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Table Section - Premium styled */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
          
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-muted/30 border-b border-border">
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Reference</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Recipient</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Work Status</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Volume</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Aging</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Valuation</th>
                    <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((order: DashboardOrder) => (
                      <tr 
                        key={order.id} 
                        className="hover:bg-primary/[0.01] transition-colors group cursor-pointer"
                        onClick={() => navigate(`/pharmacy-dashboard/orders/${order.id}`)}
                      >
                        <td className="px-8 py-6">
                          <span className="text-xs font-bold text-primary group-hover:text-primary/80 transition-colors uppercase">#{order.id}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <User size={18} />
                             </div>
                             <div>
                                <p className="text-sm font-bold text-foreground leading-none">{order.customerName}</p>
                                <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1.5 tracking-tighter">{order.customerPhone}</p>
                             </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                            <Badge variant="outline" className={cn(
                                "h-6 px-3 text-[10px] font-bold uppercase tracking-wider rounded-lg border-opacity-30",
                                statusColors[order.status]
                            )}>
                                {order.status}
                            </Badge>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center justify-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg max-w-fit mx-auto border border-transparent group-hover:border-border transition-all">
                            <Package size={12} className="text-muted-foreground" />
                            <span className="text-[10px] font-bold uppercase">
                              {order.items.length} Units
                            </span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase whitespace-nowrap">
                            <Clock size={14} className="text-amber-500" />
                            {order.elapsedTime}
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <span className="text-sm font-bold tracking-tight">{order.totalAmount.toLocaleString()} <span className="text-[9px] text-muted-foreground font-medium uppercase ml-1">FCFA</span></span>
                        </td>
                        <td className="px-8 py-6">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/pharmacy-dashboard/orders/${order.id}`);
                            }}
                            className="h-10 w-10 rounded-xl bg-card border border-border text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all flex items-center justify-center shadow-sm"
                          >
                            <ArrowRight size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                       <td colSpan={7} className="px-8 py-20 text-center">
                          <div className="flex flex-col items-center justify-center space-y-4">
                             <div className="w-16 h-16 bg-muted/50 rounded-2xl flex items-center justify-center text-muted-foreground">
                                <Search size={32} />
                             </div>
                             <div>
                                <p className="text-lg font-bold text-foreground">No processing orders</p>
                                <p className="text-sm text-muted-foreground font-medium">System reports zero matches for your current selection.</p>
                             </div>
                          </div>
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
