
import { 
  TrendingUp, 
  Users, 
  Package, 
  Clock, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronRight,
  Plus
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { DashboardOrder } from "@/lib/dashboardData";

const data = [
  { name: 'Mon', revenue: 45000 },
  { name: 'Tue', revenue: 52000 },
  { name: 'Wed', revenue: 48000 },
  { name: 'Thu', revenue: 61000 },
  { name: 'Fri', revenue: 55000 },
  { name: 'Sat', revenue: 67000 },
  { name: 'Sun', revenue: 72000 },
];

const Overview = () => {
  const { orders, dashboardMetrics } = useDashboard();
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black italic tracking-tighter">Good morning, Pharmacie Riviera</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Here's what's happening with your store today.</p>
        </div>
        <div className="flex items-center gap-3">
            <button className="h-11 px-6 bg-card border border-border rounded-xl text-xs font-bold hover:shadow-card transition-all">
              Download Report
            </button>
            <button 
              onClick={() => navigate('/pharmacy-dashboard/inventory')}
              className="h-11 px-6 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Plus size={18} strokeWidth={3} /> New Product
            </button>
        </div>
      </div>

      {/* SLA Alert Banner */}
      {dashboardMetrics.newOrders > 0 && (
        <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-3xl flex items-center gap-4 text-destructive">
          <div className="w-10 h-10 rounded-2xl bg-destructive/20 flex items-center justify-center shrink-0">
            <AlertCircle size={20} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-black italic uppercase tracking-wider">Critical Action Required</p>
            <p className="text-xs font-bold opacity-80 mt-0.5">{dashboardMetrics.newOrders} New Order{dashboardMetrics.newOrders > 1 ? 's' : ''} awaiting review. Immediate preparation required.</p>
          </div>
          <button 
            onClick={() => navigate('/pharmacy-dashboard/orders')}
            className="px-4 py-2 bg-destructive text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-destructive/90 transition-all"
          >
            View Orders
          </button>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Today\'s Revenue', value: `${dashboardMetrics.dailyRevenue.toLocaleString()} FCFA`, icon: TrendingUp, trend: '+12.5%', isUp: true },
          { label: 'Awaiting Prep', value: dashboardMetrics.newOrders, icon: Clock, trend: '+2', isUp: true },
          { label: 'Low Stock Items', value: dashboardMetrics.lowStockItems, icon: Package, trend: '-5%', isUp: false },
          { label: 'Active Preparation', value: dashboardMetrics.pendingPreparation, icon: Users, trend: '+5', isUp: true },
        ].map((metric, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-3xl shadow-card group hover:border-primary/30 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all">
                <metric.icon size={20} />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg",
                metric.isUp ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
              )}>
                {metric.isUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {metric.trend}
              </div>
            </div>
            <p className="text-2xl font-black italic">{metric.value}</p>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mt-1">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-3xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary rounded-full" />
              Revenue Trends
            </h3>
            <select className="bg-muted border-0 text-[10px] font-black rounded-lg px-2 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: 'hsl(var(--muted-foreground))' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: 'hsl(var(--muted-foreground))' }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '16px', border: '1px solid hsl(var(--border))', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders List */}
        <div className="bg-card border border-border rounded-3xl p-6 shadow-card flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-8 h-[2px] bg-warning rounded-full" />
              Recent Activity
            </h3>
            <button 
              onClick={() => navigate('/pharmacy-dashboard/orders')}
              className="text-[10px] font-black text-primary hover:underline"
            >
              View All
            </button>
          </div>
          <div className="space-y-4 flex-1">
            {orders.slice(0, 4).map((order: DashboardOrder) => (
              <div 
                key={order.id} 
                onClick={() => navigate(`/pharmacy-dashboard/orders/${order.id}`)}
                className="group flex items-center justify-between p-3 rounded-2xl hover:bg-muted/50 transition-all border border-transparent hover:border-border cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-card transition-all">
                    <Clock size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-black italic">{order.id}</p>
                    <p className="text-[10px] font-bold text-muted-foreground">{order.customerName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-primary uppercase tracking-tighter">{order.totalAmount.toLocaleString()} FCFA</p>
                  <p className="text-[9px] font-medium text-muted-foreground">{order.elapsedTime}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-3 bg-muted text-foreground rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-muted/80 transition-all flex items-center justify-center gap-2">
            System Log <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Overview;
