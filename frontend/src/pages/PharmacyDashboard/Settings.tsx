import { useState, useEffect, useRef } from "react";
import { 
  Building2, 
  Lock, 
  Settings as SettingsIcon, 
  Bell, 
  Globe, 
  ShieldCheck,
  Save,
  Camera,
  ChevronRight,
  Shield,
  Smartphone,
  Languages,
  Clock,
  MapPin,
  Truck,
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Calendar,
  UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { LocationPicker } from "@/components/PharmacyDashboard/LocationPicker";

interface Pharmacy {
  pharmacyId: string;
  pharmacyName: string;
  email: string;
  address: string;
  licenseNumber: string;
  ownerName: string;
  phone: string;
  city: string;
  province: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  tags: string;
  taxId: string;
  licenseExpiryDate: string;
  pharmacistName: string;
  pharmacistLicenseNumber: string;
  establishedYear: number;
  documentApproval: 'pending' | 'verified' | 'suspended';
  verificationNotes: string;
}

interface PharmacyDocument {
  documentId?: string;
  fileId: string;
  documentType: string;
  status: string;
  reason?: string;
}

interface Schedule {
  id?: string;
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
  isClosed: boolean;
  is24Hours: boolean;
  isOnCall: boolean;
}

const Settings = () => {
  const { token, user } = useAuth();
  const [activeTab, setActiveTab] = useState<'business' | 'operational' | 'verification' | 'delivery'>('business');
  const [pharmacy, setPharmacy] = useState<Pharmacy | null>(null);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [documents, setDocuments] = useState<PharmacyDocument[]>([]);
  const [loading, setLoading] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingType, setUploadingType] = useState<string | null>(null);

  const days = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];

  const fetchData = async () => {
    try {
      const pRes = await fetch("/api/v1/pharmacy/my", {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log("Pharmacy fetch status:", pRes.status);
      if (pRes.ok) {
        const pData = await pRes.json();
        setPharmacy(pData);
        
        const sRes = await fetch(`/api/v1/schedules/PHARMACY/${pData.pharmacyId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log("Schedules fetch status:", sRes.status);
        if (sRes.ok) {
          const sData = await sRes.json();
          // Initialize empty schedule if none exists
          if (sData.length === 0) {
            setSchedules(days.map(day => ({
              entityId: pData.pharmacyId,
              entityType: 'PHARMACY',
              dayOfWeek: day,
              openTime: '09:00',
              closeTime: '21:00',
              isClosed: false,
              is24Hours: false,
              isOnCall: false
            })));
          } else {
            setSchedules(sData);
          }
        }

        const dRes = await fetch(`/api/v1/pharmacy/documents/${pData.pharmacyId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (dRes.ok) setDocuments(await dRes.json());
      } else if (pRes.status === 404) {
        alert("No pharmacy profile linked to your account. Please create one or contact admin.");
      }
    } catch (e) {
      console.error("Fetch failed", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !pharmacy || !uploadingType) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("isPublic", "false");

    try {
      setLoading(true);
      // 1. Upload to central file system
      const fRes = await fetch("/api/files/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });

      if (fRes.ok) {
        const fData = await fRes.json();
        // 2. Link to pharmacy document
        await fetch(`/api/v1/pharmacy/documents/${pharmacy.pharmacyId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ 
            fileId: fData.fileId, 
            documentType: uploadingType, 
            status: 'pending' 
          })
        });
        alert(`${uploadingType} uploaded successfully!`);
        fetchData();
      } else {
        alert("File upload failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Error during upload.");
    } finally {
      setLoading(false);
      setUploadingType(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleProfileSave = async () => {
    if (!pharmacy) return;
    try {
      const res = await fetch(`/api/v1/pharmacy/${pharmacy.pharmacyId}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(pharmacy)
      });
      if (res.ok) alert("Pharmacy profile updated successfully!");
      else alert("Failed to update profile.");
    } catch (e) {
      console.error("Save failed", e);
      alert("Error saving profile.");
    }
  };

  const handleScheduleSave = async () => {
    if (!pharmacy) return;
    try {
      const res = await fetch(`/api/v1/schedules/PHARMACY/${pharmacy.pharmacyId}`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(schedules)
      });
      if (res.ok) alert("Operational hours updated successfully!");
      else alert("Failed to update schedules.");
    } catch (e) {
      console.error("Schedule save failed", e);
      alert("Error saving schedules.");
    }
  };

  const updateSchedule = (index: number, field: keyof Schedule, value: any) => {
    const next = [...schedules];
    next[index] = { ...next[index], [field]: value };
    setSchedules(next);
  };

  const tabs = [
    { id: 'business', label: 'Pharmacy Profile', icon: Building2, description: 'Store details and licensing' },
    { id: 'operational', label: 'Operational Hours', icon: Clock, description: 'Schedules and on-call status' },
    { id: 'verification', label: 'Verification & Compliance', icon: ShieldCheck, description: 'License approval and docs' },
    { id: 'delivery', label: 'Logistic Config', icon: Truck, description: 'Delivery zones and methods' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={handleFileSelect} 
        accept="image/*,.pdf"
      />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Operational Configuration</h2>
          <p className="text-sm text-muted-foreground font-medium">Manage your pharmacy's digital footprint and logistics protocol</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground bg-muted/50 px-4 py-2 rounded-xl border border-border/50">
            <Shield size={14} className="text-primary" />
            System Status: Nominal
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-80 space-y-2 shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "w-full group flex flex-col p-5 rounded-[24px] transition-all duration-300 border text-left relative overflow-hidden",
                  isActive 
                    ? "bg-primary border-primary shadow-lg shadow-primary/20 text-white" 
                    : "bg-card border-border hover:border-primary/30 text-muted-foreground hover:text-foreground hover:shadow-md"
                )}
              >
                <div className="flex items-center gap-3 mb-1">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-colors", isActive ? "bg-white/20" : "bg-primary/5 group-hover:bg-primary/10")}>
                        <Icon size={20} className={isActive ? "text-white" : "text-primary"} />
                    </div>
                    <span className="text-[15px] font-bold tracking-tight">{tab.label}</span>
                    {isActive && (
                        <motion.div layoutId="setting-active" className="ml-auto">
                            <ChevronRight size={16} />
                        </motion.div>
                    )}
                </div>
                <p className={cn("text-[11px] font-medium ml-13 leading-tight opacity-70", isActive ? "text-white/80" : "text-muted-foreground")}>
                    {tab.description}
                </p>
                {isActive && (
                    <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/5 rounded-full blur-2xl" />
                )}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full bg-card border border-border rounded-[32px] shadow-sm relative overflow-hidden min-h-[600px]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="p-8 lg:p-12">
            <AnimatePresence mode="wait">
              {activeTab === 'business' && (
                <motion.div 
                  key="business"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="flex flex-col md:flex-row items-center gap-10 pb-10 border-b border-border/50">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-[32px] bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary shadow-sm overflow-hidden transition-transform duration-500 hover:scale-105">
                        <Building2 size={48} />
                      </div>
                      <button className="absolute -bottom-2 -right-2 w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl border-4 border-card hover:scale-110 active:scale-95 transition-all">
                        <Camera size={20} />
                      </button>
                    </div>
                    <div className="space-y-3 text-center md:text-left">
                      <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
                        <h3 className="text-3xl font-bold text-foreground tracking-tight">{pharmacy?.pharmacyName || "Loading..."}</h3>
                        <Badge variant="secondary" className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-lg border-none uppercase tracking-widest text-[10px]">
                            Verified Partner
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                        <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-2">
                            <Shield size={14} className="text-primary" /> License: {pharmacy?.licenseNumber || "N/A"}
                        </span>
                        <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-2">
                            <MapPin size={14} /> {pharmacy?.city || "Abidjan, CI"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Trade Title</Label>
                      <input 
                        value={pharmacy?.pharmacyName || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, pharmacyName: e.target.value } : null)}
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Tax Identification (TIN/VAT)</Label>
                      <input 
                        value={pharmacy?.taxId || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, taxId: e.target.value } : null)}
                        placeholder="Enter tax ID"
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">License Expiry Date</Label>
                      <input 
                        type="date"
                        value={pharmacy?.licenseExpiryDate || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, licenseExpiryDate: e.target.value } : null)}
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Responsible Pharmacist</Label>
                      <input 
                        value={pharmacy?.pharmacistName || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, pharmacistName: e.target.value } : null)}
                        placeholder="Name of licensed pharmacist"
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Pharmacist License ID</Label>
                      <input 
                        value={pharmacy?.pharmacistLicenseNumber || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, pharmacistLicenseNumber: e.target.value } : null)}
                        placeholder="License number"
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Established Year</Label>
                      <input 
                        type="number"
                        value={pharmacy?.establishedYear || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, establishedYear: parseInt(e.target.value) } : null)}
                        placeholder="YYYY"
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Owner / Director Name</Label>
                      <input 
                        value={pharmacy?.ownerName || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, ownerName: e.target.value } : null)}
                        placeholder="Full name of owner"
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Contact Phone</Label>
                      <input 
                        value={pharmacy?.phone || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, phone: e.target.value } : null)}
                        placeholder="+225 ..."
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3 md:col-span-2">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Physical Address</Label>
                      <input 
                        value={pharmacy?.address || ""} 
                        onChange={e => setPharmacy(p => p ? { ...p, address: e.target.value } : null)}
                        placeholder="Street, Building, etc."
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>

                    <div className="md:col-span-2 pt-6 border-t border-border/50">
                       <div className="flex items-center gap-3 mb-8">
                            <div className="w-1.5 h-5 bg-primary rounded-full" />
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Market & Geolocation</h4>
                        </div>
                        <LocationPicker 
                          latitude={pharmacy?.latitude || null}
                          longitude={pharmacy?.longitude || null}
                          country={pharmacy?.country || ""}
                          city={pharmacy?.city || ""}
                          province={pharmacy?.province || ""}
                          onChange={(data) => {
                            setPharmacy(p => p ? { 
                              ...p, 
                              latitude: data.latitude, 
                              longitude: data.longitude,
                              country: data.country,
                              city: data.city,
                              province: data.province
                            } : null);
                          }}
                        />
                    </div>
                  </div>

                  <div className="pt-8 border-t border-border flex justify-end">
                    <Button 
                      onClick={handleProfileSave}
                      className="h-14 px-10 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-2xl transition-all gap-3 hover:scale-[1.02] active:scale-95">
                      <Save size={18} /> Sync Business Matrix
                    </Button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'verification' && (
                <motion.div 
                  key="verification"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="space-y-8">
                    <div className="flex items-start gap-6 p-8 bg-primary/5 border border-primary/20 rounded-[28px] relative overflow-hidden group">
                      <div className="w-14 h-14 rounded-2xl bg-white dark:bg-card flex items-center justify-center text-primary shadow-sm shrink-0 border border-primary/10">
                        <ShieldCheck size={28} />
                      </div>
                       <div className="space-y-1">
                         <p className="text-lg font-bold text-foreground">Compliance Profile: {pharmacy?.documentApproval || 'PENDING'}</p>
                         <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                           {pharmacy?.documentApproval === 'verified' 
                             ? 'Your pharmacy is fully verified and compliant with EDAH-PHARMA standards.' 
                             : 'Upload the required documentation to verify your pharmacy and unlock full features.'}
                         </p>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { type: 'LICENSE', label: 'Pharmacy License', desc: 'Valid operating license' },
                        { type: 'TAX_CERT', label: 'Tax Certificate', desc: 'TIN or VAT registration' },
                        { type: 'OWNER_ID', label: 'Owner Identification', desc: 'Passport or National ID' },
                        { type: 'STORE_PHOTO', label: 'Store Front Photo', desc: 'Clear photo showing signage' }
                      ].map(docType => {
                        const existing = documents.find(d => d.documentType === docType.type);
                        return (
                          <div key={docType.type} className="p-6 bg-card border border-border rounded-2xl space-y-4 hover:border-primary/30 transition-all group">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                  <FileText size={20} />
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-foreground">{docType.label}</p>
                                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">{docType.desc}</p>
                                </div>
                              </div>
                              {existing ? (
                                <Badge className={cn(
                                  "rounded-lg font-bold text-[10px] uppercase tracking-widest px-2",
                                  existing.status === 'approved' ? "bg-emerald-500/10 text-emerald-500" : "bg-orange-500/10 text-orange-500"
                                )}>
                                  {existing.status}
                                </Badge>
                              ) : (
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  onClick={() => {
                                    setUploadingType(docType.type);
                                    fileInputRef.current?.click();
                                  }}
                                  disabled={loading}
                                  className="h-8 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-primary/10 text-primary">
                                  <UploadCloud size={14} className="mr-2" /> {loading && uploadingType === docType.type ? "Uploading..." : "Upload"}
                                </Button>
                              )}
                            </div>
                            {existing?.reason && (
                              <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl flex items-center gap-2 text-[10px] text-red-500 font-bold">
                                <AlertCircle size={14} /> {existing.reason}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-6 border-t border-border">
                       <div className="flex items-start gap-4 p-6 bg-muted/30 rounded-2xl border border-border/50">
                          <div className="w-10 h-10 rounded-xl bg-white dark:bg-card flex items-center justify-center text-muted-foreground shadow-sm shrink-0">
                            <UserCheck size={20} />
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-bold text-foreground uppercase tracking-widest">Verification Status Notes</p>
                            <p className="text-xs text-muted-foreground font-medium italic">
                              "{pharmacy?.verificationNotes || 'No verification notes from admin yet. Please ensure all documents are clear and legible.'}"
                            </p>
                          </div>
                       </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'delivery' && (
                <motion.div 
                  key="delivery"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="space-y-10">
                     <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-5 bg-primary rounded-full" />
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Logistic Parameters</h4>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { label: "Express Delivery Path", sub: "Same-day delivery within 5km radius", default: true, icon: Truck },
                            { label: "Inventory Threshold Alerts", sub: "Automated stock-out prevention triggers", default: true, icon: Bell },
                            { label: "Mobile Logistics App", sub: "Courier tracking and fulfillment sync", default: false, icon: Smartphone }
                          ].map((pref, i) => (
                            <div key={i} className="flex items-center justify-between p-6 bg-muted/20 border border-border rounded-[24px] group hover:border-primary/20 transition-all hover:bg-muted/30">
                              <div className="flex items-center gap-5">
                                <div className="w-10 h-10 rounded-xl bg-card border border-border/50 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                                     <pref.icon size={20} />
                                </div>
                                <div className="space-y-0.5">
                                  <p className="text-[15px] font-bold text-foreground">{pref.label}</p>
                                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">{pref.sub}</p>
                                </div>
                              </div>
                              <Switch defaultChecked={pref.default} className="data-[state=checked]:bg-primary" />
                            </div>
                          ))}
                        </div>
                     </div>

                     <div className="space-y-6 pt-10 border-t border-border/50">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-5 bg-primary rounded-full" />
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Operational Localization</h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-3">
                            <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1 flex items-center gap-2">
                                <Languages size={14} className="text-primary" /> System Interface
                            </Label>
                            <Select defaultValue="fr">
                              <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold shadow-none">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-2xl shadow-elevated border-border p-2">
                                <SelectItem value="en" className="rounded-xl font-bold py-3 px-4">English (Standard)</SelectItem>
                                <SelectItem value="fr" className="rounded-xl font-bold py-3 px-4">Français (Régional)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-3">
                            <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1 flex items-center gap-2">
                                <Clock size={14} className="text-primary" /> Temporal Sync
                            </Label>
                            <Select defaultValue="utc0">
                              <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold shadow-none">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-2xl shadow-elevated border-border p-2">
                                <SelectItem value="utc0" className="rounded-xl font-bold py-3 px-4 text-xs">UTC +0 (Greenwich Standard)</SelectItem>
                                <SelectItem value="utc1" className="rounded-xl font-bold py-3 px-4 text-xs">UTC +1 (West Africa Parallel)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                     </div>
                  </div>

                  <div className="pt-8 border-t border-border flex justify-end">
                    <Button className="h-14 px-10 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-2xl transition-all gap-3 hover:scale-[1.02] active:scale-95">
                      Confirm Operational Changes
                    </Button>
                  </div>
                </motion.div>
              )}
              {activeTab === 'operational' && (
                <motion.div 
                  key="operational"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="space-y-8">
                    <div className="flex items-center justify-between pb-4 border-b border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-5 bg-primary rounded-full" />
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Weekly Schedule</h4>
                      </div>
                      <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg border-primary/20 text-primary">
                        Timezone: UTC+0
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {schedules.map((s, idx) => (
                        <div key={s.dayOfWeek} className="flex flex-col sm:flex-row items-center justify-between p-4 bg-muted/20 border border-border/50 rounded-2xl group hover:border-primary/20 transition-all">
                          <div className="flex items-center gap-4 w-full sm:w-40 mb-4 sm:mb-0">
                            <div className="w-10 h-10 rounded-xl bg-card border border-border/50 flex items-center justify-center text-primary shadow-sm font-bold text-[10px]">
                              {s.dayOfWeek.substring(0, 3)}
                            </div>
                            <span className="text-sm font-bold text-foreground">{s.dayOfWeek}</span>
                          </div>
                          
                          <div className="flex items-center gap-4 flex-1 justify-center sm:justify-end">
                            {!s.isClosed && !s.is24Hours && (
                              <div className="flex items-center gap-2">
                                <input 
                                  type="time" 
                                  value={s.openTime} 
                                  onChange={e => updateSchedule(idx, 'openTime', e.target.value)}
                                  className="bg-background border border-border h-9 px-2 rounded-lg text-xs font-bold outline-none focus:ring-2 focus:ring-primary/20" 
                                />
                                <span className="text-xs text-muted-foreground font-bold">to</span>
                                <input 
                                  type="time" 
                                  value={s.closeTime} 
                                  onChange={e => updateSchedule(idx, 'closeTime', e.target.value)}
                                  className="bg-background border border-border h-9 px-2 rounded-lg text-xs font-bold outline-none focus:ring-2 focus:ring-primary/20" 
                                />
                              </div>
                            )}
                            
                            <div className="flex items-center gap-6 ml-4 border-l border-border/50 pl-6">
                              <div className="flex flex-col items-center gap-1">
                                <Label className="text-[8px] font-bold uppercase tracking-widest text-muted-foreground">Closed</Label>
                                <Switch 
                                  checked={s.isClosed} 
                                  onCheckedChange={v => updateSchedule(idx, 'isClosed', v)}
                                  className="scale-75 data-[state=checked]:bg-destructive" 
                                />
                              </div>
                              <div className="flex flex-col items-center gap-1">
                                <Label className="text-[8px] font-bold uppercase tracking-widest text-muted-foreground">24/7</Label>
                                <Switch 
                                  checked={s.is24Hours} 
                                  onCheckedChange={v => updateSchedule(idx, 'is24Hours', v)}
                                  className="scale-75 data-[state=checked]:bg-primary" 
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-10 border-t border-border/50 space-y-8">
                       <div className="flex items-center gap-3">
                        <div className="w-1.5 h-5 bg-primary rounded-full" />
                        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Operational Attributes (Tags)</h4>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4 p-6 bg-primary/5 rounded-3xl border border-primary/10">
                           <Label className="text-[11px] font-bold uppercase tracking-widest text-primary ml-1">Current Active Tags</Label>
                           <div className="flex flex-wrap gap-2">
                              {pharmacy?.tags?.split(", ").filter(t => t).map(tag => (
                                <Badge key={tag} className="bg-white border border-primary/20 text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer rounded-lg px-3 py-1 font-bold text-[10px]">
                                  {tag}
                                </Badge>
                              ))}
                              <Badge 
                                onClick={() => {
                                  const newTag = prompt("Enter new tag:");
                                  if (newTag && pharmacy) {
                                    const current = pharmacy.tags ? pharmacy.tags.split(", ") : [];
                                    setPharmacy({ ...pharmacy, tags: [...current, newTag].join(", ") });
                                  }
                                }}
                                className="bg-primary/20 text-primary border-none rounded-lg px-3 py-1 font-bold text-[10px] hover:bg-primary/30 cursor-pointer">
                                + ADD NEW
                              </Badge>
                           </div>
                        </div>

                        <div className="space-y-4 flex flex-col justify-center">
                           <div className="flex items-center gap-4 p-5 bg-card border border-border rounded-2xl shadow-sm">
                              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                <ShieldCheck size={24} />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-foreground">On-Call Availability</p>
                                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Emergency services available via phone</p>
                              </div>
                              <Switch 
                                checked={schedules.some(s => s.isOnCall)}
                                onCheckedChange={v => setSchedules(schedules.map(s => ({ ...s, isOnCall: v })))}
                                className="ml-auto data-[state=checked]:bg-primary" 
                              />
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-border flex justify-end">
                    <Button 
                      onClick={handleScheduleSave}
                      className="h-14 px-10 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-2xl transition-all gap-3 hover:scale-[1.02] active:scale-95">
                      <Save size={18} /> Update Operational Matrix
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
