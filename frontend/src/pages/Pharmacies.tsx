import { useState } from "react";
import { Building2, MapPin, Star, Clock, Filter, Phone, Navigation, Pill, Search, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";

const filters = ["All", "Open Now", "On Duty", "Nearest", "Prescription"];

const pharmacies = [
  { id: 1, name: "Pharmacie Centrale", address: "Rue 12, Plateau, Abidjan", distance: "0.8 km", rating: 4.8, reviews: 234, isOpen: true, isOnDuty: true, hours: "24/7", phone: "+225 07 00 11 22", specialties: ["Prescription", "Dermatology", "Baby Care"] },
  { id: 2, name: "Pharmacie Sainte-Anne", address: "Cocody, Angré 8ème Tranche", distance: "0.3 km", rating: 4.7, reviews: 189, isOpen: true, isOnDuty: false, hours: "08:00 - 22:00", phone: "+225 05 33 44 55", specialties: ["General", "Nutrition", "First Aid"] },
  { id: 3, name: "Pharmacie du Port", address: "Av. Delafosse, Plateau", distance: "1.2 km", rating: 4.6, reviews: 312, isOpen: true, isOnDuty: true, hours: "24/7", phone: "+225 01 22 33 44", specialties: ["Prescription", "Chronic Care"] },
  { id: 4, name: "Pharmacie Les Lauriers", address: "Marcory, Zone 4", distance: "1.1 km", rating: 4.5, reviews: 156, isOpen: false, isOnDuty: false, hours: "08:00 - 20:00", phone: "+225 07 55 66 77", specialties: ["General", "Baby Care"] },
  { id: 5, name: "Pharmacie Soleil", address: "Bd Roume, Plateau", distance: "2.1 km", rating: 4.9, reviews: 421, isOpen: true, isOnDuty: true, hours: "24/7", phone: "+225 05 88 99 00", specialties: ["Prescription", "Oncology", "Dermatology"] },
  { id: 6, name: "Pharmacie du Carrefour", address: "Yopougon Maroc", distance: "1.8 km", rating: 4.2, reviews: 98, isOpen: true, isOnDuty: false, hours: "07:30 - 21:00", phone: "+225 01 11 22 33", specialties: ["General", "First Aid"] },
  { id: 7, name: "Pharmacie Bel Air", address: "Treichville, Av. 12", distance: "2.4 km", rating: 4.4, reviews: 203, isOpen: true, isOnDuty: false, hours: "08:00 - 23:00", phone: "+225 07 44 55 66", specialties: ["Prescription", "Nutrition"] },
  { id: 8, name: "Pharmacie Nation", address: "Rue du Commerce, Adjamé", distance: "3.5 km", rating: 4.3, reviews: 145, isOpen: false, isOnDuty: false, hours: "08:00 - 20:00", phone: "+225 05 77 88 99", specialties: ["General", "Chronic Care"] },
];

const topMedicines = [
  { name: "Paracetamol 500mg", category: "Pain Relief", price: "750 FCFA", otc: true },
  { name: "Amoxicilline 1g", category: "Antibiotic", price: "2,500 FCFA", otc: false },
  { name: "Ibuprofène 400mg", category: "Anti-inflammatory", price: "1,200 FCFA", otc: true },
  { name: "Oméprazole 20mg", category: "Gastric", price: "3,500 FCFA", otc: false },
  { name: "Vitamine C 500mg", category: "Supplement", price: "900 FCFA", otc: true },
  { name: "Doliprane 1000mg", category: "Pain Relief", price: "1,100 FCFA", otc: true },
];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.3 } }),
};

const Pharmacies = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedPharmacy, setSelectedPharmacy] = useState<number | null>(null);

  const filtered = pharmacies.filter((p) => {
    if (activeFilter === "Open Now") return p.isOpen;
    if (activeFilter === "On Duty") return p.isOnDuty;
    if (activeFilter === "Nearest") return parseFloat(p.distance) <= 1.5;
    if (activeFilter === "Prescription") return p.specialties.includes("Prescription");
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
          <span className="ml-auto text-sm text-muted-foreground">{filtered.length} results</span>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Pharmacy List */}
          <div className="col-span-2 space-y-3">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                onClick={() => setSelectedPharmacy(p.id === selectedPharmacy ? null : p.id)}
                className={`bg-card rounded-2xl p-5 shadow-card border transition-all cursor-pointer ${
                  selectedPharmacy === p.id ? "border-primary shadow-elevated" : "border-border hover:shadow-elevated"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Building2 size={24} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-semibold">{p.name}</h3>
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
                        <span className="text-xs font-semibold">{p.rating}</span>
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
                    <div className="flex items-center gap-1.5 mt-2.5">
                      {p.specialties.map((s) => (
                        <span key={s} className="text-[10px] font-medium bg-muted text-muted-foreground px-2 py-0.5 rounded-lg">{s}</span>
                      ))}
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
          <div className="col-span-1">
            <div className="bg-card rounded-2xl p-5 shadow-card border border-border sticky top-24">
              <h3 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
                <Pill size={16} className="text-primary" />
                Popular Medicines
              </h3>
              <div className="space-y-3">
                {topMedicines.map((m) => (
                  <div key={m.name} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Pill size={14} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">{m.name}</p>
                      <p className="text-[10px] text-muted-foreground">{m.category}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold">{m.price}</p>
                      <span className={`text-[9px] font-semibold ${m.otc ? "text-success" : "text-warning"}`}>
                        {m.otc ? "OTC" : "Rx"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-xs font-semibold text-primary bg-primary/10 py-2.5 rounded-xl hover:bg-primary/20 transition-colors">
                Browse All Medicines
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Pharmacies;
