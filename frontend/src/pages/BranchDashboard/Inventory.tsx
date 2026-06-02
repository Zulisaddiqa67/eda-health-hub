import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus, Search, SlidersHorizontal, X, AlertTriangle,
  ChevronUp, ChevronDown, MoreVertical, Edit3, PowerOff, Trash2,
  Loader2, PackageSearch,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import apiFetch from "@/api/apiClient";

type InventoryItem = {
  id?: string;
  productId?: string;
  name?: string;
  productName?: string;
  isVariant?: boolean;
  parentProductId?: string;
  productSku?: string;
  category?: string;
  categoryName?: string;
  categoryId?: string;
  brandName?: string;
  sku?: string;
  price?: number;
  discountPrice?: number;
  minPrice?: number;
  maxPrice?: number;
  stockQuantity?: number;
  isPrescriptionRequired?: boolean;
  prescriptionRequired?: boolean;
  status?: string | boolean;
  imageUrl?: string;
  variants?: any[];
  variantCount?: number;
  pharmacyCount?: number;
  branchCount?: number;
  branchPricing?: Array<unknown>;
  itemType: "MEDICINE" | "PRODUCT";
};

const LOW_STOCK_THRESHOLD = 20;

const isBranchRole = (role?: string | null) => {
  const normalized = String(role || "").toUpperCase();
  return normalized === "BRANCH_ADMIN" || normalized === "BRANCH_STAFF";
};

