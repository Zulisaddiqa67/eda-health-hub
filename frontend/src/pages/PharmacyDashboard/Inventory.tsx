
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Filter, Trash2, CheckCircle2, XCircle, Info, Stethoscope, FileText, Edit3 } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { DashboardInventoryItem } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";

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
    <div className="space-y-6 relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black italic tracking-tight uppercase">Product Catalog</h1>
          <p className="text-sm text-muted-foreground mt-1 font-medium italic">Manage your pharmacy stock and healthcare information.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="h-10 px-4 bg-muted text-foreground border border-border rounded-xl text-xs font-black uppercase tracking-widest hover:bg-muted/80 transition-all flex items-center gap-2">
             Upload CSV
           </button>
           <button 
             onClick={() => navigate("new")}
             className="h-10 px-4 bg-primary text-primary-foreground rounded-xl text-xs font-black uppercase tracking-widest shadow-sm hover:shadow-md transition-all flex items-center gap-2"
           >
             <Plus size={16} strokeWidth={3} /> Add Product
           </button>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, category, or ID..."
            className="w-full bg-card border border-border h-11 pl-10 pr-4 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none font-bold"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="h-11 px-4 bg-card border border-border rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">
          <Filter size={16} /> Filters
        </button>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Category</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Price</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Stock</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Rx Req.</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredInventory.map((item: DashboardInventoryItem) => (
                <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted overflow-hidden shrink-0 border border-border shadow-sm">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground">{item.name}</p>
                        <p className="text-[10px] font-black text-muted-foreground/60 tracking-tighter uppercase">{item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground bg-muted px-2 py-1 rounded-md">{item.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-black">{item.price.toLocaleString()} <span className="text-[10px] not-italic opacity-60">FCFA</span></span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className={cn(
                        "text-sm font-black",
                        item.stockQuantity < 20 ? "text-destructive" : "text-foreground"
                      )}>{item.stockQuantity}</span>
                      <div className="w-20 h-1 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full", item.stockQuantity < 20 ? "bg-destructive" : "bg-primary")} 
                          style={{ width: `${Math.min(item.stockQuantity, 100)}%` }} 
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {item.isPrescriptionRequired ? (
                      <span className="flex items-center gap-1.5 text-[10px] font-black text-warning bg-warning/10 px-2 py-1 rounded-lg">
                        <CheckCircle2 size={12} strokeWidth={3} /> YES
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-[10px] font-black text-muted-foreground bg-muted px-2 py-1 rounded-lg">
                        <XCircle size={12} strokeWidth={3} /> NO
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                       <button 
                         onClick={() => toggleProductStatus(item.id)}
                         className={cn(
                           "relative w-10 h-5 rounded-full transition-all duration-200 focus:outline-none",
                           item.status === "Available" ? "bg-primary" : "bg-muted"
                         )}
                       >
                         <div className={cn(
                           "absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 shadow-sm",
                           item.status === "Available" ? "translate-x-5" : "translate-x-0"
                         )} />
                       </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-1">
                       <button 
                         onClick={() => navigate(item.id)}
                         className="p-2 text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-lg transition-all"
                         title="Edit Product"
                       >
                         <Edit3 size={14} />
                       </button>
                       <button 
                         onClick={() => deleteProduct(item.id)}
                         className="p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg transition-all"
                         title="Delete Product"
                       >
                         <Trash2 size={14} />
                       </button>
                    </div>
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

export default InventoryManager;


