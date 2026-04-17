import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Filter, Trash2, CheckCircle2, XCircle, Info, Stethoscope, FileText, Edit3, ArrowRight, Upload, PackageSearch } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { DashboardInventoryItem } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const InventoryManager = () => {
  const { inventory, toggleProductStatus, deleteProduct } = useDashboard();
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredInventory = inventory.filter((item: DashboardInventoryItem) => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight">Product Catalog</h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Monitor your pharmaceutical stock and distribution.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
           <Button variant="outline" className="h-11 px-6 bg-card border-border rounded-xl text-xs font-bold hover:shadow-sm transition-all flex-1 sm:flex-none uppercase tracking-widest">
             <Upload size={16} className="mr-2" /> Import Stock
           </Button>
           <Button 
             onClick={() => navigate("new")}
             className="h-11 px-6 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-card hover:shadow-lg transition-all flex items-center gap-2 flex-1 sm:flex-none uppercase tracking-widest"
           >
             <Plus size={18} /> Add Product
           </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search by name, category, or ID..."
            className="w-full bg-card border border-border h-12 pl-12 pr-4 rounded-2xl text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary/30 outline-none transition-all font-semibold shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-12 px-6 bg-card border-border rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm transition-all hover:bg-muted">
          <Filter size={16} /> Advanced Filters
        </Button>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
        
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Medicine Details</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Classification</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Unit Price</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Inventory Level</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Prescription</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Live Status</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredInventory.length > 0 ? (
                filteredInventory.map((item: DashboardInventoryItem) => (
                  <tr key={item.id} className="hover:bg-primary/[0.01] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-muted overflow-hidden shrink-0 border border-border shadow-sm group-hover:scale-105 transition-transform">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground leading-none">{item.name}</p>
                          <p className="text-[10px] font-bold text-primary uppercase mt-1.5 tracking-tighter">#{item.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <Badge variant="secondary" className="text-[10px] font-bold uppercase tracking-widest bg-muted/80 text-muted-foreground px-2.5 py-0.5 rounded-lg border-none shadow-none">
                        {item.category}
                      </Badge>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-bold tracking-tight">{item.price.toLocaleString()} <span className="text-[9px] text-muted-foreground font-medium uppercase ml-1">FCFA</span></span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-2 min-w-[120px]">
                        <div className="flex items-center justify-between gap-2">
                           <span className={cn(
                             "text-[10px] font-bold uppercase",
                             item.stockQuantity < 20 ? "text-destructive" : "text-foreground"
                           )}>{item.stockQuantity} Units</span>
                           <span className="text-[9px] font-bold text-muted-foreground uppercase opacity-60">Limit 100</span>
                        </div>
                        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden border border-border/50">
                          <div 
                            className={cn("h-full transition-all duration-1000 ease-out", item.stockQuantity < 20 ? "bg-destructive" : "bg-primary")} 
                            style={{ width: `${Math.min((item.stockQuantity / 100) * 100, 100)}%` }} 
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {item.isPrescriptionRequired ? (
                        <Badge className="bg-amber-100/50 text-amber-600 border-amber-200 text-[9px] font-bold px-2 py-0.5 rounded-lg border-opacity-30 flex items-center gap-1 w-fit">
                          <CheckCircle2 size={10} /> REQUIRED
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-muted-foreground border-border text-[9px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 w-fit">
                          <XCircle size={10} /> OTC
                        </Badge>
                      )}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center">
                         <button 
                           onClick={() => toggleProductStatus(item.id)}
                           className={cn(
                             "relative w-10 h-5 rounded-full transition-all duration-300 focus:outline-none shadow-inner",
                             item.status === "Available" ? "bg-primary" : "bg-muted"
                           )}
                         >
                           <div className={cn(
                             "absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform duration-300 shadow-md",
                             item.status === "Available" ? "translate-x-5" : "translate-x-0"
                           )} />
                         </button>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex items-center justify-end gap-2">
                         <Button 
                           variant="outline"
                           onClick={() => navigate(item.id)}
                           className="h-9 w-9 p-0 rounded-xl border-border text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all shadow-sm"
                           title="Edit Product"
                         >
                           <Edit3 size={15} />
                         </Button>
                         <Button 
                           variant="outline"
                           onClick={() => deleteProduct(item.id)}
                           className="h-9 w-9 p-0 rounded-xl border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-all shadow-sm"
                           title="Delete Product"
                         >
                           <Trash2 size={15} />
                         </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                   <td colSpan={7} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center justify-center space-y-4">
                         <div className="w-16 h-16 bg-muted/50 rounded-2xl flex items-center justify-center text-muted-foreground">
                            <PackageSearch size={32} />
                         </div>
                         <div>
                            <p className="text-lg font-bold text-foreground">No matching products</p>
                            <p className="text-sm text-muted-foreground font-medium">Try adjusting your search or filters to find what you're looking for.</p>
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

export default InventoryManager;


