import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  AlertCircle,
  Heart,
  Share2,
  Plus,
  Minus,
  CheckCircle2,
  Upload,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart } from "@/context/CartContext";
import { toast } from "react-toastify";
import { mockMedicines, Medicine } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const MedicineDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  const medicine = mockMedicines.find((m) => m.id === Number(id));

  if (!medicine) {
    return (
      <AppLayout title="Medicine Not Found">
        <div className="flex flex-col items-center justify-center p-12 text-center">
          <AlertCircle size={48} className="text-destructive mb-4" />
          <h2 className="text-2xl font-bold mb-2">Medicine not found.</h2>
          <p className="text-muted-foreground mb-6">This product is unavailable.</p>
          <Button onClick={() => navigate("/branches")} className="rounded-xl h-12 px-8 font-bold">Back to Branches</Button>
        </div>
      </AppLayout>
    );
  }

  const originalPrice = medicine.discount ? Math.round(medicine.price * 1.2) : null;
  const discountPct = originalPrice ? Math.round(((originalPrice - medicine.price) / originalPrice) * 100) : null;

  const handleAdd = (buyNow = false) => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: medicine.id,
        name: medicine.name,
        price: medicine.price,
        branchId: medicine.branchId!,
        branchName: medicine.branchName || "Unknown Branch",
        distance: "N/A",
        quantity: 1,
        format: medicine.category,
        requiresPrescription: medicine.isPrescriptionRequired,
      });
    }
    if (buyNow) {
      navigate("/orders");
    } else {
      toast.success(`${quantity} × ${medicine.name} added to cart`);
      navigate("/cart");
    }
  };

  return (
    <AppLayout title="Detail" hideBottomNav={true} hideHeader={true}>
      <div className="max-w-5xl mx-auto pb-32 animate-in fade-in duration-500">
        {/* Header bar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted transition"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted transition">
              <Share2 size={16} />
            </button>
            <button
              onClick={() => setLiked(!liked)}
              className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted transition"
            >
              <Heart size={16} className={cn("transition", liked && "fill-red-500 text-red-500")} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT: Image */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative aspect-square rounded-3xl overflow-hidden bg-muted/40 border border-border flex items-center justify-center"
          >
            <img
              src={medicine.image}
              alt={medicine.name}
              className="w-full h-full object-contain p-10"
            />
            {/* Pagination dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === 0 ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/30"
                  )}
                />
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Info */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.05 } }}
            className="flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">{medicine.name}</h1>
                <p className="text-sm text-muted-foreground font-medium mt-1">24 tablets</p>
                <p className="text-[13px] text-foreground/70 font-semibold mt-2">{medicine.branchName}</p>
              </div>
              {medicine.isPrescriptionRequired && (
                <Badge className="bg-red-500/10 text-red-500 border border-red-500/20 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase shrink-0">
                  Rx Required
                </Badge>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.floor(medicine.rating || 0) ? "fill-amber-500 text-amber-500" : "text-muted-foreground/30"}
                  />
                ))}
              </div>
              <span className="text-sm font-bold">{medicine.rating}</span>
              <span className="text-xs text-muted-foreground">({medicine.reviews?.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-3xl font-bold text-primary leading-none">
                {medicine.price.toLocaleString()} <span className="text-sm font-bold">FCFA</span>
              </span>
              {originalPrice && (
                <span className="text-base text-muted-foreground line-through font-medium">
                  {originalPrice.toLocaleString()}
                </span>
              )}
              {discountPct && (
                <Badge className="bg-[#E6F7F2] text-[#00B887] border border-[#00B887]/20 text-[11px] font-bold px-2 py-0.5 rounded-md">
                  {discountPct}% Off
                </Badge>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-[#00B887]" />
              <span className="font-bold" style={{ color: "#00B887" }}>In Stock</span>
              <span className="text-muted-foreground">·</span>
              <Clock size={13} className="text-muted-foreground" />
              <span className="text-muted-foreground font-medium">Ships within 40 mins</span>
            </div>

            {/* Prescription warning */}
            {medicine.isPrescriptionRequired && (
              <div className="rounded-2xl border border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10 p-4 flex gap-3">
                <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-amber-700 dark:text-amber-500">Prescription Required</p>
                  <p className="text-xs text-amber-700/80 dark:text-amber-500/80 font-medium mt-0.5">
                    You'll need to upload a valid prescription before checkout.
                  </p>
                  <button className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline">
                    <Upload size={12} /> Upload prescription now
                  </button>
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-bold text-foreground">Quantity</span>
              <div className="flex items-center gap-3 bg-card border border-border rounded-xl p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg bg-muted hover:bg-muted/70 flex items-center justify-center transition"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-bold tabular-nums">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 rounded-lg bg-primary text-white hover:opacity-90 flex items-center justify-center transition"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="description" className="mt-4">
              <TabsList className="bg-transparent border-b border-border w-full justify-start rounded-none h-auto p-0 gap-6">
                <TabsTrigger
                  value="description"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none bg-transparent px-0 pb-3 text-sm font-bold"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="usage"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none bg-transparent px-0 pb-3 text-sm font-bold"
                >
                  Usage
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none bg-transparent px-0 pb-3 text-sm font-bold"
                >
                  Reviews
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="pt-5 space-y-5">
                <div>
                  <h3 className="text-sm font-bold mb-1.5">Description</h3>
                  <p className="text-sm text-foreground/75 leading-relaxed font-medium">
                    {medicine.fullDescription || medicine.description}
                  </p>
                </div>
                {medicine.precautions && (
                  <div>
                    <h3 className="text-sm font-bold mb-1.5">Warnings</h3>
                    <p className="text-sm text-foreground/75 leading-relaxed font-medium">{medicine.precautions}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="usage" className="pt-5 space-y-4">
                <div>
                  <h3 className="text-sm font-bold mb-1.5">How to use</h3>
                  <p className="text-sm text-foreground/75 leading-relaxed font-medium">
                    {medicine.usage || "Consult with a healthcare professional for proper dosage."}
                  </p>
                </div>
                {medicine.sideEffects && (
                  <div>
                    <h3 className="text-sm font-bold mb-1.5">Side Effects</h3>
                    <p className="text-sm text-foreground/75 leading-relaxed font-medium">{medicine.sideEffects}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="reviews" className="pt-5">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-foreground">{medicine.rating}</div>
                    <div className="flex items-center gap-0.5 justify-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < Math.floor(medicine.rating || 0) ? "fill-amber-500 text-amber-500" : "text-muted-foreground/30"}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{medicine.reviews?.toLocaleString()} reviews</p>
                  </div>
                  <div className="flex-1 text-sm text-muted-foreground font-medium flex items-center gap-2">
                    <CheckCircle2 size={14} style={{ color: "#00B887" }} />
                    Verified customer ratings
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>

        {/* Sticky bottom action bar */}
        <div className="fixed bottom-0 left-0 right-0 lg:left-[var(--sidebar-width,16rem)] bg-card/95 backdrop-blur border-t border-border z-30">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
            <Button
              onClick={() => handleAdd(false)}
              variant="outline"
              className="flex-1 h-12 rounded-xl font-bold gap-2 border-border"
            >
              <ShoppingCart size={16} /> Add to Cart
            </Button>
            <Button
              onClick={() => handleAdd(true)}
              className="flex-1 h-12 rounded-xl font-bold bg-primary text-white shadow-card hover:opacity-90"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default MedicineDetail;
