import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Star, 
  ShoppingCart, 
  ShieldCheck, 
  Truck, 
  Clock, 
  AlertCircle, 
  ChevronRight, 
  Building2, 
  MapPin, 
  Plus,
  Info,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { mockMedicines, mockPharmacies, Medicine } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const MedicineDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const medicine = mockMedicines.find((m) => m.id === Number(id));

  if (!medicine) {
    return (
      <AppLayout title="Medicine Not Found">
        <div className="flex flex-col items-center justify-center p-12 text-center">
          <AlertCircle size={48} className="text-destructive mb-4" />
          <h2 className="text-2xl font-bold mb-2">Oops! Medicine not found.</h2>
          <p className="text-muted-foreground mb-6">The product you are looking for might have been removed or is currently unavailable.</p>
          <Button onClick={() => navigate("/pharmacies")} className="rounded-xl h-12 px-8 font-bold">Back to Pharmacy</Button>
        </div>
      </AppLayout>
    );
  }

  const handleAddToCart = (m: Medicine) => {
    addToCart({
      id: m.id,
      name: m.name,
      price: m.price,
      pharmacyId: m.pharmacyId!,
      pharmacyName: m.pharmacyName || "Unknown Pharmacy",
      distance: "N/A",
      quantity: 1,
      format: m.category,
      requiresPrescription: m.isPrescriptionRequired
    });
    toast.success(`${m.name} added to cart`, {
      icon: <ShoppingCart size={16} className="text-primary" />,
      description: "Item successfully added to your secure checkout."
    });
  };

  const similarMedicines = mockMedicines
    .filter((m) => m.category === medicine.category && m.name !== medicine.name)
    .slice(0, 4);

  const otherSellers = mockMedicines.filter((m) => m.name === medicine.name && m.id !== medicine.id);

  return (
    <AppLayout title={medicine.name}>
      <div className="max-w-6xl mx-auto space-y-8 pb-20 animate-in fade-in duration-500">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-2">
          <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1.5">
            <Info size={14} /> Home
          </Link>
          <ChevronRight size={14} className="opacity-30" />
          <Link to="/pharmacies" className="hover:text-primary transition-colors">Pharmacies</Link>
          <ChevronRight size={14} className="opacity-30" />
          <span className="text-foreground font-bold truncate">{medicine.name}</span>
        </nav>

        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-[13px] font-bold text-muted-foreground hover:text-primary transition-all bg-muted/50 w-fit px-4 py-2 rounded-xl border border-transparent hover:border-primary/20"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Image & Quick Specs (Mobile First) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative aspect-square rounded-[32px] overflow-hidden bg-muted border border-border shadow-soft group"
            >
              <img 
                src={medicine.image} 
                alt={medicine.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              {medicine.isPrescriptionRequired && (
                <div className="absolute top-6 left-6 bg-amber-500/90 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-[10px] font-bold shadow-lg border border-white/20 uppercase tracking-widest">
                  Prescription Required
                </div>
              )}
            </motion.div>

            {/* Quick Badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                  { icon: Truck, label: "Fast Delivery", color: "text-primary", bg: "bg-primary/5" },
                  { icon: ShieldCheck, label: "100% Genuine", color: "text-emerald-500", bg: "bg-emerald-500/5" },
                  { icon: Clock, label: "24/7 Availability", color: "text-amber-500", bg: "bg-amber-500/5" },
              ].map((item, idx) => (
                <div key={idx} className={cn("border border-border p-4 rounded-2xl flex flex-col items-center text-center gap-2 transition-all hover:shadow-sm", item.bg)}>
                  <item.icon size={20} className={item.color} />
                  <span className="text-[10px] font-bold text-muted-foreground uppercase leading-tight">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Main Info & Actions */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary" className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-lg uppercase tracking-widest border-none">
                    {medicine.category}
                  </Badge>
                  {medicine.discount && (
                    <Badge className="bg-destructive text-white border-none font-bold px-3 py-1 rounded-lg">
                      {medicine.discount}
                    </Badge>
                  )}
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight">
                  {medicine.name}
                </h1>
                <div className="flex items-center gap-6 mt-6">
                  <div className="flex items-center gap-2 bg-amber-500/10 text-amber-600 px-3.5 py-1.5 rounded-xl border border-amber-500/20">
                    <Star size={18} className="fill-amber-500" />
                    <span className="text-sm font-bold">{medicine.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    {medicine.reviews?.toLocaleString()} verified customer reviews
                  </span>
                </div>
              </div>

              <div className="p-8 bg-muted/30 rounded-[32px] border border-border/50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors" />
                <div className="relative">
                  <div className="flex items-baseline gap-2 mb-2">
                    <p className="text-5xl font-bold text-primary tracking-tighter">
                      {medicine.price.toLocaleString()}
                    </p>
                    <span className="text-xl font-bold text-primary opacity-60">FCFA</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-bold flex items-center gap-2 uppercase tracking-wider">
                    Sold & Fulfilled by 
                    <span className="text-foreground bg-white dark:bg-card px-2 py-0.5 rounded-lg border border-border shadow-sm">{medicine.pharmacyName}</span>
                  </p>
                  
                  <div className="mt-10 flex flex-col sm:flex-row gap-4">
                    <Button 
                      onClick={() => handleAddToCart(medicine)}
                      size="lg" 
                      className="flex-1 h-16 rounded-[20px] text-lg font-bold shadow-xl shadow-primary/20 hover:shadow-2xl transition-all gap-3 hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      <ShoppingCart size={22} />
                      ADD TO CART
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Detailed Info Sections */}
            <div className="space-y-10">
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-primary rounded-full transition-all" />
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em] leading-none">
                    Detailed Description
                    </h3>
                </div>
                <div className="text-[15px] text-foreground/80 leading-relaxed font-medium bg-card p-8 rounded-[28px] border border-border shadow-sm">
                  {medicine.fullDescription}
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section className="space-y-4">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em] ml-1">Usage Instructions</h3>
                  <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 text-sm leading-relaxed font-medium text-foreground/80 min-h-[100px]">
                    {medicine.usage || "Consult with a healthcare professional for proper dosage instructions."}
                  </div>
                </section>
                <section className="space-y-4">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em] ml-1">Safety & Precautions</h3>
                  <div className="bg-destructive/5 p-6 rounded-2xl border border-destructive/10 text-sm leading-relaxed font-medium text-destructive/80 min-h-[100px]">
                    <AlertCircle size={14} className="mb-2" />
                    {medicine.precautions || "Always read the label and consult a pharmacist before use."}
                  </div>
                </section>
              </div>

              {medicine.sideEffects && (
                <section className="space-y-4">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-[0.2em] ml-1">Possible Side Effects</h3>
                  <div className="bg-muted/50 p-6 rounded-2xl border border-border/50 text-sm leading-relaxed font-medium text-foreground/80">
                    {medicine.sideEffects}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>

        {/* Other Sellers */}
        {otherSellers.length > 0 && (
          <section className="pt-16 border-t border-border">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Compare Prices from Other Sellers
                </h2>
                <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-xl border-border">
                    {otherSellers.length} Alternative Sellers
                </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherSellers.map((seller) => (
                <div key={seller.id} className="bg-card border border-border rounded-2xl p-6 flex items-center justify-between hover:shadow-md hover:border-primary/20 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10 transition-colors group-hover:bg-primary/10">
                      <Building2 size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{seller.pharmacyName}</p>
                      <p className="text-lg font-bold text-primary">{seller.price.toLocaleString()} FCFA</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleAddToCart(seller)}
                    className="rounded-xl font-bold gap-2 h-10 px-4 border-border hover:bg-primary hover:text-white transition-all shadow-sm"
                  >
                    <Plus size={16} /> Add
                  </Button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar Medicines */}
        {similarMedicines.length > 0 && (
          <section className="pt-16 border-t border-border">
            <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                People Also Viewed
                </h2>
                <Link to="/pharmacies" className="text-xs font-bold text-primary flex items-center gap-2 hover:translate-x-1 transition-transform">
                    View Entire Catalog <ChevronRight size={14} />
                </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {similarMedicines.map((item) => (
                <div 
                  key={item.id} 
                  className="group bg-card rounded-3xl border border-border overflow-hidden hover:shadow-lg transition-all flex flex-col h-full relative"
                >
                  <Link to={`/medicine/${item.id}`} className="block flex-1 cursor-pointer">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex flex-col">
                      <h4 className="text-[15px] font-bold truncate mb-1 group-hover:text-primary transition-colors">{item.name}</h4>
                      <p className="text-[11px] font-bold uppercase text-muted-foreground mb-4 tracking-tighter">{item.category}</p>
                      <p className="text-lg font-bold text-primary leading-none">{item.price.toLocaleString()} <span className="text-[10px] opacity-60">FCFA</span></p>
                    </div>
                  </Link>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAddToCart(item);
                    }}
                    className="absolute bottom-4 right-4 h-10 px-3.5 rounded-xl bg-primary text-white flex items-center justify-center gap-1.5 shadow-card hover:bg-primary/90 active:scale-95 transition-all text-[11px] font-bold uppercase tracking-wider"
                  >
                    <Plus size={16} strokeWidth={3} />
                    ADD
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </AppLayout>
  );
};

export default MedicineDetail;
