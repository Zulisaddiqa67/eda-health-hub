// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
// import { Download, TrendingUp, TrendingDown, Calendar, Filter, PieChart as PieIcon, FileText, ChevronRight, BarChart3, Activity } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// const revenueData = [
//   { name: 'Jan', revenue: 1200000 },
//   { name: 'Feb', revenue: 1500000 },
//   { name: 'Mar', revenue: 1300000 },
//   { name: 'Apr', revenue: 1800000 },
//   { name: 'May', revenue: 2100000 },
//   { name: 'Jun', revenue: 1900000 },
// ];

// const cancellationData = [
//   { name: 'Out of Stock', value: 45 },
//   { name: 'Invalid Rx', value: 25 },
//   { name: 'Customer Request', value: 20 },
//   { name: 'Price Mismatch', value: 10 },
// ];

// const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

import { TrendingUp } from "lucide-react";

const Reports = () => {
  // Analytics/Reports UI — coming soon when backend data is connected

  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">Deep dive into sales performance and operational efficiency.</p>
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground/40">
        <TrendingUp size={48} strokeWidth={1} />
        <p className="mt-4 text-sm">Analytics coming soon</p>
      </div>
    </div>
  );
};

export default Reports;
