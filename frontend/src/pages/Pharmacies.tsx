import { useState, useRef, useEffect } from "react";
import { Building2, MapPin, Star, Clock, Filter, Phone, Navigation, Pill, Search, ShieldCheck, Loader2, ShoppingCart, X, ChevronDown, ChevronUp, Plus, Check, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import { Pharmacy, Medicine, mockPharmacies, mockMedicines } from "@/lib/mockData";
import { cn } from "@/lib/utils";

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
      className={cn(
        "bg-card rounded-2xl shadow-sm border transition-all duration-300",
        hasMatches ? "border-primary/40 shadow-md scale-[1.01]" : "border-border hover:shadow-md"
      )}
    >
      <div className="p-5 cursor-pointer" onClick={onToggleExpand}>
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex flex-col items-center justify-center shrink-0 shadow-inner">
            <Building2 size={24} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-bold tracking-tight">{p.name || p.email}</h3>
              </div>

              {selectedMedicineIds.length > 0 && (
                <div className="shrink-0">
                  <Badge variant={p.matchCount === selectedMedicineIds.length ? "secondary" : "outline"} className={cn(
                    "text-[10px] font-bold px-2.5 py-1 rounded-lg border-none uppercase tracking-wider",
                    p.matchCount === selectedMedicineIds.length ? "bg-emerald-500/10 text-emerald-600" : p.matchCount > 0 ? "bg-amber-500/10 text-amber-600" : "bg-muted text-muted-foreground"
                  )}>
                    {p.matchCount} / {selectedMedicineIds.length} Matched
                  </Badge>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 mt-1">
              <MapPin size={13} className="text-muted-foreground" />
              <p className="text-[13px] text-muted-foreground font-medium">{p.address}</p>
            </div>

            <div className="flex items-center gap-5 mt-4">
              <div className="flex items-center gap-1.5">
                <Star size={14} className="text-amber-500 fill-amber-500" />
                <span className="text-xs font-bold">{p.rating?.toFixed(1)}</span>
                <span className="text-[11px] text-muted-foreground font-medium">({p.reviews})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground font-medium">{p.hours}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Navigation size={14} className="text-primary" />
                <span className="text-xs font-bold text-primary">{p.distance}</span>
              </div>
            </div>
          </div>
        </div>

        {hasMatches && (
          <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between">
            <button
              className="text-xs font-bold flex items-center gap-2 text-primary hover:bg-primary/5 px-3 py-1.5 rounded-xl transition-all"
              onClick={(e) => { e.stopPropagation(); onToggleExpand(); }}
            >
              <div className="p-1 bg-primary/10 rounded-lg">
                {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </div>
              {isExpanded ? "Hide Catalog" : `View ${p.matchCount} Available Medicines`}
            </button>
            <Button 
                size="sm" 
                className="h-10 text-xs font-bold rounded-xl px-5 shadow-card hover:shadow-lg transition-all" 
                onClick={handleAddAll}
            >
              <ShoppingCart size={16} className="mr-2" />
              Provision All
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
            className="overflow-hidden bg-muted/20 border-t border-border/50 rounded-b-2xl"
          >
            <div className="p-5 space-y-3">
              {p.matchedMedicines?.map((m: Medicine) => (
                <div key={m.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-card rounded-2xl border border-border/40 gap-4 shadow-sm group hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10 transition-colors group-hover:bg-primary/10">
                      <Pill size={18} className="text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <p className="text-sm font-bold text-foreground">{m.name}</p>
                        {m.isPrescriptionRequired && (
                          <Badge className="bg-amber-500/10 text-amber-600 text-[9px] font-bold px-1.5 py-0.5 rounded-lg border-none uppercase">Prescription</Badge>
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-tighter mt-0.5">{m.category}</p>
                    </div>
                  </div>
                  <div className="flex flex-row items-center justify-between sm:justify-end gap-5 w-full sm:w-auto mt-2 sm:mt-0">
                    <p className="text-base font-bold text-primary shrink-0">{m.price.toLocaleString()} FCFA</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-9 rounded-xl text-xs font-bold border-border hover:bg-primary hover:text-white hover:border-primary transition-all px-4 shadow-sm"
                      onClick={(e) => handleAddSingle(m, e)}
                    >
                      <Plus size={16} className="mr-1.5" /> ADD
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
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all cursor-pointer flex flex-col h-full relative"
    >
      {/* Image & Badges */}
      <div className="relative aspect-square overflow-hidden bg-muted group-hover:bg-muted/50 transition-colors">
        <img
          src={medicine.image}
          alt={medicine.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {medicine.isPrescriptionRequired && (
            <Badge className="bg-amber-500/90 backdrop-blur-md text-white border-none text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-md uppercase tracking-widest">Rx Required</Badge>
          )}
          {medicine.discount && (
            <Badge className="bg-red-500 text-white border-none text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-md uppercase tracking-widest">{medicine.discount}</Badge>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-[15px] font-bold text-foreground line-clamp-1 leading-tight mb-2 group-hover:text-primary transition-colors">
          {medicine.name}
        </h3>

        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={11}
                className={i < Math.floor(medicine.rating || 0) ? "fill-amber-500 text-amber-500" : "text-muted-foreground/30"}
              />
            ))}
          </div>
          <span className="text-[11px] text-muted-foreground font-bold">({medicine.rating})</span>
        </div>

        <div className="mt-auto pt-3 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xl font-bold text-primary leading-none mb-1.5">
              {medicine.price.toLocaleString()} <span className="text-[10px] uppercase font-bold text-muted-foreground">FCFA</span>
            </p>
            <div className="flex items-center gap-1.5 opacity-60">
                <Building2 size={10} className="shrink-0" />
                <p className="text-[10px] text-muted-foreground font-bold truncate">
                {medicine.pharmacyName}
                </p>
            </div>
          </div>
          
          <Button
            onClick={handleAddToCart}
            className="h-10 px-4 rounded-xl bg-primary text-white flex items-center justify-center gap-2 shadow-card hover:shadow-lg active:scale-95 transition-all text-[11px] font-bold uppercase tracking-widest"
          >
            <Plus size={16} />
            ADD
          </Button>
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
      <div className="w-full space-y-8 animate-in fade-in duration-500">

        {/* View Mode Toggle */}
        <div className="flex justify-center -mt-2">
          <div className="flex p-1.5 bg-muted/50 rounded-2xl border border-border shadow-inner">
            <button
              onClick={() => setViewMode("medicine")}
              className={`flex items-center gap-2.5 px-8 py-3 rounded-xl text-sm font-bold transition-all ${viewMode === "medicine"
                ? "bg-primary text-white shadow-card scale-[1.02]"
                : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
            >
              <Pill size={18} />
              Medicines
            </button>
            <button
              onClick={() => setViewMode("pharmacy")}
              className={`flex items-center gap-2.5 px-8 py-3 rounded-xl text-sm font-bold transition-all ${viewMode === "pharmacy"
                ? "bg-primary text-white shadow-card scale-[1.01]"
                : "bg-transparent text-muted-foreground hover:text-foreground"
                }`}
            >
              <Building2 size={18} />
              Pharmacies
            </button>
          </div>
        </div>

        {/* Token Multi-Select Search Bar */}
        <div className="relative z-40 max-w-4xl mx-auto" ref={searchRef}>
          <div className="min-h-[64px] px-4 py-3 rounded-2xl bg-card border border-border shadow-sm flex flex-wrap gap-2.5 items-center transition-all focus-within:ring-4 focus-within:ring-primary/5 focus-within:border-primary/40">
            <Search size={20} className="text-muted-foreground shrink-0 ml-1 opacity-50" />

            {/* Active Medicine Tokens */}
            <AnimatePresence>
              {selectedMedicineIds.map(id => {
                const m = mockMedicines.find(x => x.id === id);
                if (!m) return null;
                return (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    key={id}
                    className="flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary font-bold text-[11px] px-3.5 py-2 rounded-xl shadow-sm uppercase tracking-wider"
                  >
                    {m.name}
                    <button
                      onClick={() => toggleMedicine(id)}
                      className="hover:bg-primary/20 rounded-lg p-1 transition-colors shrink-0"
                    >
                      <X size={14} strokeWidth={3} />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Input field */}
            <input
              type="text"
              placeholder={selectedMedicineIds.length === 0 ? "Search for medications to verify catalog availability..." : "Add supplemental medication..."}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              className="flex-1 min-w-[200px] bg-transparent border-0 text-[15px] focus:outline-none h-11 px-2 font-bold placeholder:font-medium placeholder:text-muted-foreground/50"
            />
          </div>

          {/* Autocomplete Dropdown */}
          <AnimatePresence>
            {isDropdownOpen && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-[calc(100%+12px)] left-0 right-0 bg-card border border-border shadow-2xl rounded-2xl overflow-hidden z-50 max-h-80 overflow-y-auto custom-scrollbar"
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
                    className="w-full text-left px-5 py-4 hover:bg-muted/50 transition-all flex items-center justify-between border-b border-border/50 last:border-0 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Pill size={18} className="text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <p className="text-[15px] font-bold text-foreground">{m.name}</p>
                          {m.isPrescriptionRequired && (
                            <Badge className="bg-amber-500/10 text-amber-600 border-none text-[9px] font-bold px-1.5 py-0.5 rounded-lg uppercase">Rx</Badge>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-tighter mt-0.5">{m.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/5 px-3 py-1.5 rounded-xl border border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Plus size={14} /> TAG
                    </div>
                  </button>
                )) : (
                  <div className="p-10 text-center flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <Info size={20} className="text-muted-foreground opacity-40" />
                    </div>
                    <p className="text-muted-foreground text-sm font-medium">No pharmaceutical matches for "{searchQuery}"</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
            <div className="p-2 bg-muted/50 rounded-xl shrink-0">
                <Filter size={18} className="text-muted-foreground" />
            </div>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-6 py-2.5 shrink-0 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${activeFilter === f
                  ? "bg-primary text-white shadow-card border border-primary"
                  : "bg-card text-muted-foreground border border-border hover:bg-muted hover:border-muted-foreground/20"
                  }`}
              >
                {f}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 shrink-0">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs shrink-0 text-muted-foreground font-bold uppercase tracking-tighter">
                {processedPharmacies.length} DISPENSARIES ACTIVE
                </span>
            </div>
          </div>

          {/* Categories Row */}
          {viewMode === "medicine" && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar p-1 bg-muted/30 rounded-2xl border border-border/50">
              <button
                onClick={() => setActiveCategory(null)}
                className={`px-5 py-2 shrink-0 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all ${activeCategory === null
                  ? "bg-secondary text-white shadow-sm"
                  : "bg-transparent text-muted-foreground hover:text-foreground"
                  }`}
              >
                Catalog All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 shrink-0 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all ${activeCategory === cat
                    ? "bg-secondary text-white shadow-sm"
                    : "bg-transparent text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pharmacy & Medicine Results List */}
        <div className="pb-16 scale-in-center">
          {viewMode === "pharmacy" ? (
            <div className="space-y-6">
              {processedPharmacies.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-20 bg-card rounded-3xl border border-dashed border-border text-center text-muted-foreground">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6">
                    <Search size={32} className="opacity-20" />
                  </div>
                  <p className="font-bold text-foreground text-lg mb-2">Registry Mismatch</p>
                  <p className="text-sm max-w-sm">No dispensaries currently fulfill all selected criteria. Refine your tags or category filters.</p>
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
                <div className="flex flex-col items-center justify-center p-20 bg-card rounded-3xl border border-dashed border-border text-center text-muted-foreground">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6">
                    <Pill size={32} className="opacity-20" />
                  </div>
                  <p className="font-bold text-foreground text-lg mb-2">Inventory Null</p>
                  <p className="text-sm max-w-sm">The selected medication is not found in our current network registry.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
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
      </div>
    </AppLayout>
  );
};

export default Pharmacies;
