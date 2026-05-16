import { 
  TrendingUp, 
  Users, 
  Package, 
  Clock, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronRight,
  Plus,
  BarChart3,
  CalendarCheck
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboard } from "@/context/DashboardContext";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { DashboardOrder } from "@/lib/dashboardData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight">Pharmacie Riviera</h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Daily operations snapshot for April 10, 2024</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button variant="outline" className="h-11 px-6 rounded-xl text-xs font-bold border-border shadow-sm flex-1 sm:flex-none">
              Download Report
            </Button>
            <Button 
              onClick={() => navigate('/branch-dashboard/inventory/new?type=PRODUCT')}
              className="h-11 px-6 rounded-xl text-xs font-bold bg-primary text-primary-foreground shadow-card hover:shadow-lg transition-all flex items-center gap-2 flex-1 sm:flex-none"
            >
              <Plus size={16} /> New Product
            </Button>
        </div>
      </div>

      {/* SLA Alert Banner - Harmonized */}
      {dashboardMetrics.newOrders > 0 && (
        <div className="bg-destructive/5 border border-destructive/10 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-5 group transition-all hover:bg-destructive/[0.08]">
          <div className="w-12 h-12 rounded-xl bg-destructive text-white flex items-center justify-center shrink-0 shadow-sm animate-pulse">
            <AlertCircle size={22} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-destructive uppercase tracking-widest">Urgent Preparation Required</h4>
            <p className="text-xs text-destructive/80 font-medium mt-1">{dashboardMetrics.newOrders} Incoming prescriptions are awaiting immediate review and packaging.</p>
          </div>
          <Button 
            onClick={() => navigate('/branch-dashboard/orders')}
            className="w-full sm:w-auto h-11 px-8 bg-destructive hover:bg-destructive/90 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-sm"
          >
            Review Orders
          </Button>
        </div>
      )}

      {/* Metrics Row - Standardized style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Today\'s Revenue', value: `${dashboardMetrics.dailyRevenue.toLocaleString()} FCFA`, icon: TrendingUp, trend: '+12.5%', isUp: true, color: 'primary' },
          { label: 'Awaiting Prep', value: dashboardMetrics.newOrders, icon: Clock, trend: '+2', isUp: true, color: 'blue' },
          { label: 'Low Stock Items', value: dashboardMetrics.lowStockItems, icon: Package, trend: '-5%', isUp: false, color: 'destructive' },
          { label: 'Active Sessions', value: dashboardMetrics.pendingPreparation, icon: Users, trend: 'Stable', isUp: true, color: 'emerald' },
        ].map((metric, i) => (
          <div key={i} className="bg-card border border-border p-5 rounded-2xl shadow-card hover:border-primary/20 transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                <metric.icon size={20} />
              </div>
              <Badge variant="outline" className={cn(
                "text-[10px] font-bold px-2 py-0 h-5 border-none",
                metric.isUp ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
              )}>
                {metric.trend}
              </Badge>
            </div>
            <p className="text-2xl font-bold tracking-tight">{metric.value}</p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart - Standardized style */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <BarChart3 size={18} />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">Revenue Distribution</h3>
             </div>
            <select className="bg-muted border border-border text-[10px] font-bold rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-primary/10 transition-all uppercase tracking-tight">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.15}/>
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
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))', fontSize: '11px', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2.5}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders List - Standardized style */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-card flex flex-col overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10" />
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/10 text-orange-600 rounded-lg">
                    <CalendarCheck size={18} />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-foreground">Recent Activity</h3>
            </div>
            <button 
              onClick={() => navigate('/branch-dashboard/orders')}
              className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest"
            >
              View All
            </button>
          </div>
          
          <div className="space-y-3 flex-1 overflow-y-auto pr-1">
            {orders.slice(0, 5).map((order: DashboardOrder, i) => (
              <div 
                key={order.id} 
                onClick={() => navigate(`/branch-dashboard/orders/${order.id}`)}
                className="group flex items-center justify-between p-3.5 rounded-xl hover:bg-muted/50 transition-all border border-transparent hover:border-border cursor-pointer bg-muted/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center shrink-0 group-hover:border-primary/30 transition-all">
                    <Clock size={16} className="text-muted-foreground group-hover:text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground leading-none">{order.id}</p>
                    <p className="text-[10px] font-bold text-muted-foreground mt-1 truncate max-w-[100px]">{order.customerName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-bold text-primary tracking-tight">{order.totalAmount.toLocaleString()} FCFA</p>
                  <Badge variant="outline" className="text-[9px] h-4 px-1.5 border-primary/20 text-primary font-bold mt-1">
                    {order.elapsedTime}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          
          <Button variant="ghost" className="mt-6 w-full h-11 bg-muted/50 hover:bg-muted text-foreground rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all gap-2 border border-transparent hover:border-border">
            Full Operations Log <ChevronRight size={14} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Overview;
