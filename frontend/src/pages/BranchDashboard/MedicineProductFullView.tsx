import { useState, useEffect } from "react";
import { useParams, useNavigate, Link, useSearchParams } from "react-router-dom";
import {
  ChevronLeft, Save, Trash2, Pill, Package, Activity,
  ShieldCheck, Tag, Building2, Layers, Hash, Calendar,
  Boxes, Barcode as BarcodeIcon, FlaskConical, ChevronDown, Upload, Plus, Copy, MapPin, X, Check
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import apiFetch from "@/api/apiClient";
import { toast } from "react-toastify";

type Category = { categoryId: string; categoryName: string; categoryType?: string };
type ProductMatch = {
  productId: string;
  productName: string;
  productSku?: string;
  brandName?: string;
  manufacturer?: string;
  activeSalt?: string;
  saltStrength?: string;
  dosageForm?: string;
  packSize?: string;
  imageUrl?: string;
  isVariant?: boolean;
  parentProductName?: string;
};

type VariantRow = {
  productId?: string;
  productName: string;
  productSku: string;
  skuSuffix: string;
  saltStrength: string;
  packSize: string;
  price: string;
  stockQuantity: string;
  imageUrl?: string;
  branchAssignments?: VariantBranchAssignment[];
};

type BranchOption = {
  branchId: string;
  branchName: string;
  city?: string;
  address?: string;
};

type VariantBranchAssignment = {
  branchId: string;
  branchName: string;
  city?: string;
  address?: string;
  stocks: string;
  price: string;
};

type AssignmentDraftMap = Record<string, { selected: boolean; stocks: string; price: string }>;

const MEDICINE_DEFAULTS = {
  name: "", genericName: "", brandName: "", activeSalt: "",
  saltStrength: "", saltForm: "", combinationSalts: "", dosageForm: "",
  packSize: "", barcode: "", sku: "", categoryId: "", manufacturerId: "",
  prescriptionRequired: false, storageCondition: "", sideEffects: "",
  usageInstructions: "", indications: "", contraindications: "",
  avoidDrugUsage: "", price: "", stockQuantity: "", batchNumber: "",
  expiryDate: "", imageUrl: "", status: true,
};

const PRODUCT_DEFAULTS = {
  productName: "", productType: "WELLNESS", categoryId: "", brandName: "",
  manufacturer: "", activeSalt: "", saltStrength: "", dosageForm: "", packSize: "",
  productSku: "", description: "", imageUrl: "", price: "", discountPrice: "",
  stockQuantity: "", barcode: "", isPrescriptionRequired: false, status: "ACTIVE",
};

const Field = ({
  label, children, col = 1,
}: { label: string; children: React.ReactNode; col?: number }) => (
  <div className={col === 2 ? "md:col-span-2" : col === 3 ? "md:col-span-3" : ""}>
    <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5 ml-0.5">
      {label}
    </label>
    {children}
  </div>
);

const inputCls = "w-full h-10 bg-muted/10 border border-border rounded-lg px-3 text-sm font-medium focus:border-primary/40 focus:ring-2 focus:ring-primary/5 outline-none transition-all";
const textareaCls = "w-full bg-muted/10 border border-border rounded-lg px-3 py-2 text-sm font-medium focus:border-primary/40 focus:ring-2 focus:ring-primary/5 outline-none transition-all resize-none";
const PRODUCT_DOSAGE_TYPES = [
  "Tablets",
  "Capsules",
  "Syrup",
  "Injection",
  "Drops",
  "Ointment",
  "Cream",
  "Inhaler",
  "Powder",
  "Other",
];

const isBranchRole = (role?: string | null) => {
  const normalized = String(role || "").toUpperCase();
  return normalized === "BRANCH_ADMIN" || normalized === "BRANCH_STAFF";
};

const SectionCard = ({ title, icon: Icon, children, iconClass = "text-primary", bgClass = "bg-primary/10" }: {
  title: string; icon: any; children: React.ReactNode; iconClass?: string; bgClass?: string;
}) => (
  <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
    <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-border bg-muted/20">
      <div className={`p-1.5 ${bgClass} ${iconClass} rounded-lg`}>
        <Icon size={14} />
      </div>
      <h3 className="text-[11px] font-bold uppercase tracking-widest">{title}</h3>
    </div>
    <div className="p-5">
      {children}
    </div>
  </div>
);

const MedicineProductFullView = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();

  const isEditMode = !!id && id !== "new";
  const requestedType = "";
  const isMedicine = false;
  const apiBase = "/api/v1/products";
  const canManageBranchAssignments = user?.role === "CHAIN_ADMIN" || user?.role === "SUPER_ADMIN" || user?.role === "BRANCH_ADMIN";
  const isBranchAdmin = user?.role === "BRANCH_ADMIN";
  const isBranchManager = user?.role === "BRANCH_ADMIN" || user?.role === "BRANCH_STAFF";

  const [form, setForm] = useState<Record<string, any>>(isMedicine ? MEDICINE_DEFAULTS : PRODUCT_DEFAULTS);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [categoryPath, setCategoryPath] = useState<{ level: number; categories: Category[]; selectedId: string }[]>([]);
  const [productSuggestions, setProductSuggestions] = useState<ProductMatch[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [variantsEnabled, setVariantsEnabled] = useState(false);
  const [variants, setVariants] = useState<VariantRow[]>([]);
  const [productBranchAssignments, setProductBranchAssignments] = useState<VariantBranchAssignment[]>([]);
  const [currentBranchId, setCurrentBranchId] = useState<string | null>(null);
  const [availableBranches, setAvailableBranches] = useState<BranchOption[]>([]);
  const [assignmentModalVariantIndex, setAssignmentModalVariantIndex] = useState<number | null>(null);
  const [assignmentSearch, setAssignmentSearch] = useState("");
  const [assignmentDraft, setAssignmentDraft] = useState<AssignmentDraftMap>({});

  const set = (key: string, val: any) => setForm(prev => ({ ...prev, [key]: val }));
  const shouldSuggestProducts = (value: string) => {
    const len = value.trim().length;
    return len >= 3 && len <= 4;
  };
  const selectedCategoryLooksMedicine = categoryPath.some((level) => {
    if (!level.selectedId) return false;
    const selected = level.categories.find((cat) => cat.categoryId === level.selectedId);
    return String(selected?.categoryName || "").toLowerCase().includes("medicin");
  });
  const normalizedProductType = String(form.productType || "").trim().toUpperCase();
  const isMedicineCategory =
    normalizedProductType === "MEDICINE" ||
    normalizedProductType === "MEDICINES" ||
    selectedCategoryLooksMedicine;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    set(name, type === "number" ? (value === "" ? "" : Number(value)) : value);
  };

  // Fetch existing item in edit mode
  useEffect(() => {
    if (!isEditMode) return;
    apiFetch(`${apiBase}/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data) {
          setForm(data);
          if (!isMedicine && Array.isArray(data.variants) && data.variants.length > 0) {
            setVariantsEnabled(true);
            setVariants(
              data.variants.map((v: any) => {
                const baseSku = String(data.productSku || "").trim();
                const fullSku = v.productSku || "";
                const skuSuffix = baseSku && fullSku.startsWith(baseSku)
                  ? fullSku.slice(baseSku.length)
                  : fullSku;
                return {
                  productId: v.productVariantId,
                  productName: v.productName || "",
                  productSku: fullSku,
                  skuSuffix,
                  saltStrength: v.saltStrength || "",
                  packSize: v.packSize || "",
                  price: v.minPrice != null ? String(v.minPrice) : "",
                  stockQuantity: v.stockQuantity != null ? String(v.stockQuantity) : "",
                  imageUrl: v.imageUrl || "",
                  branchAssignments: v.branchPricing || [],
                };
              })
            );
          }
        }
        else navigate("/branch-dashboard/inventory");
      })
      .catch(() => navigate("/branch-dashboard/inventory"))
      .finally(() => setLoading(false));
  }, [isEditMode, id, apiBase, token, navigate]);

  useEffect(() => {
    apiFetch("/api/v1/branch/my", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((b) => {
        if (b?.branchId) setCurrentBranchId(b.branchId);
      })
      .catch(() => {
        // non-fatal: payload can still be saved without branchPricing array
      });
  }, [token]);

  useEffect(() => {
    if (isMedicine) return;
    apiFetch("/api/v1/branches", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        if (!Array.isArray(rows)) {
          setAvailableBranches([]);
          return;
        }
        const mapped = rows
          .map((row: any) => {
            const b = row?.branch ?? row;
            const branchId = String(b?.branchId || "").trim();
            if (!branchId) return null;
            return {
              branchId,
              branchName: b?.branchName || "Unnamed Branch",
              city: b?.city || "",
              address: b?.address || "",
            } as BranchOption;
          })
          .filter(Boolean) as BranchOption[];
        setAvailableBranches(mapped);
      })
      .catch(() => setAvailableBranches([]));
  }, [isMedicine, token]);

  useEffect(() => {
    if (isMedicine || !isEditMode || !id) return;

    let cancelled = false;

    apiFetch(`/api/v1/products/${id}/branch-pricing`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((rows) => {
        if (cancelled || !Array.isArray(rows)) return;

        const mapped = rows.map((r: any) => {
          const branch = availableBranches.find((b) => b.branchId === r.branchId);
          return {
            branchId: r.branchId,
            branchName: branch?.branchName || "Unknown Branch",
            city: branch?.city,
            address: branch?.address,
            stocks: r.stocks != null ? String(r.stocks) : "",
            price: r.price != null ? String(r.price) : "",
          } as VariantBranchAssignment;
        });

        setProductBranchAssignments(mapped);
      })
      .catch(() => {
        // non-fatal
      });

    return () => {
      cancelled = true;
    };
  }, [isMedicine, isEditMode, id, token, availableBranches]);

  useEffect(() => {
    if (isMedicine) return;
    const term = String(form.productName || "").trim();
    if (!shouldSuggestProducts(term)) {
      setProductSuggestions([]);
      setSuggestionsLoading(false);
      setShowSuggestions(false);
      return;
    }

    let cancelled = false;
    setSuggestionsLoading(true);
    const t = setTimeout(async () => {
      try {
        const res = await apiFetch(`/api/v1/products/search?q=${encodeURIComponent(term)}&limit=8`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) {
          setProductSuggestions(Array.isArray(data) ? data : []);
          setShowSuggestions(Array.isArray(data) && data.length > 0);
        }
      } catch {
        if (!cancelled) {
          setProductSuggestions([]);
          setShowSuggestions(false);
        }
      } finally {
        if (!cancelled) setSuggestionsLoading(false);
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [form.productName, isMedicine, token]);

  // Initial fetch: Top level categories
  useEffect(() => {
    apiFetch(`/api/v1/categories?type=${requestedType}`)
      .then(r => r.ok ? r.json() : [])
      .then(cats => {
        setCategoryPath([{ level: 0, categories: cats, selectedId: "" }]);
      })
      .catch(() => {});
  }, [requestedType]);

  // Resolve full path in edit mode
  useEffect(() => {
    if (!isEditMode || !form.categoryId || categoryPath.length === 0 || categoryPath[0].selectedId !== "") return;

    const resolvePath = async () => {
      let currentId = form.categoryId;
      const pathIds: string[] = [];
      
      // 1. Trace up to find all parent IDs
      while (currentId) {
        try {
          const res = await apiFetch(`/api/v1/categories/${currentId}`);
          if (!res.ok) break;
          const cat = await res.json();
          pathIds.unshift(currentId);
          currentId = cat.parentId;
        } catch { break; }
      }

      // 2. Build the categoryPath levels sequentially
      const newPath: typeof categoryPath = [];
      let parentId: string | null = null;

      for (let i = 0; i < pathIds.length; i++) {
        const targetId = pathIds[i];
        const endpoint = parentId ? `/api/v1/categories/${parentId}/children` : `/api/v1/categories?type=${requestedType}`;
        const res = await apiFetch(endpoint);
        const categories = res.ok ? await res.json() : [];
        
        newPath.push({ level: i, categories, selectedId: targetId });
        parentId = targetId;
      }

      // 3. Check for any children of the final selected category to add one more level
      if (parentId) {
        const finalRes = await apiFetch(`/api/v1/categories/${parentId}/children`);
        const finalCats = finalRes.ok ? await finalRes.json() : [];
        if (finalCats.length > 0) {
          newPath.push({ level: pathIds.length, categories: finalCats, selectedId: "" });
        }
      }

      setCategoryPath(newPath);
    };

    resolvePath();
  }, [isEditMode, form.categoryId, requestedType]);

  const handleCategoryChange = async (levelIndex: number, selectedId: string) => {
    // 1. Update the selection for this level
    const updatedPath = [...categoryPath];
    updatedPath[levelIndex].selectedId = selectedId;
    
    // 2. Truncate any levels below this one
    const truncatedPath = updatedPath.slice(0, levelIndex + 1);
    
    // 3. Save the most specific ID
    set("categoryId", selectedId || (levelIndex > 0 ? updatedPath[levelIndex - 1].selectedId : ""));

    // 4. Auto-pick product type based on selected category
    if (selectedId) {
      const selectedCat = categoryPath[levelIndex].categories.find(c => c.categoryId === selectedId);
      if (selectedCat?.categoryType && !isMedicine) {
        set("productType", selectedCat.categoryType);
      }
    }

    // 5. If an ID was selected, try to fetch its children
    if (selectedId) {
      try {
        const res = await apiFetch(`/api/v1/categories/${selectedId}/children`);
        const children = res.ok ? await res.json() : [];
        if (children.length > 0) {
          truncatedPath.push({ level: levelIndex + 1, categories: children, selectedId: "" });
        }
      } catch (e) {
        console.error("Failed to fetch sub-categories", e);
      }
    }
    
    setCategoryPath(truncatedPath);
  };

  useEffect(() => {
    if (isMedicineCategory) return;

    setForm((prev) => {
      const hasMedicineFields = !!(prev.activeSalt || prev.saltStrength || prev.dosageForm || prev.packSize);
      if (!hasMedicineFields) return prev;
      return {
        ...prev,
        activeSalt: "",
        saltStrength: "",
        dosageForm: "",
        packSize: "",
      };
    });

    setVariants((prev) => {
      let changed = false;
      const next = prev.map((row) => {
        if (!row.saltStrength && !row.packSize) return row;
        changed = true;
        return { ...row, saltStrength: "", packSize: "" };
      });
      return changed ? next : prev;
    });
  }, [isMedicineCategory]);

  const openAssignmentModal = async (variantIndex: number | null) => {
    if (!canManageBranchAssignments) {
      return;
    }

    const isBaseProduct = variantIndex == null;
    const variant = !isBaseProduct ? variants[variantIndex] : null;
    if (!isBaseProduct && !variant) return;

    let existing: VariantBranchAssignment[] = isBaseProduct ? productBranchAssignments : (variant?.branchAssignments || []);

    // Always try to hydrate latest saved assignments from backend in edit mode.
    try {
      const targetItemId = isBaseProduct
        ? (id && id !== "new" ? id : null)
        : (variant?.productId || null);

      if (targetItemId) {
        const res = await apiFetch(`/api/v1/products/${targetItemId}/branch-pricing`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows)) {
            existing = rows.map((r: any) => {
              const branch = availableBranches.find((b) => b.branchId === r.branchId);
              return {
                branchId: r.branchId,
                branchName: branch?.branchName || "Unknown Branch",
                city: branch?.city,
                address: branch?.address,
                stocks: r.stocks != null ? String(r.stocks) : "",
                price: r.price != null ? String(r.price) : "",
              } as VariantBranchAssignment;
            });

            if (isBaseProduct) {
              setProductBranchAssignments(existing);
            } else if (variantIndex != null) {
              setVariants((prev) => prev.map((row, i) => (
                i === variantIndex ? { ...row, branchAssignments: existing } : row
              )));
            }
          }
        }
      }
    } catch {
      // non-fatal: fallback to local state
    }

    const draft: AssignmentDraftMap = {};

    for (const branch of availableBranches) {
      const found = existing.find((a) => a.branchId === branch.branchId);
      draft[branch.branchId] = {
        selected: !!found,
        stocks: found?.stocks || "",
        price: found?.price || (isBaseProduct ? (form.price || "") : (variant?.price || form.price || "")),
      };
    }

    setAssignmentDraft(draft);
    setAssignmentSearch("");
    setAssignmentModalVariantIndex(isBaseProduct ? -1 : variantIndex);
  };

  const closeAssignmentModal = () => {
    setAssignmentModalVariantIndex(null);
    setAssignmentSearch("");
    setAssignmentDraft({});
  };

  const saveAssignmentModal = async () => {
    if (assignmentModalVariantIndex == null) return;
    const isBaseProduct = assignmentModalVariantIndex === -1;
    const variant = !isBaseProduct ? variants[assignmentModalVariantIndex] : null;
    const selectedAssignments: VariantBranchAssignment[] = availableBranches
      .filter((branch) => assignmentDraft[branch.branchId]?.selected)
      .map((branch) => ({
        branchId: branch.branchId,
        branchName: branch.branchName,
        city: branch.city,
        address: branch.address,
        stocks: assignmentDraft[branch.branchId]?.stocks || "",
        price: assignmentDraft[branch.branchId]?.price || "",
      }));

    const persistBranchPricing = async (itemId?: string) => {
      if (!itemId || itemId === "new") return;
      try {
        const body = selectedAssignments.map((a) => ({
          branchId: a.branchId,
          stocks: Number(a.stocks) || 0,
          price: Number(a.price) || 0,
        }));

        const res = await apiFetch(`/api/v1/products/${itemId}/branch-pricing`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          toast.error(err.message || "Failed to save branch assignments.");
        }
      } catch (error) {
        toast.error("Unable to save branch assignments. Please try again.");
      }
    };

    if (isBaseProduct) {
      setProductBranchAssignments(selectedAssignments);
      await persistBranchPricing(id && id !== "new" ? id : undefined);
      closeAssignmentModal();
      return;
    }

    setVariants((prev) => prev.map((row, i) => (
      i === assignmentModalVariantIndex
        ? { ...row, branchAssignments: selectedAssignments }
        : row
    )));
    await persistBranchPricing(variant?.productId);
    closeAssignmentModal();
  };

  const distributeAssignmentsEvenly = () => {
    if (assignmentModalVariantIndex == null) return;
    const isBaseProduct = assignmentModalVariantIndex === -1;
    const variant = !isBaseProduct ? variants[assignmentModalVariantIndex] : null;
    if (!isBaseProduct && !variant) return;

    const total = Math.max(0, Number(isBaseProduct ? form.stockQuantity : variant?.stockQuantity) || 0);
    const selectedIds = availableBranches
      .filter((branch) => assignmentDraft[branch.branchId]?.selected)
      .map((branch) => branch.branchId);

    if (selectedIds.length === 0) return;

    const base = Math.floor(total / selectedIds.length);
    const rem = total % selectedIds.length;

    setAssignmentDraft((prev) => {
      const next: AssignmentDraftMap = { ...prev };
      selectedIds.forEach((id, index) => {
        const cur = next[id] || { selected: true, stocks: "", price: (isBaseProduct ? form.price : variant?.price) || form.price || "" };
        next[id] = {
          ...cur,
          selected: true,
          stocks: String(base + (index < rem ? 1 : 0)),
          price: cur.price || ((isBaseProduct ? form.price : variant?.price) || form.price || ""),
        };
      });
      return next;
    });
  };

  const handleSave = async () => {
    if (uploading) {
      toast.error("Please wait until image upload finishes before saving.");
      return;
    }

    setSaving(true);
    try {
      const payload = isMedicine
        ? { 
            ...form, 
            price: Number(form.price) || 0, 
            stockQuantity: Number(form.stockQuantity) || 0 
          }
        : { 
            ...form,
            productSku: form.productSku || form.sku || form.barcode || "",
          activeSalt: isMedicineCategory ? (form.activeSalt || "") : "",
          saltStrength: isMedicineCategory ? (form.saltStrength || "") : "",
          dosageForm: isMedicineCategory ? (form.dosageForm || "") : "",
          packSize: isMedicineCategory ? (form.packSize || "") : "",
            price: Number(form.price) || 0,
            stockQuantity: Number(form.stockQuantity) || 0,
            minStockLevel: Number(form.minStockLevel) || 0,
            fileId: form.fileId || null,
            ...(canManageBranchAssignments
              ? {
                  branchPricing: productBranchAssignments.length > 0
                    ? productBranchAssignments.map((a) => ({
                        branchId: a.branchId,
                        stocks: Number(a.stocks) || 0,
                        price: Number(a.price) || 0,
                      }))
                    : [],
                }
              : {}),
            variants: variantsEnabled
              ? variants
                  .filter(v => v.productName.trim().length > 0)
                  .map(v => ({
                    productId: v.productId || null,
                    productName: v.productName,
                    productSku: v.productSku,
                    saltStrength: isMedicineCategory ? (v.saltStrength || form.saltStrength || null) : null,
                    productType: form.productType || "WELLNESS",
                    categoryId: form.categoryId || null,
                    brandName: form.brandName || null,
                    manufacturer: form.manufacturer || null,
                    activeSalt: isMedicineCategory ? (form.activeSalt || null) : null,
                    dosageForm: isMedicineCategory ? (form.dosageForm || null) : null,
                    packSize: isMedicineCategory ? (v.packSize || form.packSize || null) : null,
                    description: form.description || null,
                    imageUrl: v.imageUrl || null,
                    fileId: null,
                    isPrescriptionRequired: !!form.isPrescriptionRequired,
                    status: form.status || "ACTIVE",
                    price: Number(v.price) || 0,
                    stockQuantity: Number(v.stockQuantity) || 0,
                    ...(canManageBranchAssignments
                      ? {
                          branchPricing: (v.branchAssignments && v.branchAssignments.length > 0)
                            ? v.branchAssignments.map((a) => ({
                                branchId: a.branchId,
                                stocks: Number(a.stocks) || 0,
                                price: Number(a.price) || 0,
                              }))
                            : [],
                        }
                      : {}),
                  }))
              : []
          };

      const res = await apiFetch(isEditMode ? `${apiBase}/${id}` : apiBase, {
        method: isEditMode ? "PUT" : "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.message || "Save failed.");
        return;
      }

      toast.success(
        isEditMode ? "Product has been updated successfully" : "Product has been added successfully"
      );

      navigate("/branch-dashboard/inventory");
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Retire this item from the registry?")) return;

    const secondPrompt = isBranchRole(user?.role)
      ? "Confirm again: this will remove this product only from your branch stock."
      : "Confirm again: this will remove this product from chain product details and branch stock records.";
    if (!window.confirm(secondPrompt)) return;

    await apiFetch(`${apiBase}/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    navigate("/branch-dashboard/inventory");
  };

  const [uploading, setUploading] = useState(false);

  const getUploadErrorMessage = async (res: Response, fallback: string) => {
    try {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const err = await res.json();
        return err?.message || err?.error || err?.originalName || fallback;
      }
      const text = await res.text();
      return text || fallback;
    } catch {
      return fallback;
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed.");
      e.target.value = "";
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("isPublic", "true"); // Inventory images are public

    try {
      const res = await apiFetch("/api/files/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (data?.url) {
          set("imageUrl", data.url);
          set("fileId", data.fileId || null);
          toast.success("Image uploaded successfully.");
        } else {
          toast.error("Image upload failed: invalid server response.");
        }
      } else {
        const message = await getUploadErrorMessage(res, "Image upload failed. Please try again.");
        toast.error(message);
      }
    } catch {
      toast.error("Image upload failed due to network error. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  useEffect(() => {
    if (!variantsEnabled) return;

    setVariants((prev) => {
      if (prev.length === 0) return prev;

      const first = prev[0];
      const nameFromForm = String(form.productName || "").trim();
      const strengthFromForm = String(form.saltStrength || "").trim();
      const packSizeFromForm = String(form.packSize || "").trim();
      const skuPrefix = String(form.productSku || "").trim();

      let changed = false;
      let nextFirst = { ...first };

      if (!String(first.productName || "").trim() && nameFromForm) {
        nextFirst.productName = nameFromForm;
        changed = true;
      }

      if (!String(first.saltStrength || "").trim() && strengthFromForm) {
        nextFirst.saltStrength = strengthFromForm;
        changed = true;
      }

      if (!String(first.packSize || "").trim() && packSizeFromForm) {
        nextFirst.packSize = packSizeFromForm;
        changed = true;
      }

      if (!String(first.skuSuffix || "").trim()) {
        nextFirst.skuSuffix = "-001";
        changed = true;
      }

      const effectiveSuffix = String(nextFirst.skuSuffix || "").trim();
      const expectedSku = `${skuPrefix}${effectiveSuffix}`;
      if (skuPrefix && (!String(first.productSku || "").trim() || !String(first.productSku || "").startsWith(skuPrefix))) {
        nextFirst.productSku = expectedSku;
        changed = true;
      }

      if (!changed) return prev;
      return [nextFirst, ...prev.slice(1)];
    });
  }, [variantsEnabled, form.productName, form.saltStrength, form.packSize, form.productSku]);

  if (loading) return (
    <div className="flex items-center justify-center h-64 gap-3 text-muted-foreground">
      <Activity size={20} className="animate-pulse text-primary" />
      <span className="text-xs font-bold uppercase tracking-widest">Loading registry...</span>
    </div>
  );

  const productVariantCount = variantsEnabled ? variants.length : 1;
  const inventoryTotal = variantsEnabled
    ? variants.reduce((sum, variant) => sum + (Number(variant.stockQuantity) || 0), 0)
    : Number(form.stockQuantity) || 0;
  const basePrice = Number(form.price) || 0;
  const variantPrices = variantsEnabled
    ? variants
      .map((v) => Number(v.price) || 0)
      .filter((price) => price > 0)
    : [];
  const minPrice = variantsEnabled && variantPrices.length > 0
    ? Math.min(...variantPrices)
    : 0;
  const maxPrice = variantsEnabled && variants.length > 0
    ? Math.max(...variants.map(v => Number(v.price) || 0))
    : basePrice;

  const currentImage = form.imageUrl || (isMedicine ? "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop" : "");

  const buildFirstVariantSeed = (): VariantRow => ({
    productName: String(form.productName || "").trim(),
    productSku: String(form.productSku || "").trim() + "-001",
    skuSuffix: "-001",
    saltStrength: String(form.saltStrength || "").trim(),
    packSize: String(form.packSize || "").trim(),
    price: "",
    stockQuantity: "",
  });

  const buildEmptyVariant = (): VariantRow => ({
    productName: "",
    productSku: "",
    skuSuffix: "",
    saltStrength: "",
    packSize: "",
    price: "",
    stockQuantity: "",
  });

  const addVariantRow = () => {
    setVariants(prev => {
      const isFirstVariant = prev.length === 0;

      if (isFirstVariant) {
        return [buildFirstVariantSeed(), buildEmptyVariant()];
      }

      return [...prev, buildEmptyVariant()];
    });
  };

  const duplicateVariantRow = (index: number) => {
    setVariants(prev => {
      const source = prev[index];
      if (!source) return prev;
      return [...prev, { ...source, productId: undefined }];
    });
  };

  const removeVariantRow = (index: number) => {
    setVariants(prev => prev.filter((_, i) => i !== index));
  };

  const assignmentIsBaseProduct = assignmentModalVariantIndex === -1;
  const assignmentVariant = (assignmentModalVariantIndex != null && assignmentModalVariantIndex >= 0) ? variants[assignmentModalVariantIndex] : null;
  const selectedDraftBranchIds = availableBranches
    .filter((branch) => assignmentDraft[branch.branchId]?.selected)
    .map((branch) => branch.branchId);
  const assignmentTotalAssigned = selectedDraftBranchIds.reduce(
    (sum, branchId) => sum + (Number(assignmentDraft[branchId]?.stocks) || 0),
    0
  );
  const assignmentVariantTotal = assignmentIsBaseProduct
    ? (Number(form.stockQuantity) || 0)
    : (Number(assignmentVariant?.stockQuantity) || 0);
  const assignmentRemaining = isBranchAdmin ? 0 : (assignmentVariantTotal - assignmentTotalAssigned);
  const assignmentOverAllocated = !isBranchAdmin && assignmentRemaining < 0;
  const filteredAssignmentBranches = availableBranches.filter((branch) => {
    const q = assignmentSearch.trim().toLowerCase();
    if (!q) return true;
    const hay = `${branch.branchName} ${branch.city || ""} ${branch.address || ""}`.toLowerCase();
    return hay.includes(q);
  });
  const showPackSizeBasedOnDosageForm = ["TABLET", "TABLETS", "CAPSULE", "CAPSULES", "INJECTION"].includes(
    String(form.dosageForm || "").trim().toUpperCase()
  );

  if (!isMedicine) {
    return (
      <div className="w-full pt-6 space-y-4 md:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">{isEditMode ? (form.productName || "Edit Product") : "Add New Product"}</h1>
            <p className="text-sm text-muted-foreground mt-1">Enter product details to add to inventory</p>
          </div>
          {isEditMode && (
            <Button variant="outline" onClick={handleDelete} size="sm"
              className="h-10 px-4 text-destructive border-border hover:bg-destructive hover:text-white rounded-lg text-xs font-semibold">
              <Trash2 size={13} className="mr-1.5" /> Retire Product
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-5 items-start">
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border/70 space-y-1">
                <h3 className="text-base font-semibold text-foreground">Basic Information</h3>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Category">
                    <div className="space-y-2">
                      {categoryPath.map((level, levelIndex) => (
                        <div key={`cat-level-${level.level}`} className="relative">
                          <select
                            value={level.selectedId || ""}
                            onChange={(e) => handleCategoryChange(levelIndex, e.target.value)}
                            className={cn(inputCls, "appearance-none pr-8 cursor-pointer")}
                          >
                            <option value="">
                              {levelIndex === 0 ? "Select category" : "Select sub-category"}
                            </option>
                            {level.categories.map((cat) => (
                              <option key={cat.categoryId} value={cat.categoryId}>{cat.categoryName}</option>
                            ))}
                          </select>
                          <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  </Field>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-1">
                    <Field label="Product Name">
                      <div className="relative">
                        <input
                          name="productName"
                          value={form.productName || ""}
                          onChange={(e) => {
                            handleChange(e);
                            const value = e.target.value || "";
                            if (!shouldSuggestProducts(value)) {
                              setShowSuggestions(false);
                            }
                          }}
                          onFocus={() => {
                            const term = String(form.productName || "");
                            if (shouldSuggestProducts(term) && productSuggestions.length > 0) {
                              setShowSuggestions(true);
                            }
                          }}
                          onBlur={() => { setTimeout(() => setShowSuggestions(false), 150); }}
                          className={inputCls}
                          placeholder="e.g. Amoxil"
                        />
                        {showSuggestions && (suggestionsLoading || productSuggestions.length > 0) && (
                          <div className="absolute z-30 mt-1 w-full rounded-lg border border-border bg-white shadow-lg overflow-hidden">
                            {suggestionsLoading && (
                              <div className="px-3 py-2 text-xs text-muted-foreground">Searching existing products...</div>
                            )}
                            {!suggestionsLoading && productSuggestions.map((p) => (
                              <button
                                key={p.productId}
                                type="button"
                                onClick={() => {
                                  set("productName", p.productName || "");
                                  set("productSku", p.productSku || "");
                                  set("brandName", p.brandName || "");
                                  set("manufacturer", p.manufacturer || "");
                                  set("activeSalt", p.activeSalt || "");
                                  set("saltStrength", p.saltStrength || "");
                                  set("dosageForm", p.dosageForm || "");
                                  set("packSize", p.packSize || "");
                                  setShowSuggestions(false);
                                }}
                                className="w-full text-left px-3 py-2.5 hover:bg-muted/40 transition-colors border-b border-border last:border-b-0"
                              >
                                <p className="text-sm font-semibold text-foreground">{p.productName}</p>
                                <p className="text-[11px] text-muted-foreground">{p.productSku || "No SKU"}</p>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </Field>
                  </div>
                  <Field label="SKU/Code">
                    <div className="relative">
                      <Hash size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        name="productSku"
                        value={form.productSku || ""}
                        onChange={handleChange}
                        className={cn(inputCls, "pl-8")}
                        placeholder="e.g. AMX-500-001"
                      />
                    </div>
                  </Field>
                </div>

                {isMedicineCategory && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="Active Salt">
                      <input
                        name="activeSalt"
                        value={form.activeSalt || ""}
                        onChange={handleChange}
                        className={inputCls}
                        placeholder="e.g. Paracetamol"
                      />
                    </Field>
                    <Field label="Salt Strength">
                      <input
                        name="saltStrength"
                        value={form.saltStrength || ""}
                        onChange={handleChange}
                        className={inputCls}
                        placeholder="e.g. 500mg"
                      />
                    </Field>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {isMedicineCategory && (
                    <Field label="Dosage Form">
                      <div className="relative">
                        <select
                          name="dosageForm"
                          value={form.dosageForm || ""}
                          onChange={(e) => set("dosageForm", e.target.value)}
                          className={cn(inputCls, "appearance-none pr-8 cursor-pointer")}
                        >
                          <option value="">Select dosage type</option>
                          {PRODUCT_DOSAGE_TYPES.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                        <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
                      </div>
                    </Field>
                  )}
                  <Field label="Prescription Required">
                    <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 h-10 bg-background">
                      <div>
                        <p className="text-xs font-medium text-foreground">Prescription required</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const cur = form.prescriptionRequired || form.isPrescriptionRequired;
                          set("prescriptionRequired", !cur);
                          set("isPrescriptionRequired", !cur);
                        }}
                        className={cn(
                          "relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none",
                          (form.prescriptionRequired || form.isPrescriptionRequired) ? "bg-primary" : "bg-muted"
                        )}
                      >
                        <div className={cn(
                          "absolute top-1 left-1 w-3 h-3 bg-white rounded-full shadow transition-transform duration-200",
                          (form.prescriptionRequired || form.isPrescriptionRequired) ? "translate-x-5" : "translate-x-0"
                        )} />
                      </button>
                    </div>
                  </Field>
                </div>

                {isMedicineCategory && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {showPackSizeBasedOnDosageForm && (
                      <Field label="Pack Size">
                        <input
                          name="packSize"
                          value={form.packSize || ""}
                          onChange={handleChange}
                          className={inputCls}
                          placeholder="e.g. 10 tablets"
                        />
                      </Field>
                    )}
                  </div>
                )}

                <Field label="Description" col={2}>
                  <textarea
                    name="description"
                    value={form.description || ""}
                    onChange={handleChange}
                    rows={4}
                    className={textareaCls}
                    placeholder="Enter product description..."
                  />
                </Field>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Product Variations</p>
                  <p className="text-xs text-muted-foreground">Enable if this product has multiple variants (strength, dosage, etc.)</p>
                </div>
                <Switch
                  checked={variantsEnabled}
                  onCheckedChange={(checked) => {
                    setVariantsEnabled(checked);
                    if (checked && variants.length === 0) {
                      setVariants([buildFirstVariantSeed(), buildEmptyVariant()]);
                    }
                  }}
                  aria-label="Enable product variants"
                />
              </div>
            </div>

            {variantsEnabled && (
              <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-border/70 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Product Variants</h3>
                    <p className="text-xs text-muted-foreground">Manage different variations of this product (strength, dosage, packaging)</p>
                  </div>
                  <Button
                    type="button"
                    onClick={addVariantRow}
                    className="h-10 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
                  >
                    <Plus size={14} className="mr-1.5" /> Add Variant
                  </Button>
                </div>

                <div className="divide-y divide-border border-t border-border">
                  {variants.length === 0 && (
                    <div className="px-5 py-10 text-center text-xs text-muted-foreground">
                      No variants added yet. Click <strong>Add Variant</strong> to create one.
                    </div>
                  )}
                  {variants.map((v, idx) => {
                    const skuPrefix = String(form.productSku || "").trim();
                    const assignedBranches = v.branchAssignments || [];
                    const assignedCount = assignedBranches.length;
                    const assignedUnits = assignedBranches.reduce((sum, a) => sum + (Number(a.stocks) || 0), 0);
                    return (
                      <div key={`variant-card-${idx}`} className="px-5 py-4 space-y-3">
                        {/* Card header */}
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                            Variant #{idx + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => duplicateVariantRow(idx)}
                              className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-border text-primary/80 hover:bg-muted/40 transition-colors"
                              aria-label="Duplicate variant"
                            >
                              <Copy size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeVariantRow(idx)}
                              className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-border text-red-500 hover:bg-red-50 transition-colors"
                              aria-label="Delete variant"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        {/* Variant details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_150px_120px_120px_150px_150px] gap-3 items-end">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Variant Name</label>
                            <input
                              value={v.productName}
                              onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, productName: e.target.value } : x))}
                              className={cn(inputCls, "h-10 rounded-xl")}
                              placeholder="e.g. Amoxil 250mg"
                            />
                          </div>
                          {isMedicineCategory && (
                            <div>
                              <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Salt Strength</label>
                              <input
                                value={v.saltStrength}
                                onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, saltStrength: e.target.value } : x))}
                                className={cn(inputCls, "h-10 rounded-xl")}
                                placeholder="e.g. 250mg"
                              />
                            </div>
                          )}
                          {isMedicineCategory && (
                            <div>
                              <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Pack Size</label>
                              <input
                                value={v.packSize || ""}
                                onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, packSize: e.target.value } : x))}
                                className={cn(inputCls, "h-10 rounded-xl")}
                                placeholder="e.g. 10 tablets"
                              />
                            </div>
                          )}
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Product SKU</label>
                            <div className="flex h-10 rounded-xl border border-border overflow-hidden focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/5">
                              {skuPrefix && (
                                <span className="inline-flex items-center px-3 bg-muted/30 border-r border-border text-xs font-semibold text-muted-foreground whitespace-nowrap shrink-0">
                                  {skuPrefix}
                                </span>
                              )}
                              <input
                                value={v.skuSuffix || ""}
                                onChange={(e) => {
                                  const suffix = e.target.value;
                                  setVariants(prev => prev.map((x, i) => i === idx
                                    ? { ...x, skuSuffix: suffix, productSku: skuPrefix + suffix }
                                    : x
                                  ));
                                }}
                                className="flex-1 min-w-0 px-2 text-xs font-medium bg-muted/10 outline-none"
                                placeholder="-001"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Price</label>
                            <input
                              type="number"
                              value={v.price}
                              onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, price: e.target.value } : x))}
                              className={cn(inputCls, "h-10 rounded-xl px-2.5 text-xs")}
                              placeholder="$ 10.00"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">
                              {isBranchAdmin ? "Available Stock" : "Stock Quantity"}
                            </label>
                            <input
                              type="number"
                              value={v.stockQuantity}
                              onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, stockQuantity: e.target.value } : x))}
                              disabled={isBranchManager}
                              className={cn(inputCls, "h-10 rounded-xl px-2.5 text-xs", isBranchManager && "opacity-60 cursor-not-allowed")}
                              placeholder="200"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Upload Photo</label>
                            <label className="cursor-pointer block w-full">
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;

                                  if (!file.type.startsWith("image/")) {
                                    toast.error("Only image files are allowed.");
                                    e.target.value = "";
                                    return;
                                  }

                                  const fd = new FormData();
                                  fd.append("file", file);
                                  fd.append("isPublic", "true");
                                  try {
                                    const res = await apiFetch("/api/files/upload", { method: "POST", body: fd, headers: { Authorization: `Bearer ${token}` } });
                                    if (res.ok) {
                                      const data = await res.json();
                                      if (data?.url) {
                                        setVariants(prev => prev.map((x, i) => i === idx ? { ...x, imageUrl: data.url } : x));
                                      } else {
                                        toast.error("Variant image upload failed: invalid server response.");
                                      }
                                    } else {
                                      const message = await getUploadErrorMessage(res, "Variant image upload failed. Please try again.");
                                      toast.error(message);
                                    }
                                  } catch {
                                    toast.error("Variant image upload failed due to network error.");
                                  } finally {
                                    e.target.value = "";
                                  }
                                }}
                              />
                              <div className={cn(
                                "h-10 w-full rounded-xl border border-border bg-background px-3 inline-flex items-center gap-1.5 hover:bg-muted/30",
                                v.imageUrl ? "justify-between" : "justify-start"
                              )}>
                                <div className="flex items-center gap-2 min-w-0">
                                  {v.imageUrl ? (
                                    <div className="w-7 h-7 rounded-md overflow-hidden border border-border shrink-0">
                                      <img src={v.imageUrl} alt="variant" className="w-full h-full object-cover" />
                                    </div>
                                  ) : (
                                    <Upload size={12} className="text-primary shrink-0" />
                                  )}
                                  <span className="text-[11px] text-muted-foreground whitespace-nowrap truncate">
                                    {v.imageUrl ? "Change image" : "Upload image"}
                                  </span>
                                </div>
                                {v.imageUrl && <Upload size={12} className="text-primary shrink-0" />}
                              </div>
                            </label>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Assign Branches</label>
                            <button
                              type="button"
                              onClick={() => { void openAssignmentModal(idx); }}
                              disabled={!canManageBranchAssignments}
                              title={canManageBranchAssignments ? undefined : "Branch assignment is managed by chain admin"}
                              className={cn(
                                "h-10 w-full px-3 rounded-xl border text-left inline-flex items-center gap-1.5",
                                assignedCount > 0 ? "border-primary/60 bg-primary/5" : "border-border bg-background",
                                canManageBranchAssignments ? "hover:bg-muted/30" : "opacity-60 cursor-not-allowed"
                              )}
                            >
                              <MapPin size={12} className="text-primary shrink-0" />
                              <span className="text-[11px] text-foreground leading-tight min-w-0">
                                {assignedCount > 0 ? (
                                  <>
                                    <span className="font-medium">{assignedCount} branches</span>
                                    <span className="block text-muted-foreground truncate">{assignedUnits} units assigned</span>
                                  </>
                                ) : (
                                  <span className="text-muted-foreground">Assign branches</span>
                                )}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="px-5 py-3 flex items-center justify-between text-[11px] text-muted-foreground border-t border-border">
                  <span className="text-sm text-foreground">Total variants: <span className="font-semibold">{variants.length}</span></span>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400" />Low stock (&lt; 50)</span>
                    <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" />Out of stock</span>
                  </div>
                </div>
              </div>
            )}

            {!variantsEnabled && (
              <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-border/70">
                  <h3 className="text-sm font-semibold text-foreground">Pricing & Inventory</h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="Price">
                      <input type="number" name="price" value={form.price} onChange={handleChange}
                        className={inputCls} placeholder="$ 10.00" min="0" />
                    </Field>
                    <Field label={isBranchAdmin ? "Available Stock" : "Stock Quantity"}>
                      <input type="number" name="stockQuantity" value={form.stockQuantity} onChange={handleChange}
                        disabled={isBranchManager}
                        className={cn(inputCls, isBranchManager && "opacity-60 cursor-not-allowed")}
                        placeholder="200" min="0" />
                    </Field>
                    <Field label="Min Stock Level">
                      <input type="number" name="minStockLevel" value={form.minStockLevel || ""} onChange={handleChange}
                        className={inputCls} placeholder="10" min="0" />
                    </Field>
                    <Field label="Assign Branches">
                      <button
                        type="button"
                        onClick={() => { void openAssignmentModal(null); }}
                        disabled={!canManageBranchAssignments}
                        title={canManageBranchAssignments ? undefined : "Branch assignment is managed by chain admin"}
                        className={cn(
                          inputCls,
                          "flex items-center justify-between text-muted-foreground",
                          canManageBranchAssignments ? "cursor-pointer" : "cursor-not-allowed opacity-60"
                        )}
                      >
                        <span>
                          {canManageBranchAssignments
                            ? `${productBranchAssignments.length} branches assigned`
                            : `${productBranchAssignments.length} branches assigned (view only)`}
                        </span>
                        <Building2 size={12} className="text-primary" />
                      </button>
                    </Field>
                  </div>

                  <Field label="Product Image">
                    <div className="relative group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className={cn(
                          "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
                          currentImage ? "z-0" : "z-10"
                        )}
                      />
                      {currentImage ? (
                        <div className="relative w-full md:w-[270px] h-28 overflow-hidden rounded-xl border border-border bg-background flex items-center justify-center">
                          <img src={currentImage} alt="Selected product" className="max-h-full max-w-full object-contain" />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              set("imageUrl", "");
                              set("fileId", null);
                            }}
                            className="absolute top-2 right-2 z-20 h-6 w-6 rounded-full bg-black/60 text-white inline-flex items-center justify-center hover:bg-black/75"
                            aria-label="Remove product image"
                            title="Remove image"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ) : (
                        <div className="w-full md:w-[270px] h-28 bg-background border border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-2 text-center px-4 hover:border-primary/40 hover:bg-primary/5 transition-all">
                          <Upload size={22} className="text-muted-foreground" />
                          <span className="text-sm text-foreground font-medium">Click to upload or drag and drop multiple images</span>
                          <span className="text-[10px] text-muted-foreground">PNG, JPG up to 5MB</span>
                        </div>
                      )}
                    </div>
                  </Field>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-primary text-primary-foreground">
                <h3 className="text-base font-semibold">Product Summary</h3>
                <p className="text-[11px] text-primary-foreground/75">Overview of product details</p>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Boxes size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Product Type</p>
                    <p className="font-semibold">{variantsEnabled ? "Variant" : "Simple"}</p>
                    <p className="text-[11px] text-muted-foreground">{variantsEnabled ? "Multiple variants" : "Single product"}</p>
                  </div>
                </div>

                <div className="border-t border-border pt-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Package size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Total Inventory</p>
                    <p className="text-2xl font-semibold leading-none">{inventoryTotal}</p>
                    <p className="text-[11px] text-muted-foreground">In stock</p>
                  </div>
                </div>

                <div className="border-t border-border pt-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Hash size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Price Range</p>
                    <p className="font-semibold">{variantsEnabled ? `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}` : `$${basePrice.toFixed(2)}`}</p>
                    <p className="text-[11px] text-muted-foreground">{variantsEnabled ? "Min - Max" : "Basic price"}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-700">
                  <p className="text-[10px] font-semibold uppercase tracking-widest mb-1">Quick Tips</p>
                  <ul className="text-[11px] space-y-1 list-disc pl-4">
                    <li>Fill all required fields</li>
                    <li>Add unique SKU for each variant</li>
                    <li>Set competitive pricing</li>
                    <li>Monitor stock levels</li>
                  </ul>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Stock Health</p>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${Math.max(10, Math.min(100, inventoryTotal > 0 ? (inventoryTotal / (inventoryTotal + 20)) * 100 : 10))}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                    <span>Low</span><span>Optimal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-foreground text-sm">Activate Product</p>
                  <p className="text-xs text-muted-foreground mt-1">Enable this product to make it visible and available for purchase.</p>
                </div>
                <Switch
                  checked={form.status === "ACTIVE"}
                  onCheckedChange={(checked) => set("status", checked ? "ACTIVE" : "INACTIVE")}
                  aria-label="Activate product"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button onClick={handleSave} disabled={saving || uploading} className="h-11 flex-1 rounded-xl text-sm font-semibold bg-primary text-white">
                {saving ? "Saving..." : "Publish Product"}
              </Button>
            </div>
          </div>
        </div>

        {assignmentModalVariantIndex != null && (
          <div className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
            <div className="w-full max-w-5xl max-h-[86vh] overflow-hidden bg-card border border-border rounded-2xl shadow-2xl">
              <div className="px-5 py-4 bg-primary text-primary-foreground flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold leading-tight">Assign to Pharmacy Branches</h3>
                  <p className="text-xs text-primary-foreground/85 mt-1">
                    {assignmentIsBaseProduct
                      ? `${form.productName || "Product"} - ${assignmentVariantTotal} units available`
                      : `${assignmentVariant?.productName || "Variant"} (${assignmentVariant?.saltStrength || "-"}) - ${assignmentVariantTotal} units available`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeAssignmentModal}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-white/15 transition-colors"
                  aria-label="Close assignment modal"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="rounded-lg border border-border bg-muted/20 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Branches Selected</p>
                    <p className="text-2xl font-semibold leading-none mt-1">{selectedDraftBranchIds.length}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/20 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Total Assigned</p>
                    <p className="text-2xl font-semibold leading-none mt-1">{assignmentTotalAssigned}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/20 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Remaining</p>
                    <p className={cn(
                      "text-2xl font-semibold leading-none mt-1",
                      assignmentOverAllocated ? "text-destructive" : "text-foreground"
                    )}>{assignmentRemaining}</p>
                  </div>
                </div>

                <input
                  value={assignmentSearch}
                  onChange={(e) => setAssignmentSearch(e.target.value)}
                  placeholder="Search branches by name or city..."
                  className={cn(inputCls, "h-10")}
                />

                <button
                  type="button"
                  onClick={distributeAssignmentsEvenly}
                  className="text-xs text-primary hover:underline"
                >
                  Distribute equally to selected branches
                </button>

                <div className="border border-border rounded-xl overflow-hidden">
                  <div className="max-h-[38vh] overflow-y-auto divide-y divide-border">
                    {filteredAssignmentBranches.length === 0 && (
                      <div className="px-4 py-10 text-center text-sm text-muted-foreground">No branches found.</div>
                    )}

                    {filteredAssignmentBranches.map((branch) => {
                      const draft = assignmentDraft[branch.branchId] || {
                        selected: false,
                        stocks: "",
                        price: (assignmentIsBaseProduct ? form.price : assignmentVariant?.price) || form.price || "",
                      };
                      return (
                        <div
                          key={branch.branchId}
                          className={cn(
                            "px-4 py-3 transition-colors",
                            draft.selected ? "bg-primary/5" : "bg-card"
                          )}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <label className="flex items-start gap-2 cursor-pointer">
                              <button
                                type="button"
                                onClick={() => {
                                  setAssignmentDraft((prev) => {
                                    const cur = prev[branch.branchId] || {
                                      selected: false,
                                      stocks: "",
                                      price: (assignmentIsBaseProduct ? form.price : assignmentVariant?.price) || form.price || "",
                                    };
                                    return {
                                      ...prev,
                                      [branch.branchId]: { ...cur, selected: !cur.selected },
                                    };
                                  });
                                }}
                                className={cn(
                                  "mt-0.5 h-4 w-4 rounded border inline-flex items-center justify-center",
                                  draft.selected ? "bg-primary border-primary text-white" : "border-border bg-background"
                                )}
                                aria-label={`Select ${branch.branchName}`}
                              >
                                {draft.selected && <Check size={12} />}
                              </button>
                              <div>
                                <p className="text-sm font-medium text-foreground">{branch.branchName}</p>
                                <p className="text-[11px] text-muted-foreground">{branch.city || "-"} {branch.address ? `• ${branch.address}` : ""}</p>
                              </div>
                            </label>

                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-muted-foreground">Assign Quantity:</span>
                                <input
                                  type="number"
                                  min="0"
                                  value={draft.stocks}
                                  disabled={!draft.selected}
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    setAssignmentDraft((prev) => ({
                                      ...prev,
                                      [branch.branchId]: {
                                        ...(prev[branch.branchId] || {
                                          selected: true,
                                          stocks: "",
                                          price: (assignmentIsBaseProduct ? form.price : assignmentVariant?.price) || form.price || "",
                                        }),
                                        selected: true,
                                        stocks: value,
                                      },
                                    }));
                                  }}
                                  className={cn(inputCls, "h-9 w-24 text-xs", !draft.selected && "opacity-60")}
                                />
                                <span className="text-xs text-muted-foreground">units</span>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className="text-xs text-muted-foreground">Assign Price:</span>
                                <input
                                  type="number"
                                  min="0"
                                  value={draft.price}
                                  disabled={!draft.selected}
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    setAssignmentDraft((prev) => ({
                                      ...prev,
                                      [branch.branchId]: {
                                        ...(prev[branch.branchId] || {
                                          selected: true,
                                          stocks: "",
                                          price: (assignmentIsBaseProduct ? form.price : assignmentVariant?.price) || form.price || "",
                                        }),
                                        selected: true,
                                        price: value,
                                      },
                                    }));
                                  }}
                                  className={cn(inputCls, "h-9 w-24 text-xs", !draft.selected && "opacity-60")}
                                />
                                <span className="text-xs text-muted-foreground">USD</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="px-4 py-3 border-t border-border flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{selectedDraftBranchIds.length} branches selected • {assignmentTotalAssigned} units assigned</p>
                    <div className="flex items-center gap-2">
                      <Button type="button" variant="outline" onClick={closeAssignmentModal}>Cancel</Button>
                      <Button
                        type="button"
                        onClick={saveAssignmentModal}
                        disabled={assignmentOverAllocated}
                        className={cn(
                          "h-fit rounded-lg px-4 py-2 text-sm font-semibold transition-all",
                          assignmentOverAllocated
                            ? "bg-muted/80 text-muted-foreground cursor-not-allowed"
                            : "bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                      >
                        Save Assignments
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pt-6 space-y-4 md:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">

      {/* ── Header ── */}
      <div className="flex items-center justify-between gap-4 sticky top-16 md:top-20 z-30 bg-background/90 backdrop-blur-md py-2 -mx-2 px-2 border-b border-border">
        <div className="flex items-center gap-3">
          <Link
            to="/branch-dashboard/inventory"
            className="w-9 h-9 flex items-center justify-center bg-card border border-border rounded-xl hover:bg-muted transition-all"
          >
            <ChevronLeft size={16} />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <Badge className={cn("text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md border-none",
                isMedicine ? "bg-blue-500/10 text-blue-600" : "bg-emerald-500/10 text-emerald-600")}>
                {isMedicine ? <Pill size={9} className="mr-1 inline" /> : <Package size={9} className="mr-1 inline" />}
                {requestedType}
              </Badge>
              {isEditMode && <span className="text-[10px] text-muted-foreground font-medium">Editing</span>}
            </div>
            <h1 className="text-base font-bold tracking-tight">
              {isEditMode ? (form.name || form.productName || "Edit Item") : `Register New ${isMedicine ? "Medicine" : "Product"}`}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isEditMode && (
            <Button variant="outline" onClick={handleDelete} size="sm"
              className="h-9 px-4 text-destructive border-border hover:bg-destructive hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-widest">
              <Trash2 size={13} className="mr-1.5" /> Retire
            </Button>
          )}
          <Button onClick={handleSave} disabled={saving || uploading} size="sm"
            className="h-9 px-5 bg-primary text-primary-foreground rounded-xl text-[10px] font-bold uppercase tracking-widest">
            <Save size={13} className="mr-1.5" />
            {saving ? "Saving..." : isEditMode ? "Update" : "Register"}
          </Button>
        </div>
      </div>

      {/* ── Body: 2 columns ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* LEFT: Image + Stock Logic */}
        <div className="space-y-4">
          <SectionCard title="Visual ID" icon={Activity}>
            <div className="aspect-square rounded-xl overflow-hidden bg-muted/30 border border-border mb-4 group relative">
              {currentImage ? (
                <img src={currentImage} alt="Preview" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground/30 gap-2">
                  {isMedicine ? <Pill size={48} /> : <Package size={48} />}
                  <span className="text-[10px] font-bold uppercase tracking-widest">No Image</span>
                </div>
              )}
              {uploading && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                  <Activity size={24} className="animate-pulse text-primary" />
                </div>
              )}
            </div>
            
            <div className="space-y-3">
              <Field label="Upload Image">
                <div className="relative group">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="w-full h-11 bg-muted/20 border-2 border-dashed border-border group-hover:border-primary/50 group-hover:bg-primary/5 rounded-xl flex items-center justify-center gap-2 transition-all">
                    <Save size={14} className="text-muted-foreground group-hover:text-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-primary">
                      {uploading ? "Uploading..." : "Choose File"}
                    </span>
                  </div>
                </div>
              </Field>
              
              <Field label="Image URL (Manual)">
                <input name="imageUrl" value={form.imageUrl || ""} onChange={handleChange}
                  className={inputCls} placeholder="https://..." />
              </Field>
            </div>
          </SectionCard>

          <SectionCard title="Inventory" icon={Boxes}>
            <div className="space-y-3">
              <Field label="Price (FCFA)">
                <input type="number" name="price" value={form.price} onChange={handleChange}
                  className={inputCls} placeholder="0" min="0" />
              </Field>
              <Field label="Stock Quantity">
                <input type="number" name="stockQuantity" value={form.stockQuantity} onChange={handleChange}
                  className={inputCls} placeholder="0" min="0" />
              </Field>
              {isMedicine && (
                <Field label="Batch Number">
                  <input name="batchNumber" value={form.batchNumber || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. BT-2024-001" />
                </Field>
              )}
              {isMedicine && (
                <Field label="Expiry Date">
                  <input type="date" name="expiryDate" value={form.expiryDate || ""} onChange={handleChange}
                    className={inputCls} />
                </Field>
              )}
              {!isMedicine && (
                <Field label="Discount Price (FCFA)">
                  <input type="number" name="discountPrice" value={form.discountPrice || ""} onChange={handleChange}
                    className={inputCls} placeholder="Optional" min="0" />
                </Field>
              )}

              {/* Rx Toggle */}
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/50">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={13} className={cn(
                    (form.prescriptionRequired || form.isPrescriptionRequired) ? "text-amber-500" : "text-muted-foreground"
                  )} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Rx Required</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const cur = form.prescriptionRequired || form.isPrescriptionRequired;
                    set("prescriptionRequired", !cur);
                    set("isPrescriptionRequired", !cur);
                  }}
                  className={cn(
                    "relative w-9 h-5 rounded-full transition-colors duration-200 focus:outline-none",
                    (form.prescriptionRequired || form.isPrescriptionRequired) ? "bg-amber-500" : "bg-muted"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 left-1 w-3 h-3 bg-white rounded-full shadow transition-transform duration-200",
                    (form.prescriptionRequired || form.isPrescriptionRequired) ? "translate-x-4" : "translate-x-0"
                  )} />
                </button>
              </div>

              {/* Active Status */}
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border/50">
                <span className="text-[10px] font-bold uppercase tracking-widest">Active</span>
                <button
                  type="button"
                  onClick={() => set("status", isMedicine ? !form.status : (form.status === "ACTIVE" ? "INACTIVE" : "ACTIVE"))}
                  className={cn(
                    "relative w-9 h-5 rounded-full transition-colors duration-200 focus:outline-none",
                    (form.status === true || form.status === "ACTIVE") ? "bg-primary" : "bg-muted"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 left-1 w-3 h-3 bg-white rounded-full shadow transition-transform duration-200",
                    (form.status === true || form.status === "ACTIVE") ? "translate-x-4" : "translate-x-0"
                  )} />
                </button>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* RIGHT: All detail sections */}
        <div className="lg:col-span-2 space-y-4">

          {/* Core Identity */}
          <SectionCard title="Identity" icon={isMedicine ? Pill : Package}
            iconClass={isMedicine ? "text-blue-600" : "text-emerald-600"}
            bgClass={isMedicine ? "bg-blue-500/10" : "bg-emerald-500/10"}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Field label={isMedicine ? "Medicine Name" : "Product Name"} col={2}>
                <div className="relative">
                  <input
                    name={isMedicine ? "name" : "productName"}
                    value={isMedicine ? (form.name || "") : (form.productName || "")}
                    onChange={handleChange}
                    onFocus={() => { if (!isMedicine && productSuggestions.length > 0) setShowSuggestions(true); }}
                    onBlur={() => { setTimeout(() => setShowSuggestions(false), 150); }}
                    className={cn(inputCls, "h-11 text-base font-bold")}
                    placeholder={isMedicine ? "e.g. Paracetamol 500 mg" : "e.g. Digital Thermometer"}
                  />

                  {!isMedicine && showSuggestions && (suggestionsLoading || productSuggestions.length > 0) && (
                    <div className="absolute z-30 mt-1 w-full rounded-lg border border-border bg-white shadow-lg overflow-hidden">
                      {suggestionsLoading && (
                        <div className="px-3 py-2 text-xs text-muted-foreground">Searching existing products...</div>
                      )}
                      {!suggestionsLoading && productSuggestions.map((p) => (
                        <button
                          key={p.productId}
                          type="button"
                          onClick={() => {
                            set("productName", p.productName || "");
                            set("productSku", p.productSku || "");
                            set("brandName", p.brandName || "");
                            set("manufacturer", p.manufacturer || "");
                            set("activeSalt", p.activeSalt || "");
                            set("saltStrength", p.saltStrength || "");
                            set("dosageForm", p.dosageForm || "");
                            set("packSize", p.packSize || "");
                            setShowSuggestions(false);
                          }}
                          className="w-full text-left px-3 py-2.5 hover:bg-muted/40 transition-colors border-b border-border last:border-b-0"
                        >
                          <p className="text-sm font-semibold text-foreground">{p.productName}</p>
                          <p className="text-[11px] text-muted-foreground">
                            {p.productSku || "No SKU"}
                            {p.isVariant && p.parentProductName ? ` • Variant of ${p.parentProductName}` : ""}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </Field>

              {isMedicine && (
                <Field label="Generic Name">
                  <input name="genericName" value={form.genericName || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. Acetaminophen" />
                </Field>
              )}

              <Field label={isMedicine ? "Brand Name" : "Brand / Model"}>
                <div className="relative">
                  <Building2 size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    name="brandName"
                    value={form.brandName || ""}
                    onChange={handleChange}
                    className={cn(inputCls, "pl-8")}
                    placeholder="e.g. Omron"
                  />
                </div>
              </Field>

              {!isMedicine && (
                <Field label="Manufacturer Company">
                  <div className="relative">
                    <Building2 size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input name="manufacturer" value={form.manufacturer || ""} onChange={handleChange}
                      className={cn(inputCls, "pl-8")} placeholder="e.g. Omron Healthcare" />
                  </div>
                </Field>
              )}
            </div>
          </SectionCard>

          {/* Category */}
          <SectionCard title="Classification" icon={Layers}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {!isMedicine && (
                <Field label="Product Type">
                  <div className="relative">
                    <select name="productType" value={form.productType || "WELLNESS"} onChange={handleChange}
                      className={cn(inputCls, "appearance-none pr-8 cursor-pointer")}>
                      {["MEDICINE", "DEVICE", "SUPPLY", "WELLNESS"].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
                  </div>
                </Field>
              )}
              {categoryPath.map((level, idx) => (
                <Field 
                  key={`cat-level-${idx}`} 
                  label={idx === 0 ? (isMedicine ? "Medicine Category" : "Product Category") : idx === 1 ? "Sub-Category" : `Level ${idx + 1} Group`}
                >
                  <div className="relative">
                    <select 
                      value={level.selectedId} 
                      onChange={(e) => handleCategoryChange(idx, e.target.value)}
                      className={cn(inputCls, "appearance-none pr-8 cursor-pointer")}
                    >
                      <option value="">Select group...</option>
                      {level.categories.map(c => (
                        <option key={c.categoryId} value={c.categoryId}>{c.categoryName}</option>
                      ))}
                    </select>
                    <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
                  </div>
                </Field>
              ))}
            </div>
          </SectionCard>

          {/* Medicine-specific: Pharmaceutical Details */}
          {isMedicine && (
            <SectionCard title="Pharmaceutical Details" icon={FlaskConical}
              iconClass="text-violet-600" bgClass="bg-violet-500/10">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <Field label="Active Salt">
                  <input name="activeSalt" value={form.activeSalt || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. Paracetamol" />
                </Field>
                <Field label="Salt Strength">
                  <input name="saltStrength" value={form.saltStrength || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. 500 mg" />
                </Field>
                <Field label="Salt Form">
                  <input name="saltForm" value={form.saltForm || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. Monohydrate" />
                </Field>
                <Field label="Dosage Form">
                  <div className="relative">
                    <Tag size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input name="dosageForm" value={form.dosageForm || ""} onChange={handleChange}
                      className={cn(inputCls, "pl-8")} placeholder="e.g. Tablet" />
                  </div>
                </Field>
                <Field label="Pack Size">
                  <input name="packSize" value={form.packSize || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. 10 × 10" />
                </Field>
                <Field label="Storage Condition">
                  <input name="storageCondition" value={form.storageCondition || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. Below 25°C" />
                </Field>
                <Field label="Combination Salts" col={2}>
                  <input name="combinationSalts" value={form.combinationSalts || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. Paracetamol + Ibuprofen (if combination)" />
                </Field>
                <Field label="Manufacturer ID">
                  <input name="manufacturerId" value={form.manufacturerId || ""} onChange={handleChange}
                    className={inputCls} placeholder="UUID (optional)" />
                </Field>
              </div>
            </SectionCard>
          )}

          {/* Tracking */}
          <SectionCard title="Tracking & Barcodes" icon={BarcodeIcon}
            iconClass="text-orange-600" bgClass="bg-orange-500/10">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {!isMedicine && (
                <Field label="Product SKU">
                  <div className="relative">
                    <Hash size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input name="productSku" value={form.productSku || ""} onChange={handleChange}
                      className={cn(inputCls, "pl-8")} placeholder="e.g. AMX-500-001" />
                  </div>
                </Field>
              )}

              <Field label="Barcode">
                <div className="relative">
                  <BarcodeIcon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input name="barcode" value={form.barcode || ""} onChange={handleChange}
                    className={cn(inputCls, "pl-8")} placeholder="EAN / UPC" />
                </div>
              </Field>
              {isMedicine && (
                <Field label="SKU">
                  <div className="relative">
                    <Hash size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input name="sku" value={form.sku || ""} onChange={handleChange}
                      className={cn(inputCls, "pl-8")} placeholder="Internal SKU" />
                  </div>
                </Field>
              )}
            </div>
          </SectionCard>

          {/* Clinical Safety (Medicine only) */}
          {isMedicine && (
            <SectionCard title="Clinical Safety" icon={ShieldCheck}
              iconClass="text-amber-600" bgClass="bg-amber-500/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Field label="Indications">
                  <textarea name="indications" value={form.indications || ""} onChange={handleChange}
                    rows={3} className={textareaCls} placeholder="Therapeutic indications..." />
                </Field>
                <Field label="Side Effects">
                  <textarea name="sideEffects" value={form.sideEffects || ""} onChange={handleChange}
                    rows={3} className={textareaCls} placeholder="Known adverse reactions..." />
                </Field>
                <Field label="Usage Instructions" col={2}>
                  <textarea name="usageInstructions" value={form.usageInstructions || ""} onChange={handleChange}
                    rows={2} className={textareaCls} placeholder="Dosage and administration regimen..." />
                </Field>
                <Field label="Contraindications">
                  <textarea name="contraindications" value={form.contraindications || ""} onChange={handleChange}
                    rows={2} className={textareaCls} placeholder="Do not use if..." />
                </Field>
                <Field label="Avoid Drug Usage">
                  <textarea name="avoidDrugUsage" value={form.avoidDrugUsage || ""} onChange={handleChange}
                    rows={2} className={textareaCls} placeholder="Drug interactions to avoid..." />
                </Field>
              </div>
            </SectionCard>
          )}

          {/* Description (Products) */}
          {!isMedicine && (
            <SectionCard title="Description" icon={Package}
              iconClass="text-emerald-600" bgClass="bg-emerald-500/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <Field label="Active Salt / Main Ingredient">
                  <input name="activeSalt" value={form.activeSalt || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. Amoxicillin" />
                </Field>
                <Field label="Strength">
                  <input name="saltStrength" value={form.saltStrength || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. 500mg" />
                </Field>
                <Field label="Dosage Form">
                  <input name="dosageForm" value={form.dosageForm || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. Tablet" />
                </Field>
                <Field label="Pack Size">
                  <input name="packSize" value={form.packSize || ""} onChange={handleChange}
                    className={inputCls} placeholder="e.g. 2x10" />
                </Field>
              </div>
              <Field label="Product Description" col={2}>
                <textarea name="description" value={form.description || ""} onChange={handleChange}
                  rows={4} className={textareaCls} placeholder="Full product description..." />
              </Field>
            </SectionCard>
          )}

          {!isMedicine && (
            <SectionCard title="Product Variants" icon={Boxes}
              iconClass="text-primary" bgClass="bg-primary/10">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/20 border border-border rounded-lg">
                  <div>
                    <p className="text-xs font-semibold text-foreground">Enable Variants</p>
                    <p className="text-[11px] text-muted-foreground">Use this when the same product has multiple strengths or packs.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVariantsEnabled(v => !v)}
                    className={cn(
                      "relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none",
                      variantsEnabled ? "bg-primary" : "bg-muted"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 left-1 w-3 h-3 bg-white rounded-full shadow transition-transform duration-200",
                      variantsEnabled ? "translate-x-5" : "translate-x-0"
                    )} />
                  </button>
                </div>

                {variantsEnabled && (
                  <>
                    <div className="overflow-x-auto border border-border rounded-lg">
                      <table className="w-full text-sm">
                        <thead className="bg-muted/20 border-b border-border">
                          <tr>
                            <th className="px-3 py-2 text-left text-[10px] uppercase tracking-widest text-muted-foreground">Variant Name</th>
                            <th className="px-3 py-2 text-left text-[10px] uppercase tracking-widest text-muted-foreground">Strength</th>
                            <th className="px-3 py-2 text-left text-[10px] uppercase tracking-widest text-muted-foreground">SKU</th>
                            <th className="px-3 py-2 text-left text-[10px] uppercase tracking-widest text-muted-foreground">Price</th>
                            <th className="px-3 py-2 text-left text-[10px] uppercase tracking-widest text-muted-foreground">Qty</th>
                            <th className="px-3 py-2" />
                          </tr>
                        </thead>
                        <tbody>
                          {variants.map((v, idx) => (
                            <tr key={`variant-row-${idx}`} className="border-b border-border last:border-b-0">
                              <td className="px-3 py-2">
                                <input
                                  value={v.productName}
                                  onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, productName: e.target.value } : x))}
                                  className={cn(inputCls, "h-9")}
                                  placeholder="e.g. Amoxil 500mg"
                                />
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  value={v.saltStrength}
                                  onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, saltStrength: e.target.value } : x))}
                                  className={cn(inputCls, "h-9")}
                                  placeholder="500mg"
                                />
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  value={v.productSku}
                                  onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, productSku: e.target.value } : x))}
                                  className={cn(inputCls, "h-9")}
                                  placeholder="AMX-500"
                                />
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  type="number"
                                  value={v.price}
                                  onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, price: e.target.value } : x))}
                                  className={cn(inputCls, "h-9")}
                                  placeholder="0"
                                />
                              </td>
                              <td className="px-3 py-2">
                                <input
                                  type="number"
                                  value={v.stockQuantity}
                                  onChange={(e) => setVariants(prev => prev.map((x, i) => i === idx ? { ...x, stockQuantity: e.target.value } : x))}
                                  className={cn(inputCls, "h-9")}
                                  placeholder="0"
                                />
                              </td>
                              <td className="px-3 py-2 text-right">
                                <button
                                  type="button"
                                  onClick={() => setVariants(prev => prev.filter((_, i) => i !== idx))}
                                  className="text-destructive text-xs font-semibold hover:underline"
                                >
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      className="h-9 text-xs font-bold uppercase tracking-widest"
                      onClick={() => setVariants(prev => ([
                        ...prev,
                        {
                          productName: "",
                          productSku: "",
                          skuSuffix: "",
                          saltStrength: "",
                          packSize: "",
                          price: "",
                          stockQuantity: "",
                        },
                      ]))}
                    >
                      <Plus size={13} className="mr-1" /> Add Variant
                    </Button>
                  </>
                )}
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicineProductFullView;