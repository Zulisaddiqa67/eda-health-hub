import { useState, useRef, useEffect } from "react";
import { Building2, MapPin, Star, Clock, Filter, Phone, Navigation, Pill, Search, ShieldCheck, Loader2, ShoppingCart, X, ChevronDown, ChevronUp, Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import { Pharmacy, Medicine, mockPharmacies, mockMedicines } from "@/lib/mockData";

const filters = ["All", "4+ Stars", "Nearest"];
const categories = ["Pain Relief", "Antibiotic", "Vitamins", "Respiratory", "Allergy", "Digestion", "Cold/Flu", "First Aid", "Skin Care", "Diabetes", "Heart Health", "Mental Health", "Baby Care"];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.3 } }),
};

const PharmacyCard = ({ p, isExpanded, onToggleExpand, selectedMedicineIds, addToCart }: any) => {
  const handleAddSingle = (medicine: Medicine, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      pharmacyId: p.id,
      pharmacyName: p.name || "Unknown Pharmacy",
      distance: p.distance || "Unknown",
      quantity: 1,
      format: medicine.category,
      requiresPrescription: medicine.isPrescriptionRequired
    });
    toast.success(`${medicine.name} added to cart`, { description: `Fulfilled by ${p.name}` });
  };

  const handleAddAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!p.matchedMedicines || p.matchedMedicines.length === 0) return;

    p.matchedMedicines.forEach((medicine: Medicine) => {
      addToCart({
        id: medicine.id,
        name: medicine.name,
        price: medicine.price,
        pharmacyId: p.id,
        pharmacyName: p.name || "Unknown Pharmacy",
        distance: p.distance || "Unknown",
        quantity: 1,
        format: medicine.category,
        requiresPrescription: medicine.isPrescriptionRequired
      });
    });
    toast.success(`Added ${p.matchedMedicines.length} items to cart`);
  };

  const hasMatches = p.matchCount > 0;

  return (
    <motion.div
      layout
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className={`bg-card rounded-2xl shadow-card border transition-all ${hasMatches ? "border-primary/40 shadow-elevated" : "border-border"
        }`}
    >
      <div className="p-5 cursor-pointer" onClick={onToggleExpand}>
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex flex-col items-center justify-center shrink-0">
            <Building2 size={24} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-semibold">{p.name || p.email}</h3>
              </div>

              {selectedMedicineIds.length > 0 && (
                <div className="shrink-0 flex items-center">
                  <span className={`text-[11px] font-bold px-2 py-1 rounded-lg ${p.matchCount === selectedMedicineIds.length
                    ? "bg-success/15 text-success border border-success/30"
                    : p.matchCount > 0
                       ? "bg-warning/15 text-warning border border-warning/30"
                       : "bg-muted text-muted-foreground"
                    }`}>
                    {p.matchCount} / {selectedMedicineIds.length} Medicines Found
                  </span>
                </div>
              )}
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
        </div>

        {hasMatches && (
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <button
              className="text-xs font-bold flex items-center gap-1.5 text-primary hover:bg-primary/5 px-2 py-1 rounded-lg transition-colors"
              onClick={(e) => { e.stopPropagation(); onToggleExpand(); }}
            >
              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {isExpanded ? "Hide Medicines" : `View ${p.matchCount} Available Medicines`}
            </button>
            <Button size="sm" className="h-8 text-[11px] font-bold rounded-xl px-4 shadow-sm" onClick={handleAddAll}>
              <ShoppingCart size={14} className="mr-1.5" />
              Add All
            </Button>
          </div>
        )}
      </div>

      {/* Accordion Expansion */}
      <AnimatePresence>
        {isExpanded && hasMatches && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-muted/30 border-t border-border rounded-b-2xl"
          >
            <div className="p-4 space-y-2">
              {p.matchedMedicines?.map((m: Medicine) => (
                <div key={m.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-card rounded-xl border border-border/50 gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Pill size={14} className="text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-foreground">{m.name}</p>
                        {m.isPrescriptionRequired && (
                          <span className="text-[9px] font-black bg-warning/20 text-warning px-1.5 py-0.5 rounded uppercase border border-warning/30">Prescription</span>
                        )}
                      </div>
                      <p className="text-[10px] text-muted-foreground">{m.category}</p>
                    </div>
                  </div>
                  <div className="flex flex-row items-center justify-between sm:justify-end gap-4 w-full sm:w-auto mt-2 sm:mt-0">
                    <p className="text-sm font-bold text-primary shrink-0">{m.price.toLocaleString()} FCFA</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 rounded-lg text-xs font-bold border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shrink-0"
                      onClick={(e) => handleAddSingle(m, e)}
                    >
                      <Plus size={14} className="mr-1" /> Add
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const MedicineCard = ({ medicine, addToCart }: { medicine: Medicine, addToCart: (m: any) => void }) => {
  const navigate = useNavigate();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      pharmacyId: medicine.pharmacyId,
      pharmacyName: medicine.pharmacyName || "Unknown Pharmacy",
      distance: "N/A",
      quantity: 1,
      format: medicine.category,
      requiresPrescription: medicine.isPrescriptionRequired
    });
    toast.success(`${medicine.name} added to cart`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={() => navigate(`/medicine/${medicine.id}`)}
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-elevated transition-all cursor-pointer flex flex-col h-full"
    >
      {/* Image & Badges */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={medicine.image}
          alt={medicine.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {medicine.isPrescriptionRequired && (
            <span className="bg-warning text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-sm">Rx Required</span>
          )}
          {medicine.discount && (
            <span className="bg-destructive text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow-sm">{medicine.discount}</span>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-tight mb-1 group-hover:text-primary transition-colors">
          {medicine.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className={i < Math.floor(medicine.rating || 0) ? "fill-warning text-warning" : "text-muted-foreground"}
              />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">({medicine.rating})</span>
        </div>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-primary font-black text-lg leading-none mb-1">
              {medicine.price.toLocaleString()} <span className="text-[10px] uppercase font-bold">FCFA</span>
            </p>
            <p className="text-[10px] text-muted-foreground truncate max-w-[100px]">
              {medicine.pharmacyName}
            </p>
          </div>
          
          <button
            onClick={handleAddToCart}
            className="h-9 px-3 rounded-xl bg-primary text-primary-foreground flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md hover:bg-primary/90 active:scale-95 transition-all text-xs font-black italic"
          >
            <Plus size={14} strokeWidth={3} />
            ADD
          </button>
        </div>
      </div>
    </motion.div>
  );
};



const Pharmacies = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedicineIds, setSelectedMedicineIds] = useState<number[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [collapsedPharmacyIds, setCollapsedPharmacyIds] = useState<number[]>([]);

  // New states
  const [viewMode, setViewMode] = useState<"medicine" | "pharmacy">("medicine");

  const searchRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMedicine = (id: number) => {
    if (selectedMedicineIds.includes(id)) {
      setSelectedMedicineIds(prev => prev.filter(mid => mid !== id));
    } else {
      setSelectedMedicineIds(prev => [...prev, id]);
      setSearchQuery(""); // clear input for next search
    }
  };

  const selectedNames = selectedMedicineIds.map(id => mockMedicines.find(x => x.id === id)?.name);

  const matchingMedicinesForDropdown = mockMedicines.filter(m => {
    const isAlreadySelected = selectedNames.includes(m.name);
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         m.category?.toLowerCase().includes(searchQuery.toLowerCase());
    return !isAlreadySelected && matchesSearch;
  }).filter((value, index, self) => 
    index === self.findIndex((t) => t.name === value.name)
  );

  // Filter and Rank Pharmacies
  let processedPharmacies = mockPharmacies.map(p => {
    const matchedMeds = mockMedicines.filter(m => selectedMedicineIds.includes(m.id) && p.stockIds?.includes(m.id));
    return {
      ...p,
      matchedMedicines: matchedMeds,
      matchCount: matchedMeds.length
    };
  }).filter((p) => {
    // Only ever show open pharmacies
    if (!p.isOpen) return false;

    // Category Filter
    if (viewMode === "medicine" && activeCategory) {
      const hasCategory = mockMedicines.some(m => m.category === activeCategory && p.stockIds?.includes(m.id));
      if (!hasCategory) return false;
    }

    // Basic Filters
    if (activeFilter === "4+ Stars") return (p.rating || 0) >= 4.0;
    if (activeFilter === "Nearest") return parseFloat(p.distance || "0") <= 1.5;
    return true;
  });

  if (selectedMedicineIds.length > 0) {
    // Only show pharmacies with at least 1 match, sorted by max matches then distance
    processedPharmacies = processedPharmacies
      .filter(p => p.matchCount! > 0)
      .sort((a, b) => {
        if (b.matchCount !== a.matchCount) return b.matchCount! - a.matchCount!;
        return parseFloat(a.distance || "0") - parseFloat(b.distance || "0");
      });
  } else if (searchQuery && viewMode === "pharmacy") {
    // fallback to pharmacy name search if no medicine tags
    processedPharmacies = processedPharmacies.filter(p => p.name?.toLowerCase().includes(searchQuery.toLowerCase()));
  }

  // Filter Medicines
  const processedMedicines = mockMedicines.filter(m => {
    // Priority 1: If tokens are selected, grid shows only those medicines (by name to show all sellers)
    if (selectedMedicineIds.length > 0) {
      const selectedNames = selectedMedicineIds.map(id => mockMedicines.find(x => x.id === id)?.name);
      if (!selectedNames.includes(m.name)) return false;
    } 
    // Priority 2: If no tokens, filter by searchQuery (only if dropdown is closed or user specifically wants to search)
    else if (searchQuery && !isDropdownOpen) {
      const query = searchQuery.toLowerCase();
      if (!m.name.toLowerCase().includes(query) && !m.category?.toLowerCase().includes(query)) return false;
    }

    // Category & Quality filters
    if (activeCategory && m.category !== activeCategory) return false;
    if (activeFilter === "4+ Stars") return (m.rating || 0) >= 4.0;
    
    return true;
  });

  return (
    <AppLayout title="Local Pharmacies" subtitle="Search and build your prescription dynamically">
      <div className="w-full space-y-6">

        {/* View Mode Toggle */}
        <div className="flex justify-center -mt-2">
          <div className="flex p-1 bg-muted rounded-2xl border border-border">
            <button
              onClick={() => setViewMode("medicine")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${viewMode === "medicine"
                ? "bg-primary text-white shadow-lg scale-[1.02]"
                : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
            >
              <Pill size={16} />
              Medicines
            </button>
            <button
              onClick={() => setViewMode("pharmacy")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${viewMode === "pharmacy"
                ? "bg-primary text-white shadow-lg scale-[1.02]"
                : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
            >
              <Building2 size={16} />
              Pharmacies
            </button>
          </div>
        </div>

        {/* Token Multi-Select Search Bar */}
        <div className="relative z-40" ref={searchRef}>
          <div className="min-h-[56px] px-3 py-2 rounded-2xl bg-card border border-border shadow-sm flex flex-wrap gap-2 items-center transition-all focus-within:ring-2 focus-within:ring-primary/30">
            <Search size={18} className="text-muted-foreground shrink-0 ml-1" />

            {/* Active Medicine Tokens */}
            <AnimatePresence>
              {selectedMedicineIds.map(id => {
                const m = mockMedicines.find(x => x.id === id);
                if (!m) return null;
                return (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    key={id}
                    className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 text-primary font-bold text-[11px] px-3 py-1.5 rounded-xl shadow-sm"
                  >
                    {m.name}
                    <button
                      onClick={() => toggleMedicine(id)}
                      className="hover:bg-primary/20 rounded-md p-0.5 transition-colors shrink-0"
                    >
                      <X size={12} strokeWidth={3} />
                    </button>
                  </motion.span>
                );
              })}
            </AnimatePresence>

            {/* Input field */}
            <input
              type="text"
              placeholder={selectedMedicineIds.length === 0 ? "Search for medicines to build your cart..." : "Add another medicine..."}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              className="flex-1 min-w-[180px] bg-transparent border-0 text-sm focus:outline-none h-10 px-1 font-medium"
            />
          </div>

          {/* Autocomplete Dropdown */}
          <AnimatePresence>
            {isDropdownOpen && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="absolute top-[calc(100%+8px)] left-0 right-0 bg-card border border-border shadow-elevated rounded-2xl overflow-hidden z-50 max-h-72 overflow-y-auto"
              >
                {matchingMedicinesForDropdown.length > 0 ? matchingMedicinesForDropdown.map(m => (
                  <button
                    key={m.id}
                    onClick={() => {
                      toggleMedicine(m.id);
                      if (searchRef.current) {
                        const input = searchRef.current.querySelector('input');
                        input?.focus();
                      }
                    }}
                    className="w-full text-left px-5 py-3 hover:bg-muted transition-colors flex items-center justify-between border-b border-border/50 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Pill size={14} className="text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-foreground">{m.name}</p>
                          {m.isPrescriptionRequired && (
                            <span className="text-[9px] font-black bg-warning/20 text-warning px-1.5 py-0.5 rounded uppercase border border-warning/30">Rx</span>
                          )}
                        </div>
                        <p className="text-[10px] text-muted-foreground">{m.category}</p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded-lg">
                      <Plus size={12} /> Add
                    </span>
                  </button>
                )) : (
                  <div className="p-6 text-center text-muted-foreground text-sm">
                    No matching medicines found for "{searchQuery}".
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <Filter size={16} className="text-muted-foreground shrink-0 mr-1" />
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 shrink-0 rounded-xl text-sm font-medium transition-all ${activeFilter === f
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "bg-card text-muted-foreground border border-border hover:bg-muted"
                  }`}
              >
                {f}
              </button>
            ))}
            <span className="ml-auto text-sm shrink-0 text-muted-foreground font-semibold">
              {processedPharmacies.length} matched pharmacies
            </span>
          </div>

          {/* Categories Row */}
          {viewMode === "medicine" && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <Pill size={16} className="text-muted-foreground shrink-0 mr-1" />
              <button
                onClick={() => setActiveCategory(null)}
                className={`px-4 py-2 shrink-0 rounded-xl text-xs font-bold transition-all ${activeCategory === null
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-card text-muted-foreground border border-border hover:bg-muted"
                  }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 shrink-0 rounded-xl text-xs font-bold transition-all ${activeCategory === cat
                    ? "bg-secondary text-secondary-foreground shadow-sm"
                    : "bg-card text-muted-foreground border border-border hover:bg-muted"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pharmacy & Medicine Results List */}
        <div className="pb-12">
          {viewMode === "pharmacy" ? (
            <div className="space-y-4">
              {processedPharmacies.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-16 bg-card rounded-2xl border border-dashed border-border text-center text-muted-foreground">
                  <Search size={40} className="opacity-20 mb-4" />
                  <p className="font-semibold text-foreground mb-1">No Pharmacies Found</p>
                  <p className="text-sm">Try removing some medicine tags or modifying your filters.</p>
                </div>
              ) : (
                processedPharmacies.map((p, i) => (
                  <PharmacyCard
                    key={p.id}
                    p={p}
                    isExpanded={!collapsedPharmacyIds.includes(p.id)}
                    onToggleExpand={() => setCollapsedPharmacyIds(prev => prev.includes(p.id) ? prev.filter(x => x !== p.id) : [...prev, p.id])}
                    selectedMedicineIds={selectedMedicineIds}
                    addToCart={addToCart}
                  />
                ))
              )}
            </div>
          ) : (
            <div>
              {processedMedicines.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-16 bg-card rounded-2xl border border-dashed border-border text-center text-muted-foreground">
                  <Search size={40} className="opacity-20 mb-4" />
                  <p className="font-semibold text-foreground mb-1">No Medicines Found</p>
                  <p className="text-sm">Try searching for something else or changing the category.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                  {processedMedicines.map((m) => (
                    <MedicineCard
                      key={m.id}
                      medicine={m}
                      addToCart={addToCart}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal removed as medicine details now have a dedicated page */}
      </div>
    </AppLayout>
  );
};

export default Pharmacies;
