import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  ChevronLeft, 
  Save, 
  Trash2, 
  Upload, 
  Info, 
  Stethoscope, 
  FileText, 
  AlertCircle,
  Image as ImageIcon,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { DashboardInventoryItem } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";

const MedicineProductFullView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { inventory, addProduct, updateProduct, deleteProduct } = useDashboard();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const isEditMode = !!id && id !== "new";
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState<Partial<DashboardInventoryItem>>({
    name: "",
    category: "Pain Relief",
    price: 0,
    stockQuantity: 0,
    isPrescriptionRequired: false,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    description: "",
    fullDescription: "",
    usage: "",
    sideEffects: "",
    precautions: "",
    pharmacyId: 1,
    pharmacyName: "Health Pharmacy"
  });

  useEffect(() => {
    if (isEditMode) {
      const existing = inventory.find(item => item.id === id);
      if (existing) {
        setFormData(existing);
      } else {
        navigate("/pharmacy-dashboard/inventory");
      }
    }
    setLoading(false);
  }, [id, inventory, isEditMode, navigate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === "number" ? parseInt(value) || 0 : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (limit to 1MB for LocalStorage safety)
    if (file.size > 1024 * 1024) {
      alert("Image is too large. Please select an image smaller than 1MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, image: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!formData.name || (formData.price || 0) <= 0) {
      alert("Please fill in basic medicine details.");
      return;
    }

    setSaving(true);
    try {
      if (isEditMode) {
        updateProduct(formData as DashboardInventoryItem);
      } else {
        addProduct(formData as Omit<DashboardInventoryItem, "id" | "status">);
      }
      navigate("/pharmacy-dashboard/inventory");
    } catch (error) {
      console.error("Save failed", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    if (isEditMode && window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id!);
      navigate("/pharmacy-dashboard/inventory");
    }
  };

  if (loading) return <div className="p-12 text-center font-black animate-pulse">LOADING CLINICAL DATA...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      {/* HEADER ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-30 bg-background/80 backdrop-blur-md py-4 border-b border-border">
        <div className="flex items-center gap-4">
          <Link 
            to="/pharmacy-dashboard/inventory"
            className="p-3 bg-card border border-border rounded-2xl hover:bg-muted transition-all group"
          >
            <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              <Link to="/pharmacy-dashboard/inventory" className="hover:text-primary transition-colors">Inventory</Link>
              <span>/</span>
              <span className="text-foreground">{isEditMode ? formData.id : "New Product"}</span>
            </div>
            <h1 className="text-2xl font-black italic tracking-tight uppercase">
              {isEditMode ? `Modify: ${formData.name}` : "Product Enrollment"}
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {isEditMode && (
            <button 
              onClick={handleDelete}
              className="h-12 px-6 bg-destructive/10 text-destructive rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-destructive hover:text-white transition-all flex items-center gap-2"
            >
              <Trash2 size={16} /> Delete SKU
            </button>
          )}
          <button 
            onClick={handleSave}
            disabled={saving}
            className="h-12 px-8 bg-primary text-primary-foreground rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2 disabled:opacity-50 disabled:translate-y-0"
          >
            <Save size={16} strokeWidth={3} /> {saving ? "Saving..." : "Approve & Save"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Media & Core */}
        <div className="lg:col-span-4 space-y-8">
          {/* IMAGE UPLOADER */}
          <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-card group">
            <div className="aspect-square relative flex items-center justify-center bg-muted">
              {formData.image ? (
                <img src={formData.image} alt={formData.name} className="w-full h-full object-cover" />
              ) : (
                <ImageIcon size={48} className="text-muted-foreground/20" />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 backdrop-blur-[2px]">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-white text-black h-12 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <Upload size={16} strokeWidth={3} /> Upload New
                </button>
                <p className="text-[10px] text-white/70 font-bold uppercase tracking-tighter">MAX SIZE: 1MB</p>
              </div>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageUpload} 
            />
          </div>

          {/* STATUS BLOCK */}
          <div className="bg-card border border-border rounded-3xl p-6 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <AlertCircle size={14} className="text-primary" /> Vital Status
            </h3>
            <div className="space-y-3">
               <div className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl">
                 <span className="text-xs font-bold">In-Stock Availability</span>
                 <span className={cn(
                   "text-[10px] font-black uppercase px-2 py-1 rounded-md",
                   (formData.stockQuantity || 0) > 0 ? "bg-primary/20 text-primary" : "bg-destructive/20 text-destructive"
                 )}>
                   {(formData.stockQuantity || 0) > 0 ? "AVAILABLE" : "OUT OF STOCK"}
                 </span>
               </div>
               <label className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl cursor-pointer hover:bg-muted transition-all">
                 <span className="text-xs font-bold">Requires Prescription</span>
                 <div className={cn(
                    "relative w-10 h-5 rounded-full transition-all",
                    formData.isPrescriptionRequired ? "bg-warning" : "bg-muted-foreground/30"
                  )}>
                    <input 
                      type="checkbox" 
                      className="sr-only" 
                      checked={formData.isPrescriptionRequired}
                      onChange={(e) => handleCheckboxChange("isPrescriptionRequired", e.target.checked)}
                    />
                    <div className={cn(
                      "absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-all shadow-sm",
                      formData.isPrescriptionRequired ? "translate-x-5" : ""
                    )} />
                  </div>
               </label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Professional Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* SECTION 1: ESSENTIALS */}
          <div className="bg-card border border-border rounded-3xl p-8 space-y-6 shadow-sm">
            <div className="flex items-center gap-2 text-primary pb-2 border-b border-border/50">
              <Info size={18} strokeWidth={3} />
              <h3 className="text-sm font-black uppercase tracking-[0.2em]">Sku Identity & Pricing</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Generic / Brand Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full h-14 bg-muted border-2 border-transparent rounded-2xl px-5 text-lg font-black italic tracking-tight focus:border-primary/30 outline-none transition-all" 
                  placeholder="e.g. Paracetamol 500 MG" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Inventory Category</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full h-14 bg-muted border-2 border-transparent rounded-2xl px-5 text-sm font-bold focus:border-primary/30 outline-none appearance-none cursor-pointer"
                >
                  <option>Pain Relief</option>
                  <option>Antibiotics</option>
                  <option>Vitamins</option>
                  <option>Digestion</option>
                  <option>Respiratory</option>
                  <option>Cardiovascular</option>
                  <option>Diabetes</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Base Price (FCFA)</label>
                  <input 
                    type="number" 
                    name="price"
                    value={formData.price || ""}
                    onChange={handleInputChange}
                    className="w-full h-14 bg-muted border-2 border-transparent rounded-2xl px-5 text-sm font-black focus:border-primary/30 outline-none" 
                    placeholder="0" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Current Stock</label>
                  <input 
                    type="number" 
                    name="stockQuantity"
                    value={formData.stockQuantity || ""}
                    onChange={handleInputChange}
                    className="w-full h-14 bg-muted border-2 border-transparent rounded-2xl px-5 text-sm font-black focus:border-primary/30 outline-none" 
                    placeholder="0" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: CONTENT */}
          <div className="bg-card border border-border rounded-3xl p-8 space-y-6 shadow-sm">
            <div className="flex items-center gap-2 text-blue-500 pb-2 border-b border-border/50">
              <FileText size={18} strokeWidth={3} />
              <h3 className="text-sm font-black uppercase tracking-[0.2em]">Product Narratives</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Client-Facing Summary (Short)</label>
                <input 
                  type="text" 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full h-14 bg-muted border-2 border-transparent rounded-2xl px-5 text-sm font-bold focus:border-blue-500/30 outline-none" 
                  placeholder="One sentence overview..." 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Full Clinical Monograph</label>
                <textarea 
                  name="fullDescription"
                  value={formData.fullDescription}
                  onChange={handleInputChange}
                  className="w-full h-48 bg-muted border-2 border-transparent rounded-2xl p-5 text-sm font-medium leading-relaxed focus:border-blue-500/30 outline-none resize-none" 
                  placeholder="Comprehensive clinical details, history, and pharmaceutical background..." 
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: PROTOCOL */}
          <div className="bg-card border border-border rounded-3xl p-8 space-y-6 shadow-sm border-warning/20">
            <div className="flex items-center gap-2 text-warning pb-2 border-b border-border/50">
              <Stethoscope size={18} strokeWidth={3} />
              <h3 className="text-sm font-black uppercase tracking-[0.2em]">Safety & Clinical Protocols</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Dosing Regimen & Instructions</label>
                <textarea 
                  name="usage"
                  value={formData.usage}
                  onChange={handleInputChange}
                  className="w-full h-28 bg-muted border-2 border-transparent rounded-2xl p-5 text-sm font-bold focus:border-warning/30 outline-none resize-none" 
                  placeholder="e.g. 1 Tablet every 8 hours after meals. Complete course." 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Known Side Effects</label>
                  <textarea 
                    name="sideEffects"
                    value={formData.sideEffects}
                    onChange={handleInputChange}
                    className="w-full h-32 bg-muted border-2 border-transparent rounded-2xl p-5 text-sm font-bold focus:border-warning/30 outline-none resize-none" 
                    placeholder="List adverse reactions..." 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Critical Precautions</label>
                  <textarea 
                    name="precautions"
                    value={formData.precautions}
                    onChange={handleInputChange}
                    className="w-full h-32 bg-muted border-2 border-transparent rounded-2xl p-5 text-sm font-bold focus:border-warning/30 outline-none resize-none text-destructive" 
                    placeholder="Allergies, counter-indications..." 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BAR FOR MOBILE/SCROLL */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-background/90 backdrop-blur-xl border-t border-border z-40 lg:hidden flex items-center px-6 gap-4">
        <button 
          onClick={handleSave}
          disabled={saving}
          className="flex-1 h-12 bg-primary text-primary-foreground rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20"
        >
          {saving ? "Processing..." : "Save Product"}
        </button>
      </div>
    </div>
  );
};

export default MedicineProductFullView;
