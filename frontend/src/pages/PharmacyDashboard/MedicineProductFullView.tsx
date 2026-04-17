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
  XCircle,
  Package,
  Activity,
  ShieldCheck,
  History
} from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";
import { DashboardInventoryItem } from "@/lib/dashboardData";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-20 text-center animate-pulse">
      <Activity size={48} className="text-primary mb-4" />
      <p className="font-bold tracking-widest uppercase text-xs">Synchronizing Clinical Vault...</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24">
      {/* STICKY HEADER ACTIONS - Standardized */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sticky top-[80px] z-30 bg-background/80 backdrop-blur-md py-6 border-b border-border -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex items-center gap-5">
          <Link 
            to="/pharmacy-dashboard/inventory"
            className="w-12 h-12 flex items-center justify-center bg-card border border-border rounded-2xl hover:bg-muted transition-all shadow-sm group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
              <span>Inventory Management</span>
              <span>•</span>
              <span className="text-primary">{isEditMode ? formData.id : "Registry Entry"}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              {isEditMode ? `Modify: ${formData.name}` : "Product Enrollment"}
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          {isEditMode && (
            <Button 
              variant="outline"
              onClick={handleDelete}
              className="h-12 px-6 bg-card text-destructive border-border rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-destructive hover:text-white transition-all flex items-center gap-2 flex-1 md:flex-none shadow-sm"
            >
              <Trash2 size={16} /> Retire SKU
            </Button>
          )}
          <Button 
            onClick={handleSave}
            disabled={saving}
            className="h-12 px-8 bg-primary text-primary-foreground rounded-xl text-xs font-bold uppercase tracking-widest shadow-card hover:shadow-lg transition-all flex items-center justify-center gap-2 flex-1 md:flex-none"
          >
            <Save size={18} /> {saving ? "Processing..." : "Authorize Registry"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: VISUAL IDENTITY & VITAL METRICS */}
        <div className="lg:col-span-4 space-y-8">
          {/* IMAGE UPLOADER - Standardized */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-card group relative">
            <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-black/50 backdrop-blur-md border-white/20 text-white text-[9px] font-bold tracking-widest">VISUAL ID</Badge>
            </div>
            <div className="aspect-square relative flex items-center justify-center bg-muted/30">
              {formData.image ? (
                <img src={formData.image} alt={formData.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <ImageIcon size={48} className="text-muted-foreground/20" />
              )}
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-4 backdrop-blur-[4px]">
                <Button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-white text-primary hover:bg-white/90 h-11 px-6 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 shadow-2xl"
                >
                  <Upload size={16} /> Replace Asset
                </Button>
                <div className="flex items-center gap-2 text-[9px] text-white font-bold uppercase tracking-tighter bg-black/20 px-3 py-1.5 rounded-full border border-white/10">
                    <Info size={12} /> Limit 1024 KB
                </div>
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

          {/* VITAL LOGIC SECTION */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] -z-10" />
            <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-3">
              <div className="p-1.5 bg-primary/10 text-primary rounded-lg">
                <Package size={16} />
              </div>
              Inventory Logic
            </h3>
            <div className="space-y-3">
               <div className="flex items-center justify-between p-4 bg-muted/30 border border-border/50 rounded-xl transition-colors hover:bg-muted/50">
                 <span className="text-[11px] font-bold uppercase text-muted-foreground">Network Availability</span>
                 <Badge variant={(formData.stockQuantity || 0) > 0 ? "secondary" : "destructive"} className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-lg border-none">
                   {(formData.stockQuantity || 0) > 0 ? "ACTIVE STOCK" : "DEPLETED"}
                 </Badge>
               </div>
               <label className="flex items-center justify-between p-4 bg-muted/30 border border-border/50 rounded-xl cursor-pointer hover:bg-muted/50 transition-all group">
                 <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase text-muted-foreground group-hover:text-foreground transition-colors">Rx Compliance</span>
                    {formData.isPrescriptionRequired && <ShieldCheck size={14} className="text-amber-500" />}
                 </div>
                 <div className={cn(
                    "relative w-10 h-5 rounded-full transition-all duration-300 shadow-inner",
                    formData.isPrescriptionRequired ? "bg-amber-500" : "bg-muted"
                  )}>
                    <input 
                      type="checkbox" 
                      className="sr-only" 
                      checked={formData.isPrescriptionRequired}
                      onChange={(e) => handleCheckboxChange("isPrescriptionRequired", e.target.checked)}
                    />
                    <div className={cn(
                      "absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-all duration-300 shadow-md",
                      formData.isPrescriptionRequired ? "translate-x-5" : "translate-x-0"
                    )} />
                  </div>
               </label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PROFESSIONAL REPOSITORY */}
        <div className="lg:col-span-8 space-y-8">
          {/* CORE IDENTITY BLOCK */}
          <div className="bg-card border border-border rounded-2xl p-8 space-y-8 shadow-card relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -z-10" />
            <div className="flex items-center gap-3 pb-2 border-b border-border/50">
              <div className="p-2 bg-primary/10 text-primary rounded-xl">
                <Info size={18} />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Identity & Commercials</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2 space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Pharmaceutical Designation</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full h-14 bg-muted/10 border border-border rounded-xl px-5 text-xl font-bold tracking-tight focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all shadow-inner" 
                  placeholder="e.g. Paracetamol Extra 500 MG" 
                />
              </div>

              <div className="space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Internal Classification</label>
                <div className="relative">
                  <select 
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full h-14 bg-muted/10 border border-border rounded-xl px-5 text-sm font-bold focus:border-primary/40 outline-none appearance-none cursor-pointer shadow-inner"
                  >
                    <option>Pain Relief</option>
                    <option>Antibiotics</option>
                    <option>Vitamins</option>
                    <option>Digestion</option>
                    <option>Respiratory</option>
                    <option>Cardiovascular</option>
                    <option>Diabetes</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                    <ChevronLeft size={16} className="-rotate-90" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Terminal Price (FCFA)</label>
                  <input 
                    type="number" 
                    name="price"
                    value={formData.price || ""}
                    onChange={handleInputChange}
                    className="w-full h-14 bg-muted/10 border border-border rounded-xl px-5 text-sm font-bold focus:border-primary/40 outline-none shadow-inner" 
                    placeholder="0" 
                  />
                </div>
                <div className="space-y-2.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Registry Stock</label>
                  <input 
                    type="number" 
                    name="stockQuantity"
                    value={formData.stockQuantity || ""}
                    onChange={handleInputChange}
                    className="w-full h-14 bg-muted/10 border border-border rounded-xl px-5 text-sm font-bold focus:border-primary/40 outline-none shadow-inner" 
                    placeholder="0" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CLINICAL SUMMARY BLOCK */}
          <div className="bg-card border border-border rounded-2xl p-8 space-y-8 shadow-sm">
            <div className="flex items-center gap-3 pb-2 border-b border-border/50">
              <div className="p-2 bg-blue-500/10 text-blue-600 rounded-xl">
                <FileText size={18} />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Technical Monograph</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Brief Abstract</label>
                <input 
                  type="text" 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full h-14 bg-muted/10 border border-border rounded-xl px-5 text-sm font-bold focus:border-blue-500/40 outline-none transition-all" 
                  placeholder="Primary therapeutic indication summary..." 
                />
              </div>

              <div className="space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Comprehensive Monograph</label>
                <textarea 
                  name="fullDescription"
                  value={formData.fullDescription}
                  onChange={handleInputChange}
                  className="w-full h-56 bg-muted/10 border border-border rounded-xl p-5 text-sm font-medium leading-relaxed focus:border-blue-500/40 outline-none resize-none custom-scrollbar" 
                  placeholder="Detailed pharmaceutical composition, clinical background, and mechanisms of action..." 
                />
              </div>
            </div>
          </div>

          {/* SAFETY PROTOCOL BLOCK */}
          <div className="bg-card border border-border rounded-2xl p-8 space-y-8 shadow-sm border-amber-500/10">
            <div className="flex items-center gap-3 pb-2 border-b border-border/50">
              <div className="p-2 bg-amber-500/10 text-amber-600 rounded-xl">
                <Stethoscope size={18} />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">Safety & Usage Directives</h3>
            </div>

            <div className="space-y-8">
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Standard Administration Regimen</label>
                <textarea 
                  name="usage"
                  value={formData.usage}
                  onChange={handleInputChange}
                  className="w-full h-32 bg-muted/10 border border-border rounded-xl p-5 text-sm font-bold focus:border-amber-500/40 outline-none resize-none" 
                  placeholder="e.g. 500mg every 6-8 hours. Maximum 4 doses in 24 hours." 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Known Adverse Reactions</label>
                  <textarea 
                    name="sideEffects"
                    value={formData.sideEffects}
                    onChange={handleInputChange}
                    className="w-full h-40 bg-muted/10 border border-border rounded-xl p-5 text-sm font-bold focus:border-amber-500/40 outline-none resize-none" 
                    placeholder="List systematic clinical reactions..." 
                  />
                </div>
                <div className="space-y-2.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Critical Contraindications</label>
                  <textarea 
                    name="precautions"
                    value={formData.precautions}
                    onChange={handleInputChange}
                    className="w-full h-40 bg-muted/10 border border-red-500/20 rounded-xl p-5 text-sm font-bold focus:border-red-500/40 outline-none resize-none text-red-600" 
                    placeholder="Allergies, chronic conditions, and drug interactions..." 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER PERSISTENCE BAR - MOBILE */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-background/80 backdrop-blur-xl border-t border-border z-40 lg:hidden flex items-center px-6 gap-4">
        <Button 
          onClick={handleSave}
          disabled={saving}
          className="flex-1 h-14 bg-primary text-primary-foreground rounded-xl text-[11px] font-bold uppercase tracking-widest shadow-lg shadow-primary/20"
        >
          {saving ? "Finalizing Registry..." : "Commit Changes"}
        </Button>
      </div>
    </div>
  );
};

export default MedicineProductFullView;
