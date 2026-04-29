import { useState, useEffect } from "react";
import { Plus, ChevronRight, ChevronDown, Layers, CheckCircle2, XCircle, Clock, Search, Filter, Loader2, Edit3, Trash2, ShieldCheck, MoreVertical } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import apiFetch from "@/api/apiClient";

type Category = {
  categoryId: string;
  categoryName: string;
  parentId: string | null;
  categoryType: string;
  description: string;
  approvalStatus: "PENDING" | "APPROVED" | "REJECTED";
  createdByRole: string;
  isActive: boolean;
  children?: Category[];
};

const CategoryManagement = () => {
  const { user, token } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCat, setNewCat] = useState<Partial<Category> & { parentName?: string }>({
    categoryName: "",
    categoryType: "PRODUCT",
    parentId: null,
    description: "",
    parentName: ""
  });

  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await apiFetch("/api/v1/categories/all", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data: Category[] = res.ok ? await res.json() : [];
      
      // Build tree structure
      const map: Record<string, Category> = {};
      const roots: Category[] = [];
      
      data.forEach(c => {
        map[c.categoryId] = { ...c, children: [] };
      });
      
      data.forEach(c => {
        if (c.parentId && map[c.parentId]) {
          map[c.parentId].children?.push(map[c.categoryId]);
        } else {
          roots.push(map[c.categoryId]);
        }
      });
      
      setCategories(roots);
    } catch (e) {
      console.error("Failed to fetch categories", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const toggleExpand = (id: string) => {
    const next = new Set(expandedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedIds(next);
  };

  const handleCreate = async () => {
    if (!newCat.categoryName) return;
    try {
      const res = await apiFetch("/api/v1/categories", {
        method: "POST",
        headers: { 
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({
          ...newCat,
          createdByRole: user?.role,
          createdById: user?.id,
          isActive: true
        })
      });
      if (res.ok) {
        setIsModalOpen(false);
        setNewCat({ categoryName: "", categoryType: "PRODUCT", parentId: null, description: "" });
        fetchCategories();
      }
    } catch (e) {
      alert("Creation failed");
    }
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      const res = await apiFetch(`/api/v1/categories/${id}/status?status=${status}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) fetchCategories();
    } catch (e) {
      alert("Update failed");
    }
  };

  const renderCategoryRow = (cat: Category, depth: number = 0) => {
    const isExpanded = expandedIds.has(cat.categoryId);
    const hasChildren = (cat.children?.length || 0) > 0;
    
    return (
      <div key={cat.categoryId} className="flex flex-col">
        <div className={cn(
          "flex items-center gap-4 py-3 px-4 hover:bg-muted/30 transition-colors border-b border-border/50 group",
          cat.approvalStatus === "PENDING" && "bg-amber-50/30"
        )}>
          <div style={{ paddingLeft: `${depth * 24}px` }} className="flex items-center gap-2 flex-1">
            {hasChildren ? (
              <button onClick={() => toggleExpand(cat.categoryId)} className="w-5 h-5 flex items-center justify-center rounded hover:bg-muted transition-colors">
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
            ) : (
              <div className="w-5" />
            )}
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
              depth === 0 ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            )}>
              <Layers size={14} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">{cat.categoryName}</p>
              {cat.description && <p className="text-[10px] text-muted-foreground truncate max-w-[200px]">{cat.description}</p>}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 min-w-[120px]">
            <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md border-none bg-muted/50">
              {cat.categoryType}
            </Badge>
          </div>

          <div className="flex items-center gap-4 min-w-[150px]">
            {cat.approvalStatus === "APPROVED" ? (
              <Badge className="bg-emerald-500/10 text-emerald-600 border-none text-[9px] font-bold flex items-center gap-1">
                <CheckCircle2 size={10} /> APPROVED
              </Badge>
            ) : cat.approvalStatus === "PENDING" ? (
              <Badge className="bg-amber-500/10 text-amber-600 border-none text-[9px] font-bold flex items-center gap-1">
                <Clock size={10} /> PENDING
              </Badge>
            ) : (
              <Badge className="bg-destructive/10 text-destructive border-none text-[9px] font-bold flex items-center gap-1">
                <XCircle size={10} /> REJECTED
              </Badge>
            )}
          </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
              {isSuperAdmin && cat.approvalStatus === "PENDING" && (
                <>
                  <Button onClick={() => handleStatusUpdate(cat.categoryId, "APPROVED")} variant="outline" size="sm" className="h-8 px-2 text-[10px] font-bold text-emerald-600 border-emerald-200 hover:bg-emerald-50">Approve</Button>
                  <Button onClick={() => handleStatusUpdate(cat.categoryId, "REJECTED")} variant="outline" size="sm" className="h-8 px-2 text-[10px] font-bold text-destructive border-destructive/20 hover:bg-destructive/5">Reject</Button>
                </>
              )}
              <Button 
                variant="outline" 
                size="sm" 
                className="h-8 px-2 text-[10px] font-bold gap-1 border-primary/20 hover:bg-primary/5 text-primary"
                onClick={() => {
                  setNewCat({ ...newCat, parentId: cat.categoryId, categoryType: cat.categoryType, parentName: cat.categoryName });
                  setIsModalOpen(true);
                }}
              >
                <Plus size={12} /> Sub-category
              </Button>
            </div>
        </div>
        {isExpanded && cat.children?.map(child => renderCategoryRow(child, depth + 1))}
      </div>
    );
  };

  return (
    <div className="pt-4 md:pt-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Category Architecture</h2>
          <p className="text-sm text-muted-foreground mt-1 font-medium">Manage product and medicine hierarchies</p>
        </div>
        <Button 
          onClick={() => {
            setNewCat({ categoryName: "", categoryType: "PRODUCT", parentId: null, description: "" });
            setIsModalOpen(true);
          }}
          className="h-11 px-6 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-card hover:shadow-lg transition-all flex items-center gap-2 uppercase tracking-widest"
        >
          <Plus size={18} /> New Root Category
        </Button>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card relative">
        <div className="p-4 border-b border-border bg-muted/10 flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              placeholder="Filter categories..." 
              className="w-full bg-background border border-border h-10 pl-10 pr-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="h-10 px-4 rounded-xl text-xs font-bold gap-2">
              <Filter size={14} /> Type
            </Button>
          </div>
        </div>

        <div className="min-h-[400px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="animate-spin text-primary" size={32} />
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Building Hierarchy...</p>
            </div>
          ) : categories.length > 0 ? (
            <div className="divide-y divide-border/30">
              {categories.map(cat => renderCategoryRow(cat))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-sm text-muted-foreground font-medium">No categories defined yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Backdrop */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border bg-muted/10">
              <h3 className="text-lg font-bold">Add New Category</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {newCat.parentId ? (
                  <span>Adding sub-category to <span className="text-primary font-bold">"{newCat.parentName}"</span></span>
                ) : "Creating a new root level category"}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Category Name</label>
                <input 
                  className="w-full bg-background border border-border h-11 px-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  value={newCat.categoryName}
                  onChange={e => setNewCat({ ...newCat, categoryName: e.target.value })}
                  placeholder="e.g. Antibiotics, Surgical Tools..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Type</label>
                  <div className="relative">
                    <input 
                      list="category-types"
                      className="w-full bg-background border border-border h-11 px-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
                      value={newCat.categoryType}
                      onChange={e => setNewCat({ ...newCat, categoryType: e.target.value.toUpperCase() })}
                      disabled={!!newCat.parentId}
                      placeholder="SELECT OR TYPE..."
                    />
                    <datalist id="category-types">
                      {["MEDICINE", "PRODUCT", "DEVICE", "SUPPLY", "WELLNESS", "GENERAL", "OTHER"].map(t => (
                        <option key={t} value={t} />
                      ))}
                      {/* Dynamically add existing types from state if needed */}
                      {Array.from(new Set(categories.map(c => c.categoryType))).map(t => (
                        <option key={t} value={t} />
                      ))}
                    </datalist>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status</label>
                  <div className="h-11 flex items-center px-4 bg-muted/20 rounded-xl border border-border/50 text-xs font-bold text-muted-foreground">
                    {isSuperAdmin ? "AUTO-APPROVED" : "REQUIRES APPROVAL"}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Description</label>
                <textarea 
                  className="w-full bg-background border border-border p-4 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
                  rows={3}
                  value={newCat.description}
                  onChange={e => setNewCat({ ...newCat, description: e.target.value })}
                  placeholder="Tell us about this category..."
                />
              </div>
            </div>
            <div className="p-6 border-t border-border flex items-center justify-end gap-3">
              <Button variant="ghost" onClick={() => setIsModalOpen(false)} className="text-xs font-bold uppercase tracking-widest">Cancel</Button>
              <Button onClick={handleCreate} className="h-11 px-6 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-sm uppercase tracking-widest">Create Category</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManagement;
