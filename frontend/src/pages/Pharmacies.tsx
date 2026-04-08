import { useState } from "react";
import { Building2, MapPin, Star, Clock, Filter, Phone, Navigation, Pill, Search, ShieldCheck, Loader2, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const filters = ["All", "Open Now", "On Duty", "Nearest", "Prescription"];

interface Pharmacy {
  id: number;
  email: string;
  phone: string;
  name?: string;
  address?: string;
  distance?: string;
  rating?: number;
  reviews?: number;
  isOpen?: boolean;
  isOnDuty?: boolean;
  hours?: string;
  specialties?: string[];
}

interface Medicine {
  id: number;
  name: string;
  price: number;
  stockQuantity: number;
  isPrescriptionRequired: boolean;
  category?: string;
}

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.3 } }),
};

const Pharmacies = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<number | null>(null);
  const { token } = useAuth();

  const { data: pharmacies = [], isLoading: isLoadingPharmacies } = useQuery<Pharmacy[]>({
    queryKey: ["pharmacies"],
    queryFn: async () => {
      const res = await fetch("/api/v1/users/pharmacies", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch pharmacies");
      const data = await res.json();
      // Add mock display data for pharmacies that don't have it in the DB yet
      return data.map((p: any) => ({
        ...p,
        name: p.email.split("@")[0].charAt(0).toUpperCase() + p.email.split("@")[0].slice(1),
        address: "Rue du Commerce, Plateau, Abidjan",
        distance: (Math.random() * 2).toFixed(1) + " km",
        rating: 4.5 + Math.random() * 0.5,
        reviews: Math.floor(Math.random() * 300),
        isOpen: true,
        isOnDuty: Math.random() > 0.5,
        hours: "24/7",
        specialties: ["Prescription", "General"]
      }));
    },
    enabled: !!token,
  });

  const { data: medicines = [], isLoading: isLoadingMedicines } = useQuery<Medicine[]>({
    queryKey: ["medicines"],
    queryFn: async () => {
      const res = await fetch("/api/v1/medicines", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch medicines");
      return res.json();
    },
    enabled: !!token,
  });

  const orderMutation = useMutation({
    mutationFn: async (medicineId: number) => {
      if (!selectedPharmacyId) throw new Error("Please select a pharmacy first");
      const res = await fetch("/api/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          pharmacyId: selectedPharmacyId,
          items: [{ medicineId, quantity: 1 }],
        }),
      });
      if (!res.ok) throw new Error("Failed to place order");
      return res.json();
    },
    onSuccess: () => {
      toast.success("Order placed successfully!", {
        description: "You can track your order in the Orders tab.",
      });
    },
    onError: (error: any) => {
      toast.error("Order failed", {
        description: error.message,
      });
    },
  });

  const filtered = pharmacies.filter((p) => {
    if (activeFilter === "Open Now") return p.isOpen;
    if (activeFilter === "On Duty") return p.isOnDuty;
    if (activeFilter === "Nearest") return parseFloat(p.distance || "0") <= 1.5;
    if (activeFilter === "Prescription") return p.specialties?.includes("Prescription");
    return true;
  });

  return (
    <AppLayout title="Pharmacies" subtitle="Find pharmacies and medicines near you">
      <div className="max-w-6xl space-y-6">
        {/* Filter Pills */}
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-muted-foreground mr-1" />
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeFilter === f
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "bg-card text-muted-foreground border border-border hover:bg-muted"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto text-sm text-muted-foreground">
            {isLoadingPharmacies ? "Loading..." : `${filtered.length} results`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pharmacy List */}
          <div className="md:col-span-2 space-y-3">
            {isLoadingPharmacies ? (
              <div className="flex flex-col items-center justify-center p-12 bg-card rounded-2xl border border-dashed text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin mb-2" />
                <p>Loading pharmacies...</p>
              </div>
            ) : filtered.map((p, i) => (
              <motion.div
                key={p.id}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                onClick={() => setSelectedPharmacyId(p.id === selectedPharmacyId ? null : p.id)}
                className={`bg-card rounded-2xl p-5 shadow-card border transition-all cursor-pointer ${
                  selectedPharmacyId === p.id ? "border-primary shadow-elevated" : "border-border hover:shadow-elevated"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Building2 size={24} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-semibold">{p.name || p.email}</h3>
                      {p.isOnDuty && (
                        <span className="flex items-center gap-1 text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                          <ShieldCheck size={10} /> On Duty
                        </span>
                      )}
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${p.isOpen ? "bg-success/15 text-success" : "bg-destructive/10 text-destructive"}`}>
                        {p.isOpen ? "Open" : "Closed"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin size={12} className="text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{p.address}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <Star size={13} className="text-warning fill-warning" />
                        <span className="text-xs font-semibold">{p.rating?.toFixed(1)}</span>
                        <span className="text-[10px] text-muted-foreground">({p.reviews})</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={12} className="text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{p.hours}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Navigation size={12} className="text-primary" />
                        <span className="text-xs font-semibold text-primary">{p.distance}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <button className="p-2 rounded-xl bg-primary/10 hover:bg-primary/20 transition-colors" title="Call">
                      <Phone size={16} className="text-primary" />
                    </button>
                    <button className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors" title="Navigate">
                      <Navigation size={16} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Medicine Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-card rounded-2xl p-5 shadow-card border border-border sticky top-24">
              <h3 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
                <Pill size={16} className="text-primary" />
                Available Medicines
              </h3>
              
              {!selectedPharmacyId && (
                <Alert className="mb-4 bg-primary/5 border-primary/20">
                  <span className="text-[10px] font-medium text-primary">Select a pharmacy to start ordering</span>
                </Alert>
              )}

              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
                {isLoadingMedicines ? (
                  <div className="flex justify-center p-8">
                    <Loader2 className="animate-spin text-primary" />
                  </div>
                ) : medicines.map((m) => (
                  <div 
                    key={m.id} 
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all border ${
                      selectedPharmacyId 
                        ? "bg-muted/50 hover:bg-muted border-transparent cursor-pointer" 
                        : "bg-muted/20 border-transparent opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Pill size={14} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">{m.name}</p>
                      <p className="text-[10px] text-muted-foreground">{m.stockQuantity} in stock</p>
                    </div>
                    <div className="text-right shrink-0 flex flex-col items-end gap-1">
                      <p className="text-xs font-bold">{m.price.toLocaleString()} FCFA</p>
                      {selectedPharmacyId && (
                        <Button 
                          size="sm" 
                          className="h-7 px-2 text-[10px] rounded-lg"
                          onClick={(e) => {
                            e.stopPropagation();
                            orderMutation.mutate(m.id);
                          }}
                          disabled={orderMutation.isPending}
                        >
                          {orderMutation.isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <Plus size={12} className="mr-1" />}
                          Order
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-xs font-semibold text-primary bg-primary/10 py-2.5 rounded-xl hover:bg-primary/20 transition-colors">
                View All Medicines
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

// Simple Plus icon since it's missing from imports
const Plus = ({ size, className }: { size: number; className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

const Alert = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`p-3 rounded-xl border ${className}`}>
    {children}
  </div>
);

export default Pharmacies;
