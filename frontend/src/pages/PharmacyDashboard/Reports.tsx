
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Download, TrendingUp, TrendingDown, Calendar, Filter, PieChart as PieIcon, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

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
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black italic tracking-tight">Business Reports</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Analyze sales performance and order trends.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="flex bg-muted rounded-xl p-1">
             <button className="px-4 py-1.5 bg-card text-foreground shadow-sm rounded-lg text-[10px] font-black uppercase tracking-widest transition-all">Daily</button>
             <button className="px-4 py-1.5 text-muted-foreground hover:text-foreground rounded-lg text-[10px] font-black uppercase tracking-widest transition-all">Weekly</button>
             <button className="px-4 py-1.5 text-muted-foreground hover:text-foreground rounded-lg text-[10px] font-black uppercase tracking-widest transition-all">Monthly</button>
           </div>
           <button className="h-10 px-4 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2">
             <Download size={14} strokeWidth={3} /> Generate PDF
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Revenue Performance */}
        <div className="lg:col-span-8 bg-card border border-border rounded-3xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary rounded-full" />
              Monthly Revenue Performance
            </h3>
            <div className="flex items-center gap-2 text-success">
              <TrendingUp size={16} />
              <span className="text-sm font-black">+24% vs last year</span>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid hsl(var(--border))', fontWeight: 'bold' }} />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cancellation Reasons */}
        <div className="lg:col-span-4 bg-card border border-border rounded-3xl p-6 shadow-card flex flex-col">
          <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 mb-8">
            <span className="w-8 h-[2px] bg-destructive rounded-full" />
            Cancellation Reasons
          </h3>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cancellationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {cancellationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-2xl font-black italic">12%</p>
              <p className="text-[8px] font-black uppercase text-muted-foreground">Rate</p>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {cancellationData.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded-xl hover:bg-muted/30 transition-all">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-[10px] font-bold text-muted-foreground">{item.name}</span>
                </div>
                <span className="text-[10px] font-black">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Top Selling Product", value: "Paracetamol 500mg", detail: "1,245 units sold", color: "bg-primary/10 text-primary" },
          { title: "Average SLA Time", value: "14m 20s", detail: "-2m since last month", color: "bg-info/10 text-info" },
          { title: "Driver Efficiency", value: "98.2%", detail: "On-time handoffs", color: "bg-success/10 text-success" },
        ].map((stat, i) => (
          <div key={i} className="bg-card border border-border p-5 rounded-3xl shadow-card">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3">{stat.title}</p>
            <p className="text-xl font-black italic text-foreground">{stat.value}</p>
            <p className="text-[10px] font-bold text-muted-foreground mt-1">{stat.detail}</p>
          </div>
        ))}
      </div>

      {/* Recent History Table */}
      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-card">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
            <FileText size={16} className="text-muted-foreground" />
            Recent Generated Reports
          </h3>
        </div>
        <div className="overflow-x-auto">
           <table className="w-full text-left">
             <thead className="bg-muted/50 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
               <tr>
                 <th className="px-6 py-4">Report Name</th>
                 <th className="px-6 py-4">Period</th>
                 <th className="px-6 py-4">Type</th>
                 <th className="px-6 py-4 text-right">Actions</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-border">
               {[
                 { name: "Sales Summary - June", period: "Jun 01 - Jun 30", type: "PDF" },
                 { name: "Inventory Audit", period: "Weekly", type: "CSV" },
                 { name: "Cancellation Analysis", period: "Q2 2024", type: "PDF" },
               ].map((report, i) => (
                 <tr key={i} className="hover:bg-muted/20 transition-colors group">
                    <td className="px-6 py-4 text-sm font-bold group-hover:text-primary transition-colors">{report.name}</td>
                    <td className="px-6 py-4 text-xs font-medium text-muted-foreground">{report.period}</td>
                    <td className="px-6 py-4">
                      <span className="text-[9px] font-black px-1.5 py-0.5 rounded border border-border bg-muted text-muted-foreground">{report.type}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button className="p-2 text-muted-foreground hover:bg-muted rounded-lg transition-all">
                          <Download size={14} />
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
