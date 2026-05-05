import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Filter, Trash2, CheckCircle2, XCircle, Edit3, Upload, PackageSearch, Loader2, Pill, Package } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import apiFetch from "@/api/apiClient";

type InventoryItem = {
  id?: string;          // medicine id
  productId?: string;   // product id
  name?: string;        // medicine name
  productName?: string; // product name  
  category?: string;
  categoryId?: string;
  brandName?: string;
  price?: number;
  stockQuantity?: number;
  isPrescriptionRequired?: boolean;
  prescriptionRequired?: boolean;
  status?: string | boolean;
  imageUrl?: string;
  itemType: "MEDICINE" | "PRODUCT";
};

const PLACEHOLDER_IMG = "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=80&h=80&fit=crop";

const InventoryManager = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"ALL" | "MEDICINE" | "PRODUCT">("ALL");
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInventory = async () => {
    setLoading(true);
    setError(null);
    try {
      const [medRes, prodRes] = await Promise.all([
        apiFetch("/api/v1/medicines"),
        apiFetch("/api/v1/products"),
      ]);

      const medicines = medRes.ok ? await medRes.json() : [];
      const products = prodRes.ok ? await prodRes.json() : [];

      const combined: InventoryItem[] = [
        ...medicines.map((m: any) => ({ ...m, itemType: "MEDICINE" as const })),
        ...products.map((p: any) => ({ ...p, itemType: "PRODUCT" as const })),
      ];
      setItems(combined);
    } catch (e) {
      setError("Failed to load inventory. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleDelete = async (item: InventoryItem) => {
    const id = item.id || item.productId;
    const endpoint = item.itemType === "MEDICINE" ? `/api/v1/medicines/${id}` : `/api/v1/products/${id}`;
    if (!window.confirm(`Retire "${item.name || item.productName}" from inventory?`)) return;
    try {
      await apiFetch(endpoint, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setItems(prev => prev.filter(i => (i.id || i.productId) !== id));
    } catch {
      alert("Delete failed. Please try again.");
    }
  };

  const handleEdit = (item: InventoryItem) => {
    const id = item.id || item.productId;
    navigate(`${id}?type=${item.itemType}`);
  };

  const displayName = (item: InventoryItem) => item.name || item.productName || "—";
  const displayId = (item: InventoryItem) => item.id || item.productId || "—";
  const displayRx = (item: InventoryItem) => item.prescriptionRequired || item.isPrescriptionRequired;
  const displayStatus = (item: InventoryItem) => {
    if (item.itemType === "MEDICINE") return item.status === true || item.status === 1;
    return item.status === "ACTIVE";
  };

  const filtered = items.filter(item => {
    const matchesTab = activeTab === "ALL" || item.itemType === activeTab;
    const name = displayName(item).toLowerCase();
    const id = displayId(item).toLowerCase();
    const brand = (item.brandName || "").toLowerCase();
    const matchesSearch = name.includes(searchTerm.toLowerCase()) ||
      id.includes(searchTerm.toLowerCase()) ||
      brand.includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="pt-4 md:pt-6 space-y-4 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight">Product Catalog</h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            {loading ? "Syncing with database..." : `${items.length} items in inventory`}
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button variant="outline" onClick={fetchInventory} className="h-11 px-6 bg-card border-border rounded-xl text-xs font-bold hover:shadow-sm transition-all flex-1 sm:flex-none uppercase tracking-widest">
            <Upload size={16} className="mr-2" /> Refresh
          </Button>
          <Button
            onClick={() => navigate("add")}
            className="h-11 px-6 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-card hover:shadow-lg transition-all flex items-center gap-2 flex-1 sm:flex-none uppercase tracking-widest"
          >
            <Plus size={18} /> Add Product
          </Button>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2 bg-muted/30 rounded-xl p-1 border border-border">
          {(["ALL", "MEDICINE", "PRODUCT"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-1.5",
                activeTab === tab ? "bg-card shadow-sm text-primary border border-border" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {tab === "MEDICINE" && <Pill size={12} />}
              {tab === "PRODUCT" && <Package size={12} />}
              {tab}
            </button>
          ))}
        </div>
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search by name, brand, or ID..."
            className="w-full bg-card border border-border h-12 pl-12 pr-4 rounded-2xl text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary/30 outline-none transition-all font-semibold shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card relative">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Item Details</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Type</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Unit Price</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Inventory Level</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Prescription</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <Loader2 size={36} className="animate-spin text-primary" />
                      <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Loading Inventory...</p>
                    </div>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={7} className="px-8 py-20 text-center text-destructive font-bold">{error}</td>
                </tr>
              ) : filtered.length > 0 ? (
                filtered.map((item, idx) => (
                  <tr key={displayId(item) + idx} className="hover:bg-primary/[0.01] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-muted overflow-hidden shrink-0 border border-border shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={displayName(item)}
                              className="w-full h-full object-cover"
                              onError={(e) => { (e.target as HTMLImageElement).src = item.itemType === 'MEDICINE' ? PLACEHOLDER_IMG : ''; }}
                            />
                          ) : (
                            item.itemType === 'MEDICINE' ? (
                                <img src={PLACEHOLDER_IMG} alt="Placeholder" className="w-full h-full object-cover" />
                            ) : (
                                <Package size={20} className="text-muted-foreground/40" />
                            )
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground leading-none">{displayName(item)}</p>
                          {item.brandName && <p className="text-[10px] text-muted-foreground font-medium mt-1">{item.brandName}</p>}
                          <p className="text-[10px] font-bold text-primary uppercase mt-1 tracking-tighter">#{displayId(item).slice(0, 8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-lg border-none shadow-none flex items-center gap-1 w-fit",
                          item.itemType === "MEDICINE" ? "bg-blue-500/10 text-blue-600" : "bg-emerald-500/10 text-emerald-600"
                        )}
                      >
                        {item.itemType === "MEDICINE" ? <Pill size={10} /> : <Package size={10} />}
                        {item.itemType}
                      </Badge>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        {item.itemType === "PRODUCT" && item.price && item.price > (item as any).discountPrice && (item as any).discountPrice > 0 ? (
                          <>
                            <span className="text-[10px] text-muted-foreground line-through font-medium">
                              {item.price.toLocaleString()} FCFA
                            </span>
                            <span className="text-sm font-bold text-emerald-600 tracking-tight">
                              {((item as any).discountPrice).toLocaleString()} <span className="text-[9px] font-medium uppercase ml-1 text-muted-foreground">FCFA</span>
                            </span>
                          </>
                        ) : (
                          <span className="text-sm font-bold tracking-tight">
                            {(item.price || 0).toLocaleString()} <span className="text-[9px] text-muted-foreground font-medium uppercase ml-1">FCFA</span>
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-2 min-w-[120px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className={cn("text-[10px] font-bold uppercase", (item.stockQuantity || 0) < 20 ? "text-destructive" : "text-foreground")}>
                            {item.stockQuantity ?? 0} Units
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden border border-border/50">
                          <div
                            className={cn("h-full transition-all duration-1000 ease-out", (item.stockQuantity || 0) < 20 ? "bg-destructive" : "bg-primary")}
                            style={{ width: `${Math.min(((item.stockQuantity || 0) / 100) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {displayRx(item) ? (
                        <Badge className="bg-amber-100/50 text-amber-600 border-amber-200 text-[9px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 w-fit">
                          <CheckCircle2 size={10} /> REQUIRED
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-muted-foreground border-border text-[9px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 w-fit">
                          <XCircle size={10} /> OTC
                        </Badge>
                      )}
                    </td>
                    <td className="px-8 py-6">
                      <div className={cn(
                        "w-2 h-2 rounded-full inline-block mr-2",
                        displayStatus(item) ? "bg-emerald-500" : "bg-muted-foreground"
                      )} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                        {displayStatus(item) ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleEdit(item)}
                          className="h-9 w-9 p-0 rounded-xl border-border text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all shadow-sm"
                          title="Edit"
                        >
                          <Edit3 size={15} />
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleDelete(item)}
                          className="h-9 w-9 p-0 rounded-xl border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 transition-all shadow-sm"
                          title="Delete"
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
                        <p className="text-lg font-bold text-foreground">No items found</p>
                        <p className="text-sm text-muted-foreground font-medium">Try adjusting your search or add new inventory.</p>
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