const InventoryManager = () => {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [statusOpen, setStatusOpen] = useState(false);
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showLowStockAlert, setShowLowStockAlert] = useState(true);
  const [openActionId, setOpenActionId] = useState<string | null>(null);
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const dropdownRef = useRef<HTMLDivElement>(null);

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
      const parentProductsOnly = Array.isArray(products)
        ? products.filter((p: any) => !p?.isVariant && !p?.parentProductId)
        : [];

      const productsWithBranchCounts: InventoryItem[] = await Promise.all(
        parentProductsOnly.map(async (p: any) => {
          const productId = p?.productId || p?.id;
          let branchPricing: any[] = [];

          // If this product has variants, branch pricing may be stored per-variant.
          // Fetch branch-pricing for each variant and combine results. Otherwise
          // fall back to product-level branch-pricing.
          if (Array.isArray(p?.variants) && p.variants.length > 0) {
            try {
              const pricingPerVariant = await Promise.all(
                p.variants.map(async (v: any) => {
                  const vid = v?.productId || v?.id;
                  if (!vid) return [];
                  try {
                    const res = await apiFetch(`/api/v1/products/${vid}/branch-pricing`, {
                      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
                    });
                    return res.ok ? await res.json() : [];
                  } catch {
                    return [];
                  }
                })
              );
              branchPricing = pricingPerVariant.flat();
            } catch {
              branchPricing = [];
            }
          } else if (productId) {
            try {
              const pricingRes = await apiFetch(`/api/v1/products/${productId}/branch-pricing`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
              });
              branchPricing = pricingRes.ok ? await pricingRes.json() : [];
            } catch {
              branchPricing = [];
            }
          }

          const uniqueBranchCount = Array.isArray(branchPricing)
            ? new Set(branchPricing.map((row: any) => row?.branchId).filter(Boolean)).size
            : 0;

            const variantPrices: number[] = Array.isArray(p?.variants)
              ? p.variants
                  .map((v: any) => {
                    const vprice = v?.price ?? v?.minPrice ?? v?.maxPrice ?? null;
                    return vprice == null ? NaN : Number(vprice);
                  })
                  .filter((n: number) => !isNaN(n))
              : [];

            const computedMin = variantPrices.length
              ? Math.min(...variantPrices)
              : (typeof p?.price === "number" ? p.price : (p?.minPrice ?? 0));
            const computedMax = variantPrices.length
              ? Math.max(...variantPrices)
              : (typeof p?.price === "number" ? p.price : (p?.maxPrice ?? computedMin));

            return {
              ...p,
              branchPricing,
              branchCount: uniqueBranchCount,
              variantCount: Array.isArray(p?.variants) ? p.variants.length : 0,
              minPrice: computedMin,
              maxPrice: computedMax,
              itemType: "PRODUCT" as const,
            };
        })
      );

      const combined: InventoryItem[] = [
        ...medicines.map((m: any) => ({ ...m, itemType: "MEDICINE" as const })),
        ...productsWithBranchCounts,
      ];
      setItems(combined);
    } catch {
      setError("Failed to load inventory. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchInventory(); }, [token]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenActionId(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const displayName     = (item: InventoryItem) => item.name || item.productName || "—";
  const displayId       = (item: InventoryItem) => item.id || item.productId || "—";
  const displayRx       = (item: InventoryItem) => item.prescriptionRequired || item.isPrescriptionRequired;
  const displaySku      = (item: InventoryItem) => item.sku || (item as any).productSku || "—";
  const displayCategory = (item: InventoryItem) => item.categoryName || item.category || "—";
  const displayImageUrl = (item: InventoryItem) => {
    if (item.imageUrl) return item.imageUrl;
    if (Array.isArray(item.variants)) {
      const variant = item.variants.find((v: any) => v?.imageUrl || (Array.isArray(v?.imageUrls) && v.imageUrls.length > 0));
      if (variant) return variant.imageUrl || variant.imageUrls?.[0] || "";
    }
    return "";
  };
  const displayStock    = (item: InventoryItem) => {
    if (Array.isArray((item as any).variants) && (item as any).variants.length > 0) {
      return (item as any).variants.reduce((sum: number, v: any) => {
        const quantity = Number(v?.stockQuantity ?? 0);
        return sum + (isNaN(quantity) ? 0 : quantity);
      }, 0);
    }
    return item.stockQuantity ?? 0;
  };
  const displayPharmacyCount = (item: InventoryItem) => {
    if (typeof item.pharmacyCount === "number") return item.pharmacyCount;
    if (typeof item.branchCount === "number") return item.branchCount;

    // If branchPricing exists at product level, count unique branchIds
    if (Array.isArray(item.branchPricing)) {
      const ids = new Set((item.branchPricing as any[]).map(r => r?.branchId).filter(Boolean));
      return ids.size;
    }

    // Check variants for branchAssignments/branchPricing entries
    if (Array.isArray((item as any).variants)) {
      const collected = new Set<string>();
      (item as any).variants.forEach((v: any) => {
        if (Array.isArray(v.branchAssignments)) {
          v.branchAssignments.forEach((b: any) => { if (b?.branchId) collected.add(String(b.branchId)); });
        }
        if (Array.isArray(v.branchPricing)) {
          v.branchPricing.forEach((b: any) => { if (b?.branchId) collected.add(String(b.branchId)); });
        }
      });
      if (collected.size > 0) return collected.size;
    }

    return 0;
  };

  const displayStatus = (item: InventoryItem): "active" | "draft" | "inactive" => {
    if (item.itemType === "MEDICINE") {
      return item.status === true || item.status === "ACTIVE" ? "active" : "inactive";
    }
    if (item.status === "ACTIVE") return "active";
    if (item.status === "INACTIVE") return "inactive";
    return "draft";
  };

  const resolveImageUrl = (url?: string) => {
    if (!url) return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    // If the returned path is already absolute on this origin, use it directly
    if (trimmed.startsWith("/")) return trimmed;

    const baseFromEnv = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
    if (baseFromEnv) {
      return `${baseFromEnv}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
    }

    // Fallback to current host (preserve port if present)
    if (typeof window !== "undefined") {
      const prefix = `${window.location.protocol}//${window.location.host}`;
      return `${prefix}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
    }

    return trimmed;
  };

  const displayPrice = (item: InventoryItem) => {
    const minPrice = typeof item.minPrice === "number" ? item.minPrice : item.price ?? 0;
    const maxPrice = typeof item.maxPrice === "number" ? item.maxPrice : item.price ?? 0;
    const discount = item.discountPrice ?? 0;

    if (discount > 0 && discount < minPrice) {
      return `$${discount.toFixed(2)} - $${maxPrice.toFixed(2)}`;
    }

    if (minPrice === maxPrice) {
      return `$${minPrice.toFixed(2)}`;
    }

    return `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}`;
  };

  const lowStockItems = items.filter(i => displayStock(i) > 0 && displayStock(i) < LOW_STOCK_THRESHOLD);
  const statusOptions = ["All", "Active", "Draft", "Inactive"];

  const filtered = items.filter(item => {
    const matchesStatus = statusFilter === "All" || displayStatus(item) === statusFilter.toLowerCase();
    const name = displayName(item).toLowerCase();
    const sku  = displaySku(item).toLowerCase();
    const cat  = displayCategory(item).toLowerCase();
    const matchesSearch = !searchTerm ||
      name.includes(searchTerm.toLowerCase()) ||
      sku.includes(searchTerm.toLowerCase()) ||
      cat.includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSort = (col: string) => {
    if (sortCol === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortCol(col); setSortDir("asc"); }
  };

  const sorted = [...filtered].sort((a, b) => {
    if (!sortCol) return 0;
    let av: any, bv: any;
    if (sortCol === "name")  { av = displayName(a);  bv = displayName(b); }
    if (sortCol === "stock") { av = displayStock(a); bv = displayStock(b); }
    if (sortCol === "price") { av = a.price ?? 0;    bv = b.price ?? 0; }
    if (typeof av === "string") return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    return sortDir === "asc" ? av - bv : bv - av;
  });

  const handleDelete = async (item: InventoryItem) => {
    const id = displayId(item);
    const endpoint = item.itemType === "MEDICINE" ? `/api/v1/medicines/${id}` : `/api/v1/products/${id}`;
    if (!window.confirm(`Delete "${displayName(item)}"?`)) return;

    if (item.itemType === "PRODUCT") {
      const secondPrompt = isBranchRole(user?.role)
        ? "Confirm again: this will remove this product only from your branch stock."
        : "Confirm again: this will remove this product from chain product details and branch stock records.";
      if (!window.confirm(secondPrompt)) return;
    }

    try {
      await apiFetch(endpoint, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      setItems(prev => prev.filter(i => displayId(i) !== id));
    } catch {
      alert("Delete failed. Please try again.");
    }
    setOpenActionId(null);
  };

  const handleDeactivate = async (item: InventoryItem) => {
    const id = displayId(item);
    const status = displayStatus(item);
    const nextStatus = status === "inactive" ? "active" : "inactive";

    if (!window.confirm(`${nextStatus === "inactive" ? "Deactivate" : "Activate"} "${displayName(item)}"?`)) {
      return;
    }

    try {
      if (item.itemType === "MEDICINE") {
        const res = await apiFetch(`/api/v1/medicines/${id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify({ status: nextStatus === "active" }),
        });
        if (!res.ok) {
          throw new Error("Failed to update medicine status");
        }
      } else {
        const detailRes = await apiFetch(`/api/v1/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!detailRes.ok) {
          throw new Error("Failed to load product details");
        }

        const product = await detailRes.json();
        const { variants, imageUrls, createdAt, updatedAt, categoryName, minPrice, maxPrice, ...rest } = product || {};
        const payload = {
          ...rest,
          status: nextStatus === "active" ? "ACTIVE" : "INACTIVE",
        };

        const res = await apiFetch(`/api/v1/products/${id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error("Failed to update product status");
        }
      }

      await fetchInventory();
      if (nextStatus === "inactive" && statusFilter === "Active") {
        setStatusFilter("All");
      }
    } catch {
      alert("Status update failed. Please try again.");
    }

    setOpenActionId(null);
  };

  const SortIcon = ({ col }: { col: string }) => (
    <span className="inline-flex flex-col ml-1 -mb-0.5 opacity-40">
      <ChevronUp size={10} className={cn(sortCol === col && sortDir === "asc" ? "opacity-100 text-primary" : "")} />
      <ChevronDown size={10} className={cn(sortCol === col && sortDir === "desc" ? "opacity-100 text-primary" : "")} />
    </span>
  );

  const StatusBadge = ({ status }: { status: "active" | "draft" | "inactive" }) => {
    const map: Record<string, string> = {
      active:   "bg-emerald-100 text-emerald-700 border-emerald-200",
      draft:    "bg-slate-100 text-slate-500 border-slate-200",
      inactive: "bg-red-100 text-red-600 border-red-200",
    };
    const dot: Record<string, string> = {
      active: "bg-emerald-500",
      draft:  "bg-slate-400",
      inactive: "bg-red-500",
    };
    return (
      <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border", map[status])}>
        <span className={cn("w-1.5 h-1.5 rounded-full", dot[status])} />
        {status}
      </span>
    );
  };

  return (
    <section className="py-6 animate-in fade-in duration-500">
      <div className="border border-border rounded-2xl bg-card shadow-sm">
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Product Management</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage pharmaceutical inventory across all locations</p>
          </div>
          <Button
            onClick={() => navigate("/branch-dashboard/inventory/new?type=PRODUCT")}
            className="h-10 px-5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg text-sm font-semibold flex items-center gap-2 shrink-0"
          >
            <Plus size={16} /> Add Product
          </Button>
        </div>

        {showLowStockAlert && lowStockItems.length > 0 && (
          <div className="px-6 pb-4">
            <div className="flex items-start gap-3 bg-orange-50 border border-orange-200 rounded-xl px-4 py-3.5">
              <AlertTriangle size={18} className="text-orange-500 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-orange-700">Low Stock Alert</p>
                <p className="text-xs text-orange-600 mb-2.5">
                  {lowStockItems.length} product{lowStockItems.length > 1 ? "s are" : " is"} running low on stock:
                </p>
                <div className="flex flex-wrap gap-2">
                  {lowStockItems.slice(0, 4).map(item => (
                    <span key={displayId(item)} className="inline-flex items-center px-2.5 py-1 bg-white border border-orange-200 rounded-full text-xs font-medium text-orange-700">
                      {displayName(item)} ({displayStock(item)} left)
                    </span>
                  ))}
                  {lowStockItems.length > 4 && (
                    <button className="text-xs font-semibold text-orange-600 hover:underline self-center">Show product</button>
                  )}
                </div>
              </div>
              <button onClick={() => setShowLowStockAlert(false)} className="text-orange-400 hover:text-orange-600 shrink-0">
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        <div className="border-t border-border px-6 py-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px] max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by user ID, contact, pharmacy..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-9 pr-4 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50"
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setStatusOpen(o => !o)}
              className="h-10 px-4 flex items-center gap-2 bg-background border border-border rounded-lg text-sm font-medium hover:bg-muted/30 transition-colors"
            >
              <span className={cn("w-2 h-2 rounded-full", statusFilter === "Active" ? "bg-emerald-500" : statusFilter === "Inactive" ? "bg-red-400" : statusFilter === "Draft" ? "bg-slate-400" : "bg-muted-foreground/50")} />
              {statusFilter}
              <ChevronDown size={14} className="text-muted-foreground" />
            </button>
            {statusOpen && (
              <div className="absolute top-12 left-0 z-50 bg-white border border-border rounded-xl shadow-lg py-1 min-w-[140px]">
                {statusOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => { setStatusFilter(opt); setStatusOpen(false); }}
                    className={cn("w-full text-left px-4 py-2.5 text-sm hover:bg-muted/40 transition-colors", statusFilter === opt && "font-semibold text-primary")}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="h-10 px-4 flex items-center gap-2 bg-background border border-border rounded-lg text-sm font-medium hover:bg-muted/30 transition-colors ml-auto">
            <SlidersHorizontal size={15} /> Filters
          </button>
        </div>

        <div className="border-t border-border px-6 pb-6 pt-4">
          <div className="bg-white border border-border rounded-xl shadow-sm" ref={dropdownRef}>
        <div>
          <table className="w-full table-fixed text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/10">
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort("name")}>
                  Product Name <SortIcon col="name" />
                </th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide">Category</th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide">SKU</th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort("price")}>
                  Price Range <SortIcon col="price" />
                </th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort("stock")}>
                  Total Inventory <SortIcon col="stock" />
                </th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide">Pharmacy</th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide">Variants</th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="px-4 py-3.5 font-semibold text-xs text-muted-foreground uppercase tracking-wide text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={9} className="py-20 text-center">
                    <Loader2 size={30} className="animate-spin text-primary mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">Loading inventory...</p>
                  </td>
                </tr>
              ) : error ? (
                <tr><td colSpan={9} className="py-16 text-center text-sm text-destructive">{error}</td></tr>
              ) : sorted.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-20 text-center">
                    <PackageSearch size={36} className="text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">No products found</p>
                  </td>
                </tr>
              ) : (
                sorted.map((item, idx) => {
                  const id = displayId(item);
                  const stock = displayStock(item);
                  const isLow = stock > 0 && stock < LOW_STOCK_THRESHOLD;
                  const isOpen = openActionId === id;

                  return (
                    <tr key={id + idx} className="hover:bg-muted/10 transition-colors">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {displayImageUrl(item) ? (
                            <img
                              src={resolveImageUrl(displayImageUrl(item))}
                              alt={displayName(item)}
                              className="w-9 h-9 rounded-lg object-cover shrink-0 border border-border"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/10">
                              <span className="text-primary text-[10px] font-bold">Rx</span>
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-foreground leading-tight truncate max-w-[220px]">{displayName(item)}</p>
                            {displayRx(item) && (
                              <p className="text-xs text-primary font-medium mt-0.5">Requires Prescription</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-foreground truncate">{displayCategory(item)}</td>
                      <td className="px-4 py-4 text-sm text-muted-foreground truncate">{displaySku(item)}</td>
                      <td className="px-4 py-4 text-sm font-medium text-foreground">{displayPrice(item)}</td>
                      <td className="px-4 py-4">
                        <span className={cn("text-sm font-semibold inline-flex items-center gap-1.5", isLow ? "text-orange-500" : "text-foreground")}>
                          {stock}{isLow && <AlertTriangle size={13} />}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold">{displayPharmacyCount(item)}</span>
                      </td>
                      <td className="px-4 py-4 text-sm text-foreground">{item.variantCount ?? 0}</td>
                      <td className="px-4 py-4"><StatusBadge status={displayStatus(item)} /></td>
                      <td className="px-4 py-4 text-right">
                        <div className="relative inline-block">
                          <button
                            onClick={() => setOpenActionId(isOpen ? null : id)}
                            className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
                          >
                            <MoreVertical size={16} />
                          </button>
                          {isOpen && (
                            <div className="absolute right-0 top-10 z-[100] bg-white border border-border rounded-xl shadow-xl py-1.5 w-48 max-h-[60vh] overflow-y-auto">
                              <button
                                onClick={() => { navigate(`${id}?type=${item.itemType}`); setOpenActionId(null); }}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:bg-muted/40 transition-colors"
                              >
                                <Edit3 size={15} className="text-muted-foreground" /> Edit Product
                              </button>
                              <button
                                onClick={() => handleDeactivate(item)}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground hover:bg-muted/40 transition-colors"
                              >
                                <PowerOff size={15} className="text-muted-foreground" /> {displayStatus(item) === "inactive" ? "Activate Product" : "Deactivate Product"}
                              </button>
                              <div className="my-1 h-px bg-border mx-2" />
                              <button
                                onClick={() => handleDelete(item)}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-destructive hover:bg-red-50 transition-colors"
                              >
                                <Trash2 size={15} /> Delete Product
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InventoryManager;
