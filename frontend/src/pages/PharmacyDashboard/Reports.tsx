import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Download, TrendingUp, TrendingDown, Calendar, Filter, PieChart as PieIcon, FileText, ChevronRight, BarChart3, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const revenueData = [
  { name: 'Jan', revenue: 1200000 },
  { name: 'Feb', revenue: 1500000 },
  { name: 'Mar', revenue: 1300000 },
  { name: 'Apr', revenue: 1800000 },
  { name: 'May', revenue: 2100000 },
  { name: 'Jun', revenue: 1900000 },
];

const cancellationData = [
  { name: 'Out of Stock', value: 45 },
  { name: 'Invalid Rx', value: 25 },
  { name: 'Customer Request', value: 20 },
  { name: 'Price Mismatch', value: 10 },
];

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

const Reports = () => {
  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight">Business Intelligence</h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Deep dive into sales performance and operational efficiency.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
           <div className="flex bg-muted/50 border border-border rounded-xl p-1 w-full sm:w-auto">
             <button className="flex-1 sm:flex-none px-5 py-1.5 bg-card text-foreground shadow-sm rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">Daily</button>
             <button className="flex-1 sm:flex-none px-5 py-1.5 text-muted-foreground hover:text-foreground rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">Weekly</button>
             <button className="flex-1 sm:flex-none px-5 py-1.5 text-muted-foreground hover:text-foreground rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">Monthly</button>
           </div>
           <Button className="h-11 px-6 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-card hover:shadow-lg transition-all flex items-center justify-center gap-2 w-full sm:w-auto uppercase tracking-widest">
             <Download size={16} /> Generate PDF
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Performance - Standardized */}
        <div className="lg:col-span-8 bg-card border border-border rounded-2xl p-6 shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
          
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <BarChart3 size={18} />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Revenue Analytics</h3>
            </div>
            <div className="flex items-center gap-2 text-success bg-success/5 px-3 py-1.5 rounded-lg border border-success/10">
              <TrendingUp size={14} />
              <span className="text-[10px] font-bold uppercase tracking-tight">+24% vs Prev Year</span>
            </div>
          </div>
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fontWeight: 700, fill: 'hsl(var(--muted-foreground))'}} 
                  dy={10} 
                />
                <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{fontSize: 10, fontWeight: 700, fill: 'hsl(var(--muted-foreground))'}} 
                />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--muted)/0.3)'}}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))', fontSize: '11px', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} 
                />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cancellation Reasons - Standardized */}
        <div className="lg:col-span-4 bg-card border border-border rounded-2xl p-6 shadow-card flex flex-col relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-destructive/5 rounded-full blur-[40px] -z-10" />
          
          <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-destructive/10 text-destructive rounded-lg">
                    <PieIcon size={18} />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Operational friction</h3>
          </div>

          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cancellationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {cancellationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))', fontSize: '11px', fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-3xl font-bold tracking-tight text-foreground">12%</p>
              <p className="text-[9px] font-bold uppercase text-muted-foreground tracking-widest">Rate</p>
            </div>
          </div>
          <div className="mt-6 space-y-2.5">
            {cancellationData.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/20 hover:bg-muted/40 transition-all border border-transparent hover:border-border">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">{item.name}</span>
                </div>
                <Badge variant="outline" className="text-[10px] font-bold border-none bg-background/50 h-5 px-1.5">{item.value}%</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Top Dispensed Product", value: "Paracetamol 500mg", detail: "1,245 units sold", icon: Activity, color: "text-primary" },
          { title: "Avg. Fulfilment Time", value: "14m 20s", detail: "-2m since last month", icon: Calendar, color: "text-blue-500" },
          { title: "Dispatch Success Rate", value: "98.2%", detail: "On-time handoffs", icon: TrendingUp, color: "text-emerald-500" },
        ].map((stat, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-2xl shadow-card group hover:border-primary/20 transition-all">
            <div className="flex items-center justify-between mb-4">
               <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{stat.title}</p>
               <div className={cn("p-1.5 rounded-lg bg-muted/50 group-hover:bg-primary/5 transition-all", stat.color.replace('text', 'bg').replace('500', '100'))}>
                  <stat.icon size={14} className={stat.color} />
               </div>
            </div>
            <p className="text-xl font-bold tracking-tight text-foreground">{stat.value}</p>
            <p className="text-[10px] font-bold text-muted-foreground mt-2 uppercase tracking-tighter opacity-80">{stat.detail}</p>
          </div>
        ))}
      </div>

      {/* Recent History Table - Standardized */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card relative">
        <div className="p-6 border-b border-border flex items-center justify-between bg-muted/10">
          <div className="flex items-center gap-3">
              <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                  <FileText size={18} />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Archive Access</h3>
          </div>
          <Button variant="ghost" className="h-9 px-4 text-[10px] font-bold uppercase tracking-widest hover:bg-muted">View Entire Vault</Button>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
           <table className="w-full text-left">
             <thead className="bg-muted/30 border-b border-border">
               <tr>
                 <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Report Reference</th>
                 <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Operating Period</th>
                 <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-center">Format</th>
                 <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Extraction</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-border">
               {[
                 { name: "Sales Summary - June", period: "Jun 01 - Jun 30", type: "PDF" },
                 { name: "Inventory Audit Trail", period: "Weekly Interval", type: "CSV" },
                 { name: "Friction Point Analysis", period: "Q2 2024 Cycle", type: "PDF" },
               ].map((report, i) => (
                 <tr key={i} className="hover:bg-primary/[0.01] transition-colors group cursor-pointer">
                    <td className="px-8 py-5 text-sm font-bold text-foreground group-hover:text-primary transition-colors">{report.name}</td>
                    <td className="px-8 py-5 text-[10px] font-bold text-muted-foreground uppercase opacity-70 tracking-tight">{report.period}</td>
                    <td className="px-8 py-5 text-center">
                      <Badge variant="outline" className="text-[9px] font-bold px-2 py-0.5 rounded border-border bg-muted/30 text-muted-foreground">{report.type}</Badge>
                    </td>
                    <td className="px-8 py-5 text-right">
                       <button className="h-9 w-9 flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary border border-transparent hover:border-primary/20 rounded-xl transition-all shadow-sm">
                          <Download size={15} />
                       </button>
                    </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
