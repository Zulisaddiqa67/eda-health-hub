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
  Plus
} from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { mockMedicines, mockPharmacies, Medicine } from "@/lib/mockData";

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
          <Button onClick={() => navigate("/pharmacies")}>Back to Pharmacy</Button>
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
    toast.success(`${m.name} added to cart`);
  };

  const similarMedicines = mockMedicines
    .filter((m) => m.category === medicine.category && m.name !== medicine.name)
    .slice(0, 4);

  const otherSellers = mockMedicines.filter((m) => m.name === medicine.name && m.id !== medicine.id);

  return (
    <AppLayout title={medicine.name}>
      <div className="max-w-6xl mx-auto space-y-8 pb-20">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-2">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to="/pharmacies" className="hover:text-primary transition-colors">Pharmacies</Link>
          <ChevronRight size={14} />
          <span className="text-foreground font-semibold truncate">{medicine.name}</span>
        </nav>

        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-all"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Image & Quick Specs (Mobile First) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative aspect-square rounded-3xl overflow-hidden bg-muted border border-border shadow-soft"
            >
              <img 
                src={medicine.image} 
                alt={medicine.name} 
                className="w-full h-full object-cover"
              />
              {medicine.isPrescriptionRequired && (
                <div className="absolute top-4 left-4 bg-warning/90 backdrop-blur-md text-white px-4 py-1.5 rounded-xl text-xs font-black shadow-lg border border-white/20">
                  PRESCRIPTION REQUIRED
                </div>
              )}
            </motion.div>

            {/* Quick Badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-card border border-border p-3 rounded-2xl flex flex-col items-center text-center gap-1">
                <Truck size={20} className="text-primary" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">Fast Delivery</span>
              </div>
              <div className="bg-card border border-border p-3 rounded-2xl flex flex-col items-center text-center gap-1">
                <ShieldCheck size={20} className="text-success" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">100% Genuine</span>
              </div>
              <div className="bg-card border border-border p-3 rounded-2xl flex flex-col items-center text-center gap-1">
                <Clock size={20} className="text-warning" />
                <span className="text-[10px] font-bold text-muted-foreground uppercase">24/7 Availability</span>
              </div>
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
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-black text-primary bg-primary/10 px-3 py-1 rounded-lg uppercase tracking-widest">
                    {medicine.category}
                  </span>
                  {medicine.discount && (
                    <span className="text-xs font-black text-white bg-destructive px-3 py-1 rounded-lg">
                      {medicine.discount}
                    </span>
                  )}
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-foreground leading-tight italic">
                  {medicine.name}
                </h1>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-1.5 bg-warning/10 text-warning px-3 py-1 rounded-xl">
                    <Star size={18} className="fill-warning" />
                    <span className="text-sm font-black">{medicine.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground font-medium">
                    {medicine.reviews?.toLocaleString()} verified customer reviews
                  </span>
                </div>
              </div>

              <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10">
                <p className="text-4xl md:text-5xl font-black text-primary italic mb-2">
                  {medicine.price.toLocaleString()} <span className="text-lg not-italic font-bold">FCFA</span>
                </p>
                <p className="text-xs text-muted-foreground font-medium">Sold & Fulfilled by <span className="text-foreground font-black">{medicine.pharmacyName}</span></p>
                
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Button 
                    onClick={() => handleAddToCart(medicine)}
                    size="lg" 
                    className="flex-1 h-16 rounded-2xl text-lg font-black italic shadow-xl shadow-primary/20 hover:shadow-2xl transition-all gap-3"
                  >
                    <ShoppingCart size={24} />
                    ADD TO CART
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Detailed Info Sections */}
            <div className="space-y-8">
              <section className="space-y-3">
                <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                  <span className="w-8 h-[2px] bg-primary rounded-full" />
                  Detailed Description
                </h3>
                <p className="text-base text-foreground leading-relaxed font-medium bg-card p-6 rounded-3xl border border-border">
                  {medicine.fullDescription}
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="space-y-3">
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Usage Instructions</h3>
                  <div className="bg-muted/50 p-5 rounded-2xl border border-border/50 text-sm leading-relaxed">
                    {medicine.usage || "Consult with a healthcare professional for proper dosage instructions."}
                  </div>
                </section>
                <section className="space-y-3">
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Safety & Precautions</h3>
                  <div className="bg-destructive/5 p-5 rounded-2xl border border-destructive/10 text-sm leading-relaxed text-destructive/80">
                    <AlertCircle size={14} className="mb-2" />
                    {medicine.precautions || "Always read the label and consult a pharmacist before use."}
                  </div>
                </section>
              </div>

              {medicine.sideEffects && (
                <section className="space-y-3">
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em]">Possible Side Effects</h3>
                  <div className="bg-muted/50 p-5 rounded-2xl border border-border/50 text-sm leading-relaxed">
                    {medicine.sideEffects}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>

        {/* Other Sellers */}
        {otherSellers.length > 0 && (
          <section className="pt-12 border-t border-border">
            <h2 className="text-2xl font-black italic mb-8 flex items-center gap-4 text-foreground">
              Compare Prices from Other Sellers
              <span className="h-[1px] flex-1 bg-border" />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherSellers.map((seller) => (
                <div key={seller.id} className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between hover:shadow-raised transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Building2 size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-black">{seller.pharmacyName}</p>
                      <p className="text-xs text-muted-foreground">{seller.price.toLocaleString()} FCFA</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleAddToCart(seller)}
                    className="rounded-xl font-bold gap-2"
                  >
                    <Plus size={14} /> Add
                  </Button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Similar Medicines */}
        {similarMedicines.length > 0 && (
          <section className="pt-12 border-t border-border">
            <h2 className="text-2xl font-black italic mb-8 flex items-center gap-4 text-foreground">
              People Also Viewed
              <span className="h-[1px] flex-1 bg-border" />
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {similarMedicines.map((item) => (
                <div 
                  key={item.id} 
                  className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-elevated transition-all flex flex-col h-full relative"
                >
                  <Link to={`/medicine/${item.id}`} className="block flex-1 cursor-pointer">
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 flex flex-col">
                      <h4 className="text-sm font-bold truncate mb-1 group-hover:text-primary transition-colors">{item.name}</h4>
                      <p className="text-xs text-muted-foreground mb-3">{item.category}</p>
                      <p className="text-primary font-black text-sm">{item.price.toLocaleString()} FCFA</p>
                    </div>
                  </Link>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleAddToCart(item);
                    }}
                    className="absolute bottom-3 right-3 h-8 px-2 rounded-lg bg-primary text-white flex items-center justify-center gap-1 shadow-sm hover:bg-primary/90 active:scale-95 transition-all text-[10px] font-black italic"
                  >
                    <Plus size={12} strokeWidth={3} />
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
