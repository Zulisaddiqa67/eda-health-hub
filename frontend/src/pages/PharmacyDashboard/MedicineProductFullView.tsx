import { useState, useEffect } from "react";
import { useParams, useNavigate, Link, useSearchParams } from "react-router-dom";
import {
  ChevronLeft, Save, Trash2, Pill, Package, Activity,
  ShieldCheck, Tag, Building2, Layers, Hash, Calendar,
  Boxes, Barcode as BarcodeIcon, FlaskConical, ChevronDown
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import apiFetch from "@/api/apiClient";

type Category = { categoryId: string; categoryName: string; categoryType?: string };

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
  manufacturer: "", description: "", imageUrl: "", price: "", discountPrice: "",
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
  const { token } = useAuth();

  const isEditMode = !!id && id !== "new";
  const requestedType = (searchParams.get("type") as "MEDICINE" | "PRODUCT") || "MEDICINE";
  const isMedicine = requestedType === "MEDICINE";
  const apiBase = isMedicine ? "/api/v1/medicines" : "/api/v1/products";

  const [form, setForm] = useState<Record<string, any>>(isMedicine ? MEDICINE_DEFAULTS : PRODUCT_DEFAULTS);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [categoryPath, setCategoryPath] = useState<{ level: number; categories: Category[]; selectedId: string }[]>([]);

  const set = (key: string, val: any) => setForm(prev => ({ ...prev, [key]: val }));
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
        if (data) setForm(data);
        else navigate("/pharmacy-dashboard/inventory");
      })
      .catch(() => navigate("/pharmacy-dashboard/inventory"))
      .finally(() => setLoading(false));
  }, [isEditMode, id, apiBase, token, navigate]);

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

  const handleSave = async () => {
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
            price: Number(form.price) || 0, 
            discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
            stockQuantity: Number(form.stockQuantity) || 0,
            fileId: form.fileId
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
      navigate("/pharmacy-dashboard/inventory");
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Retire this item from the registry?")) return;
    await apiFetch(`${apiBase}/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    navigate("/pharmacy-dashboard/inventory");
  };

  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
        set("imageUrl", data.url);
        set("fileId", data.fileId);
      } else {
        alert("Upload failed.");
      }
    } catch {
      alert("Network error during upload.");
    } finally {
      setUploading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center h-64 gap-3 text-muted-foreground">
      <Activity size={20} className="animate-pulse text-primary" />
      <span className="text-xs font-bold uppercase tracking-widest">Loading registry...</span>
    </div>
  );

  const currentImage = form.imageUrl || (isMedicine ? "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop" : "");

  return (
    <div className="max-w-5xl mx-auto space-y-4 md:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">

      {/* ── Header ── */}
      <div className="flex items-center justify-between gap-4 sticky top-16 md:top-20 z-30 bg-background/90 backdrop-blur-md py-2 -mx-2 px-2 border-b border-border">
        <div className="flex items-center gap-3">
          <Link
            to="/pharmacy-dashboard/inventory"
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
          <Button onClick={handleSave} disabled={saving} size="sm"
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
                <input
                  name={isMedicine ? "name" : "productName"}
                  value={isMedicine ? (form.name || "") : (form.productName || "")}
                  onChange={handleChange}
                  className={cn(inputCls, "h-11 text-base font-bold")}
                  placeholder={isMedicine ? "e.g. Paracetamol 500 mg" : "e.g. Digital Thermometer"}
                />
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
              <Field label="Product Description" col={2}>
                <textarea name="description" value={form.description || ""} onChange={handleChange}
                  rows={4} className={textareaCls} placeholder="Full product description..." />
              </Field>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicineProductFullView;
