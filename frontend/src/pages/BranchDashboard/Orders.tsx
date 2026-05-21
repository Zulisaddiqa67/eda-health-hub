// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Search, Filter, ArrowRight, Clock, User, Package, Eye, FileDown } from "lucide-react";
// import { useDashboard } from "@/context/DashboardContext";
// import { DashboardOrder, DashboardOrderStatus } from "@/lib/dashboardData";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// const statusColors: Record<DashboardOrderStatus, string> = {
//   New: "bg-blue-100/50 text-blue-600 border-blue-200",
//   Preparing: "bg-amber-100/50 text-amber-600 border-amber-200",
//   Ready: "bg-emerald-100/50 text-emerald-600 border-emerald-200",
//   Completed: "bg-muted/50 text-muted-foreground border-border",
//   Cancelled: "bg-red-100/50 text-red-600 border-red-200"
// };

import { Package } from "lucide-react";

const OrdersList = () => {
  // Static order management UI — coming soon when backend integration is ready

  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-foreground">Order Management</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">Manage incoming orders and track preparation status.</p>
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground/40">
        <Package size={48} strokeWidth={1} />
        <p className="mt-4 text-sm">Order management coming soon</p>
      </div>
    </div>
  );
};

export default OrdersList;
