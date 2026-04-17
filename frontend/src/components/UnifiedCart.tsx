import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle2, Package, MapPin, Info, Trash2, ShoppingCart, Upload, Check, Building2, FileText, Plus, Minus, CreditCard, Wallet, Smartphone, Banknote, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";

interface UnifiedCartProps {
  onBack: () => void;
}

interface CartItemGroup {
  pharmacyId: number;
  pharmacyName: string;
  distance: string;
  items: any[];
  requiresPrescription: boolean;
  invoiceNumber: string;
}

const UnifiedCart = ({ onBack }: UnifiedCartProps) => {
  const { cartItems, cartSubtotal, cartDeliveryFee, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart();
  const [prescriptionUploads, setPrescriptionUploads] = useState<Record<number, boolean>>({});
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const navigate = useNavigate();

  const paymentOptions = [
    { id: "wave", name: "Mobile Money (Wave)", icon: Wallet, color: "bg-[#00AEEF]", textColor: "text-white" },
    { id: "orange", name: "Orange Money", icon: Smartphone, color: "bg-[#FF6600]", textColor: "text-white" },
    { id: "mtn", name: "MTN MoMo", icon: Smartphone, color: "bg-[#FFCC00]", textColor: "text-black" },
    { id: "cod", name: "Cash on Delivery (COD)", icon: Banknote, color: "bg-primary", textColor: "text-primary-foreground" }
  ];

  // Group items by pharmacy
  const pharmacyGroups = useMemo(() => {
    const groups: Record<number, CartItemGroup> = {};
    
    cartItems.forEach(item => {
      if (!groups[item.pharmacyId]) {
        groups[item.pharmacyId] = {
          pharmacyId: item.pharmacyId,
          pharmacyName: item.pharmacyName,
          distance: item.distance,
          items: [],
          requiresPrescription: false,
          // Generate a deterministic but unique-looking invoice number
          invoiceNumber: `INV-${item.pharmacyId}-${Math.floor(1000 + Math.random() * 9000)}`
        };
      }
      groups[item.pharmacyId].items.push(item);
      if (item.requiresPrescription) {
        groups[item.pharmacyId].requiresPrescription = true;
      }
    });
    
    return Object.values(groups);
  }, [cartItems]);

  const togglePrescriptionUpload = (pharmacyId: number) => {
    setPrescriptionUploads(prev => ({
      ...prev,
      [pharmacyId]: !prev[pharmacyId]
    }));
  };

  const isCheckoutDisabled = useMemo(() => {
    if (cartItems.length === 0) return true;
    return pharmacyGroups.some(group => group.requiresPrescription && !prescriptionUploads[group.pharmacyId]);
  }, [cartItems.length, pharmacyGroups, prescriptionUploads]);

  const handleConfirmPay = () => {
    const payment = paymentOptions.find(p => p.id === selectedPayment);
    const orderNumber = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    
    // In a real app, we'd send this to the backend
    clearCart();
    navigate("/order-success", { 
      state: { 
        orderNumber, 
        paymentMethod: payment?.name || "Payment Processed",
        address: "Cocody Angré, Abidjan", // Mock address
        eta: "45-60 minutes"
      } 
    });
  };

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-border pb-4">
        <button
          onClick={onBack}
          className="p-2 -ml-2 rounded-xl hover:bg-muted/80 transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="font-display text-2xl font-bold font-heading tracking-tight sm:text-3xl">Your Unified Cart</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Review items intelligently grouped by pharmacy</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items Grouped by Pharmacy */}
        <div className="lg:col-span-2 space-y-8">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 bg-card rounded-2xl border border-dashed border-border text-center">
              <ShoppingCart size={48} className="text-muted-foreground mb-4 opacity-20" />
              <p className="text-muted-foreground font-medium">Your cart is empty.</p>
              <p className="text-sm text-muted-foreground mt-1">Browse pharmacies to add some medicines.</p>
            </div>
          ) : (
            pharmacyGroups.map((group, gIndex) => (
              <motion.div
                key={group.pharmacyId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: gIndex * 0.1 }}
                className="space-y-3"
              >
                {/* Pharmacy Group Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Building2 size={16} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base leading-none">{group.pharmacyName}</h3>
                      <p className="text-[11px] text-muted-foreground mt-1 font-medium">{group.distance} away</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-muted/60 px-3 py-1.5 rounded-lg border border-border/50">
                    <FileText size={14} className="text-muted-foreground" />
                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">{group.invoiceNumber}</span>
                  </div>
                </div>

                {/* Items in this group */}
                <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
                  <div className="divide-y divide-border/60">
                    {group.items.map((item, index) => (
                      <div
                        key={item.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-muted/30"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                            <span className="text-xl">💊</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-sm sm:text-base">{item.name}</h4>
                              
                              {/* Quantity Selector */}
                              <div className="flex items-center gap-1.5 ml-2 bg-muted/50 rounded-lg p-0.5 border border-border/50">
                                <button 
                                  onClick={() => updateQuantity(item.id, group.pharmacyId, -1)}
                                  className="w-5 h-5 rounded-md flex items-center justify-center hover:bg-card hover:shadow-sm transition-all text-muted-foreground disabled:opacity-30"
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="text-[11px] font-bold min-w-[12px] text-center">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, group.pharmacyId, 1)}
                                  className="w-5 h-5 rounded-md flex items-center justify-center hover:bg-card hover:shadow-sm transition-all text-muted-foreground"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                            </div>
                            {item.format && <p className="text-[11px] text-muted-foreground mt-0.5 font-medium">{item.format}</p>}
                            {item.requiresPrescription && (
                              <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-warning uppercase tracking-tight">
                                <Info size={10} />
                                Prescription Required
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-border/40">
                          <span className="font-bold text-base sm:text-lg text-primary">{(item.price * item.quantity).toLocaleString()} FCFA</span>
                          <button 
                            onClick={() => removeFromCart(item.id, group.pharmacyId)} 
                            className="p-2 -mr-1 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
                            title="Remove item"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Prescription Section ONLY for this pharmacy if needed */}
                  {group.requiresPrescription && (
                    <div className={`p-5 border-t transition-colors ${
                      prescriptionUploads[group.pharmacyId] ? "bg-success/5 border-success/20" : "bg-warning/5 border-warning/20"
                    }`}>
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            prescriptionUploads[group.pharmacyId] ? "bg-success/20 text-success" : "bg-warning/20 text-warning"
                          }`}>
                            {prescriptionUploads[group.pharmacyId] ? <Check size={20} /> : <Upload size={20} />}
                          </div>
                          <div>
                            <p className={`font-bold text-sm ${prescriptionUploads[group.pharmacyId] ? "text-success" : "text-warning"}`}>
                              {prescriptionUploads[group.pharmacyId] ? "Prescription Attached" : "Action Required: Attach Prescription"}
                            </p>
                            <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
                              {prescriptionUploads[group.pharmacyId] 
                                ? "File secured and verified for this sub-order."
                                : "A valid prescription is required for medicines from this pharmacy."}
                            </p>
                          </div>
                        </div>
                        <button 
                          onClick={() => togglePrescriptionUpload(group.pharmacyId)}
                          className={`shrink-0 w-full sm:w-auto px-5 py-2.5 text-xs font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 ${
                            prescriptionUploads[group.pharmacyId] 
                              ? "bg-success/15 text-success hover:bg-success/25" 
                              : "bg-warning text-warning-foreground hover:bg-warning/90"
                          }`}
                        >
                          {prescriptionUploads[group.pharmacyId] ? <Check size={14} /> : <Upload size={14} />}
                          {prescriptionUploads[group.pharmacyId] ? "Modify File" : "Upload File"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Total Order Summary */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="sticky top-24 bg-card rounded-3xl p-6 shadow-card border border-border"
          >
            <h3 className="font-display text-lg font-bold mb-5 flex items-center gap-2">
              <Package size={18} className="text-primary" />
              Order Summary
            </h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground font-medium">Subtotal</span>
                <span className="font-bold">{cartSubtotal.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground font-medium">Delivery Fee</span>
                <span className="font-bold">{cartDeliveryFee.toLocaleString()} FCFA</span>
              </div>
              <div className="h-px bg-border/60 my-2" />
              <div className="flex justify-between text-xl font-bold text-primary">
                <span>Total</span>
                <span>{cartTotal.toLocaleString()} FCFA</span>
              </div>
            </div>

            <button 
              disabled={isCheckoutDisabled}
              onClick={() => setShowPayment(true)}
              className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-bold text-sm sm:text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 disabled:pointer-events-none disabled:hover:translate-y-0 transform transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={20} className="shrink-0" />
              Place Unified Order
            </button>
            
            <div className="mt-6 flex flex-col gap-3">
              <div className="bg-muted/40 p-3 rounded-2xl border border-border/50 flex items-start gap-3">
                <Info size={16} className="text-primary mt-0.5 shrink-0" />
                <p className="text-[10px] sm:text-[11px] text-muted-foreground leading-relaxed">
                  Your order is split into <strong className="text-foreground">{pharmacyGroups.length} sub-orders</strong>. All items will arrive in a single delivery window for your convenience.
                </p>
              </div>
              <p className="text-[10px] text-center text-muted-foreground/60">
                Secure SSL Encrypted Checkout
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Payment Modal Overlay */}
      <AnimatePresence>
        {showPayment && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPayment(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg bg-card rounded-3xl shadow-2xl z-[70] overflow-hidden border border-border"
            >
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-display font-bold">Select Payment Method</h3>
                  <button 
                    onClick={() => setShowPayment(false)}
                    className="p-2 rounded-xl hover:bg-muted transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-3 mb-10">
                  {paymentOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedPayment(option.id)}
                      className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all ${
                        selectedPayment === option.id 
                        ? "border-primary bg-primary/5 scale-[1.02] shadow-md" 
                        : "border-border hover:border-border/80 bg-card hover:bg-muted/30"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${option.color} ${option.textColor}`}>
                        <option.icon size={22} />
                      </div>
                      <div className="flex-1 text-left">
                        <p className={`font-bold text-sm sm:text-base ${selectedPayment === option.id ? "text-primary" : "text-foreground"}`}>
                          {option.name}
                        </p>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">Instant Confirmation</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedPayment === option.id ? "border-primary bg-primary" : "border-border"
                      }`}>
                        {selectedPayment === option.id && <Check size={14} className="text-white" strokeWidth={3} />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between px-2">
                    <span className="text-sm font-medium text-muted-foreground">Total to Pay</span>
                    <span className="text-2xl font-black text-primary">{cartTotal.toLocaleString()} FCFA</span>
                  </div>
                  
                  <button
                    disabled={!selectedPayment}
                    onClick={handleConfirmPay}
                    className="w-full h-15 rounded-2xl bg-primary text-primary-foreground font-black text-base shadow-lg shadow-primary/20 hover:shadow-xl hover:bg-primary/90 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:grayscale disabled:pointer-events-none flex items-center justify-center gap-2"
                  >
                    Confirm & Pay
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UnifiedCart;
