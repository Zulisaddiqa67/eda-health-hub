import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Zap, MessageSquare, CreditCard } from "lucide-react";
import { toast } from "react-toastify";
import BottomNav from "../../components/BottomNav";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import {
  AmoxilImg,
  PanadolImg,
  SolpadineImg,
  BackArrowNavIcon,
  BasketIcon,
  TrashMinusIcon,
  RxTrashIcon,
  RxWarningIcon,
  ExpressDeliveryIcon
} from "../../components/Icons";
import IncompleteProfileBanner from "@/components/IncompleteProfileBanner";

const PURPLE = "#6366F1";

interface Props {
  onBack?: () => void;
  onCheckout?: () => void;
}

export default function Cart({ onBack, onCheckout }: Props) {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const [navTab, setNavTab] = useState("cart");
  const [expressOn, setExpressOn] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [splitPayment, setSplitPayment] = useState(false);

  const handleBack = onBack ?? (() => navigate(-1));
  const handleCheckout = onCheckout ?? (() => navigate("/payment-method"));

  const handleChatWithPharmacy = (pharmacyId: string | number) => {
    // Dispatch custom event on window containing userId and pharmacyId
    const chatEvent = new CustomEvent("chat_with_pharmacy", {
      detail: {
        userId: user?.id || "guest",
        pharmacyId: String(pharmacyId)
      }
    });
    window.dispatchEvent(chatEvent);
  };


  // Helper to render matching mock image or dynamic database image URL
  const renderItemImage = (name: string, imageUrl?: string) => {
    if (imageUrl) {
      return <img src={imageUrl} alt={name} className="w-12 h-12 object-contain rounded-xl" />;
    }
    const lowerName = name.toLowerCase();
    if (lowerName.includes("amoxil") || lowerName.includes("amoxicillin")) {
      return <AmoxilImg />;
    }
    if (lowerName.includes("panadol") || lowerName.includes("paracetamol")) {
      return <PanadolImg />;
    }
    if (lowerName.includes("solpade")) {
      return <SolpadineImg />;
    }
    return (
      <div className="w-12 h-12 bg-gray-100 flex items-center justify-center text-[10px] text-gray-400 rounded-xl font-bold border border-gray-200">
        MED
      </div>
    );
  };

  // Group items by pharmacy/branch
  const groupedItems = cartItems.reduce((groups, item) => {
    const branchId = String(item.branchId);
    if (!groups[branchId]) {
      groups[branchId] = {
        branchId: item.branchId,
        branchName: item.branchName || "Unknown Branch",
        items: []
      };
    }
    groups[branchId].items.push(item);
    return groups;
  }, {} as Record<string, { branchId: string | number; branchName: string; items: typeof cartItems }>);

  const groupList = Object.values(groupedItems);

  // Subtotal, VAT, Delivery and Grand Total calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const vat = subtotal * 0.15; // 15% VAT
  const deliveryFee = expressOn ? (groupList.length * 16.00) : (groupList.length * 8.00);
  const grandTotal = subtotal + vat + deliveryFee;

  // Items requiring prescription
  const rxItemsCount = cartItems.filter(item => item.requiresPrescription).length;

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col bg-white" style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}>
        {/* HEADER */}
        <div className="flex items-center px-4 py-3 bg-white border-b border-gray-100">
          <button onClick={handleBack} className="p-1 mr-2">
            <BackArrowNavIcon />
          </button>
          <span style={{ fontSize: 17, fontWeight: 700, color: "#1C1C1E", flex: 1, textAlign: "center", marginRight: 30 }}>Cart</span>
        </div>

        {/* EMPTY STATE */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 bg-[#F5F7FA]">
          <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-6">
            <BasketIcon />
          </div>
          <h3 className="text-[18px] font-bold text-gray-900 mb-2">Your cart is empty</h3>
          <p className="text-[13px] text-gray-400 text-center max-w-[280px] mb-8 leading-relaxed">
            You haven't added any products to your cart yet. Add medicines or products to place an order.
          </p>
          <button
            onClick={() => navigate("/")}
            className="w-full max-w-xs py-3.5 rounded-2xl text-white text-[15px] font-bold transition-all"
            style={{ background: "hsl(var(--primary))", boxShadow: `0 4px 16px hsl(var(--primary) / 0.3)` }}
          >
            Start Shopping
          </button>
        </div>

        {/* BOTTOM NAV */}
        <BottomNav
          activeTab={navTab}
          onChange={(t) => {
            if (t === "home") navigate("/");
            else if (t === "health") navigate("/health");
            else if (t === "orders") navigate("/orders");
            else if (t === "profile") navigate("/profile");
            setNavTab(t);
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-white" style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* STATUS BAR
      <div className="flex justify-between items-center px-7 pt-4 pb-1 text-black text-[12px] font-semibold bg-white">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="#111">
            <rect x="0" y="8" width="3" height="4" rx="0.5" />
            <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
            <rect x="9" y="2" width="3" height="10" rx="0.5" />
            <rect x="13.5" y="0" width="3" height="12" rx="0.5" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 9.5l1.5 2.5h-3L8 9.5z" fill="#111" />
            <path d="M4.5 7A5 5 0 0 1 11.5 7" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M2 4.5A8 8 0 0 1 14 4.5" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="#111" strokeOpacity="0.4" />
            <rect x="2" y="2" width="18" height="9" rx="2" fill="#111" />
            <path d="M24 4.5v4a2 2 0 0 0 0-4z" fill="#111" fillOpacity="0.4" />
          </svg>
        </div>
      </div> */}

      {/* HEADER */}
      <div className="flex items-center px-4 py-3 bg-white border-b border-gray-100">
        <button onClick={handleBack} className="p-1 mr-2">
          <BackArrowNavIcon />
        </button>
        <span style={{ fontSize: 17, fontWeight: 700, color: "#1C1C1E", flex: 1, textAlign: "center" }}>Cart</span>
        <button
          onClick={clearCart}
          className="text-[12px] font-bold text-red-500 hover:text-red-700 transition-colors mr-2"
        >
          Clear All
        </button>
      </div>

      {/* SCROLLABLE */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32" style={{ background: "#F5F7FA" }}>

        {/* Dynamic Branch Cart Sections */}
        {groupList.map((group) => {
          const branchSubtotal = group.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
          const branchDelivery = expressOn ? 16.00 : 8.00;
          const branchTotal = branchSubtotal + branchDelivery;

          return (
            <div key={group.branchId} className="mx-3 mt-3 rounded-2xl overflow-hidden bg-white" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #F0F0F0" }}>
              {/* Pharmacy header */}
              <div className="flex items-center justify-between px-4 py-3" style={{ background: "hsl(var(--primary))" }}>
                <span style={{ color: "white", fontWeight: 700, fontSize: 13 }}>
                  {group.branchName} ({group.items.length})
                </span>
                {expressOn && (
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{ background: "#EEF2FF" }}>
                    <Zap size={11} fill={PURPLE} color={PURPLE} strokeWidth={0} />
                    <span style={{ color: PURPLE, fontSize: 10, fontWeight: 700 }}>Express Delivery</span>
                  </div>
                )}
              </div>

              <div className="px-3 py-1">
                {group.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex gap-3 py-3.5 ${idx < group.items.length - 1 ? "border-b border-gray-100" : ""}`}
                  >
                    {/* Product image box */}
                    <div
                      className="flex-shrink-0 flex items-center justify-center rounded-xl"
                      style={{ width: 64, height: 64, background: "#F8F9FA", border: "1px solid #EFEFEF" }}
                    >
                      {renderItemImage(item.name, item.imageUrl)}
                    </div>

                    {/* Info + controls */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      {/* Top row: name + Rx badge */}
                      <div className="flex items-start justify-between gap-1">
                        <p style={{ fontSize: 13.5, fontWeight: 700, color: "#1C1C1E", margin: 0, lineHeight: 1.3 }} className="flex-1 truncate">
                          {item.name}
                        </p>
                        {item.requiresPrescription && (
                          <span
                            className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ml-1"
                            style={{ color: "#E05C5C", border: "1.5px solid #E05C5C", background: "#FFF0F0" }}
                          >
                            Rx
                          </span>
                        )}
                      </div>

                      {/* Subtitle */}
                      <p style={{ fontSize: 11.5, color: "#9CA3AF", margin: "3px 0 0" }}>
                        {item.format || "Standard Pack"}
                      </p>

                      {/* Price + quantity row */}
                      <div className="flex items-center justify-between mt-2">
                        <p style={{ fontSize: 14, fontWeight: 700, color: "hsl(var(--primary))", margin: 0 }}>
                          SAR {item.price.toFixed(2)}
                        </p>

                        {/* Quantity controls */}
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.branchId, -1)}
                            className="flex items-center justify-center transition-colors active:opacity-70"
                            style={{ width: 30, height: 30, borderRadius: 8, background: "#F3F4F6", border: "1px solid #E5E7EB" }}
                          >
                            {item.quantity <= 1
                              ? <RxTrashIcon />
                              : <span style={{ fontSize: 17, color: "#374151", lineHeight: 1, fontWeight: 500 }}>−</span>
                            }
                          </button>
                          <span style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1E", minWidth: 20, textAlign: "center" }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.branchId, 1)}
                            className="flex items-center justify-center text-white font-bold transition-all active:scale-95"
                            style={{ width: 30, height: 30, borderRadius: 8, background: "hsl(var(--primary))", fontSize: 18 }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Chat with Pharmacy */}
                <div className="flex justify-center py-2.5 border-t border-gray-100">
                  <button
                    onClick={() => handleChatWithPharmacy(group.branchId)}
                    className="flex items-center gap-1.5 text-[12.5px] font-semibold transition-colors"
                    style={{ color: "#00B887" }}
                  >
                    <MessageSquare size={15} />
                    <span>Chat with Pharmacy</span>
                  </button>
                </div>

                {/* Subtotals */}
                <div className="border-t border-gray-100 pt-3 pb-3 space-y-2">
                  <div className="flex justify-between">
                    <span style={{ fontSize: 12.5, color: "#9CA3AF" }}>Subtotal</span>
                    <span style={{ fontSize: 12.5, color: "#6B7280" }}>SAR {branchSubtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <div className="flex items-center gap-1">
                      {expressOn && <Zap size={12} fill={PURPLE} color={PURPLE} strokeWidth={0} />}
                      <span style={{ fontSize: 12.5, color: "#9CA3AF" }}>
                        {expressOn ? "Express Delivery" : "Shipping Fees"}
                      </span>
                    </div>
                    <span style={{ fontSize: 12.5, color: "#6B7280" }}>SAR {branchDelivery.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2" style={{ borderTop: "1px solid #F0F0F0" }}>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: "#1C1C1E" }}>Pharmacy Total</span>
                    <span style={{ fontSize: 13.5, fontWeight: 700, color: "hsl(var(--primary))" }}>SAR {branchTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* ── PRESCRIPTION WARNING ── */}
        {rxItemsCount > 0 && (
          <div className="mx-3 mt-3 px-4 py-3 rounded-2xl" style={{ background: "#FFF6EE", border: "1px solid #FDDCB5" }}>
            <div className="flex items-center gap-2 mb-1">
              <RxWarningIcon />
              <span style={{ fontSize: 13, fontWeight: 700, color: "#F97316" }}>Prescription Required</span>
            </div>
            <p style={{ fontSize: 12, color: "#374151", margin: "0 0 5px" }}>{rxItemsCount} item(s) require a valid prescription</p>
            <button style={{ fontSize: 12, fontWeight: 700, color: "#F97316" }}>Upload prescription now</button>
          </div>
        )}

        {/* ── EXPRESS DELIVERY TOGGLE ── */}
        <div className="mx-3 mt-3 px-4 py-3 rounded-2xl flex items-center justify-between" style={{ background: "#EEF2FF", border: "1px solid #E0E7FF" }}>
          <div className="flex items-center gap-3">
            <ExpressDeliveryIcon />
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#6366F1", margin: 0 }}>Express Delivery</p>
              <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Get it in 15-20 minutes (+SAR 16.00 / branch)</p>
            </div>
          </div>
          {/* Toggle */}
          <button
            onClick={() => setExpressOn(!expressOn)}
            className="relative flex-shrink-0"
            style={{ width: 46, height: 27 }}
          >
            <div
              className="absolute inset-0 rounded-full transition-all"
              style={{ background: expressOn ? "#3B82F6" : "#D1D5DB" }}
            />
            <div
              className="absolute top-[4px] rounded-full bg-white transition-all"
              style={{ width: 19, height: 19, left: expressOn ? 23 : 4, boxShadow: "0 1px 4px rgba(0,0,0,0.25)" }}
            />
          </button>
        </div>

        {/* ── PROMO CODE ── */}
        <div className="mx-3 mt-3 px-4 pt-3 pb-3 rounded-2xl bg-white" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-2 mb-3">
            {/* <div className="flex-1 h-px" style={{ background: "hsl(var(--primary))" }} /> */}
            <p style={{ fontSize: 12, color: "#374151", fontWeight: 500, margin: 0, whiteSpace: "nowrap" }}>Got a coupon?</p>
            {/* <div className="flex-1 h-px" style={{ background: "hsl(var(--primary))" }} /> */}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Enter promo code"
              className="flex-1 px-3 py-2.5 rounded-xl text-[13px] outline-none"
              style={{ border: "1.5px solid #E5E7EB", color: "#374151" }}
            />
            <button
              className="px-4 py-2.5 text-[13px] font-bold hover:opacity-80"
              style={{ color: "hsl(var(--primary))" }}
            >
              Apply
            </button>
          </div>
          <button style={{ fontSize: 12, color: "hsl(var(--primary))", marginTop: 8, fontWeight: 500 }}>View available coupons &amp; offers</button>
        </div>

        {/* ── SPLIT PAYMENT TOGGLE ── */}
        <div
          className="mx-3 mt-3 px-4 py-3 rounded-2xl flex items-center justify-between"
          style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-100 flex-shrink-0">
              <CreditCard size={18} className="text-[#2563EB]" />
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#2563EB", margin: 0 }}>Split Payment</p>
              <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Pay Your Amount Partially</p>
            </div>
          </div>
          {/* Toggle */}
          <button
            onClick={() => setSplitPayment(!splitPayment)}
            className="relative flex-shrink-0"
            style={{ width: 46, height: 27 }}
          >
            <div
              className="absolute inset-0 rounded-full transition-all"
              style={{ background: splitPayment ? "#2563EB" : "#D1D5DB" }}
            />
            <div
              className="absolute top-[4px] rounded-full bg-white transition-all"
              style={{ width: 19, height: 19, left: splitPayment ? 23 : 4, boxShadow: "0 1px 4px rgba(0,0,0,0.25)" }}
            />
          </button>
        </div>

        {/* ── ORDER SUMMARY ── */}
        <div className="mx-3 mt-3 mb-2 px-4 py-4 rounded-2xl bg-white" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#1C1C1E", marginBottom: 12 }}>Order Summary</p>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span style={{ fontSize: 13, color: "#6B7280" }}>Subtotal</span>
              <span style={{ fontSize: 13, color: "#6B7280" }}>SAR {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: 13, color: "#6B7280" }}>VAT (15%)</span>
              <span style={{ fontSize: 13, color: "#6B7280" }}>SAR {vat.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: 13, color: "#6B7280" }}>Delivery Fee</span>
              <span style={{ fontSize: 13, color: "#6B7280" }}>SAR {deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2" style={{ borderTop: "1px solid #F0F0F0" }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1E" }}>Grand Total</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: "hsl(var(--primary))" }}>SAR {grandTotal.toFixed(2)}</span>
            </div>
            {splitPayment && (
              <>
                <div className="flex justify-between pt-2 text-[#2563EB] font-semibold" style={{ borderTop: "1px dashed #E5E7EB" }}>
                  <span style={{ fontSize: 13 }}>Pay Now (50%)</span>
                  <span style={{ fontSize: 13 }}>SAR {(grandTotal / 2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-medium">
                  <span style={{ fontSize: 13 }}>Settle Later (50%)</span>
                  <span style={{ fontSize: 13 }}>SAR {(grandTotal / 2).toFixed(2)}</span>
                </div>
              </>
            )}
          </div>
        </div>

      </div>

      {/* FIXED BOTTOM BAR */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ background: "white", boxShadow: "0 -4px 20px rgba(0,0,0,0.08)", zIndex: 30 }}
      >
        {/* Incomplete profile nudge */}
        <IncompleteProfileBanner className="px-4 pt-3" />

        {/* Total + Checkout row */}
        <div className="px-4 pt-3 pb-6 flex items-center justify-between">
          <div>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>{splitPayment ? "Pay Now (50%)" : "Total Amount"}</p>
            <p style={{ fontSize: 17, fontWeight: 700, color: splitPayment ? "#2563EB" : "hsl(var(--primary))", margin: 0 }}>
              SAR {(splitPayment ? grandTotal / 2 : grandTotal).toFixed(2)}
            </p>
            {splitPayment && <p style={{ fontSize: 9, color: "#9CA3AF", margin: 0 }}>Remaining SAR {(grandTotal / 2).toFixed(2)} later</p>}
          </div>
          <button
            onClick={handleCheckout}
            className="flex items-center justify-center rounded-2xl active:scale-98 transition-all"
            style={{ background: "hsl(var(--primary))", color: "white", fontSize: 15, fontWeight: 600, paddingLeft: 44, paddingRight: 44, height: 50 }}
          >
            Checkout
          </button>
        </div>
      </div>

      {/* <BottomNav
        activeTab={navTab}
        onChange={(t) => {
          if (t === "home") navigate("/");
          else if (t === "health") navigate("/health");
          else if (t === "orders") navigate("/orders");
          else if (t === "profile") navigate("/profile");
          setNavTab(t);
        }}
      /> */}
    </div>
  );
}