import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Zap } from "lucide-react";
import BottomNav from "../../components/BottomNav";
import {
  AmoxilImg,
  PanadolImg,
  SolpadineImg,
  BackArrowNavIcon,
  BasketIcon,
  TinyStarIcon,
  TrashMinusIcon,
  RxTrashIcon,
  RxWarningIcon,
  ExpressDeliveryIcon
} from "../../components/Icons";

const PURPLE = "#6366F1";



interface Props {
  onBack?: () => void;
  onCheckout?: () => void;
}

export default function Cart({ onBack, onCheckout }: Props) {
  const navigate = useNavigate();
  const [navTab, setNavTab] = useState("cart");
  const [expressOn, setExpressOn] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [qty1, setQty1] = useState(1);
  const [qty2, setQty2] = useState(2);
  const [qty3, setQty3] = useState(1);
  const handleBack = onBack ?? (() => navigate(-1));
  const handleCheckout = onCheckout ?? (() => navigate("/payment-method"));

  return (
    <div className="flex flex-col bg-white" style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* STATUS BAR */}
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
      </div>

      {/* HEADER */}
      <div className="flex items-center px-4 py-3 bg-white">
        <button onClick={handleBack} className="p-1 mr-2">
          <BackArrowNavIcon />
        </button>
        <span style={{ fontSize: 17, fontWeight: 700, color: "#1C1C1E", flex: 1, textAlign: "center", marginRight: 30 }}>Cart</span>
      </div>

      {/* SCROLLABLE */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28" style={{ background: "#F5F7FA" }}>

        {/* ── PHARMACY 1: MediPlus ── */}
        <div className="mx-3 mt-3 rounded-2xl overflow-hidden" style={{ border: "1.5px dashed #B2E8D9" }}>
          {/* Pharmacy header */}
          <div className="flex items-center justify-between px-4 py-3" style={{ background: "hsl(var(--primary))" }}>
            <div className="flex items-center gap-2">
              <BasketIcon />
              <span style={{ color: "white", fontWeight: 700, fontSize: 13 }}>MediPlus Pharmacy (2)</span>
            </div>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{ background: "#EEF2FF" }}>
              <Zap size={12} fill={PURPLE} color={PURPLE} strokeWidth={0} />
              <span style={{ color: PURPLE, fontSize: 10, fontWeight: 700 }}>Express Delivery</span>
            </div>
          </div>

          <div className="bg-white px-3 py-2">
            {/* Item 1 — Amoxil */}
            <div className="flex items-center gap-3 py-3 border-b border-gray-100">
              <AmoxilImg />
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1E", margin: 0 }}>Amoxil</p>
                <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 6px" }}>Soluble 20 tablets</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: "hsl(var(--primary))", margin: 0 }}>SAR 84.97</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty1(Math.max(0, qty1 - 1))} className="flex items-center justify-center w-7 h-7 rounded-full" style={{ background: "#F3F4F6" }}>
                  {qty1 <= 1
                    ? <TrashMinusIcon />
                    : <span style={{ fontSize: 16, color: "#374151", lineHeight: 1 }}>−</span>
                  }
                </button>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1E", minWidth: 16, textAlign: "center" }}>{qty1}</span>
                <button onClick={() => setQty1(qty1 + 1)} className="flex items-center justify-center w-7 h-7 rounded-full text-white text-[16px] font-bold" style={{ background: "hsl(var(--primary))" }}>+</button>
              </div>
            </div>

            {/* Item 2 — Panadol */}
            <div className="flex items-center gap-3 py-3">
              <PanadolImg />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1E", margin: 0 }}>Panadol Extra Tablets</p>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ color: "#E05C5C", border: "1.5px solid #E05C5C", background: "#FFF0F0", flexShrink: 0 }}>Rx</span>
                </div>
                <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 6px" }}>Soluble 20 tablets</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: "hsl(var(--primary))", margin: 0 }}>SAR 84.00</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty2(Math.max(1, qty2 - 1))} className="flex items-center justify-center w-7 h-7 rounded-full text-[16px] font-bold" style={{ background: "#F3F4F6", color: "#374151" }}>−</button>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1E", minWidth: 16, textAlign: "center" }}>{qty2}</span>
                <button onClick={() => setQty2(qty2 + 1)} className="flex items-center justify-center w-7 h-7 rounded-full text-white text-[16px] font-bold" style={{ background: "hsl(var(--primary))" }}>+</button>
              </div>
            </div>

            {/* Subtotals */}
            <div className="border-t border-gray-100 pt-3 pb-2 space-y-1.5">
              <div className="flex justify-between">
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>Subtotal</span>
                <span style={{ fontSize: 12, color: "#6B7280" }}>SAR 27.30</span>
              </div>
              <div className="flex justify-between">
                <div className="flex items-center gap-1">
                  <Zap size={12} fill={PURPLE} color={PURPLE} strokeWidth={0} />
                  <span style={{ fontSize: 12, color: "#9CA3AF" }}>Express Delivery</span>
                </div>
                <span style={{ fontSize: 12, color: "#6B7280" }}>SAR 16.00</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-gray-100">
                <span style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1E" }}>Pharmacy Total</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "hsl(var(--primary))" }}>SAR 184.97</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── PHARMACY 2: Nahda ── */}
        <div className="mx-3 mt-3 rounded-2xl overflow-hidden" style={{ border: "1.5px dashed #B2E8D9" }}>
          <div className="flex items-center px-4 py-3" style={{ background: "hsl(var(--primary))" }}>
            <BasketIcon />
            <span style={{ color: "white", fontWeight: 700, fontSize: 13, marginLeft: 8 }}>Nahda Pharmacy (1)</span>
          </div>

          <div className="bg-white px-3 py-2">
            {/* Item — Solpadeine */}
            <div className="flex items-center gap-3 py-3">
              <SolpadineImg />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1E", margin: 0 }}>Solpadeine 500mg</p>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ color: "#E05C5C", border: "1.5px solid #E05C5C", background: "#FFF0F0", flexShrink: 0 }}>Rx</span>
                </div>
                <p style={{ fontSize: 11, color: "#9CA3AF", margin: "2px 0 6px" }}>50 tablets</p>
                <p style={{ fontSize: 14, fontWeight: 700, color: "hsl(var(--primary))", margin: 0 }}>SAR 18.00</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty3(Math.max(0, qty3 - 1))} className="flex items-center justify-center w-7 h-7 rounded-full" style={{ background: "#F3F4F6" }}>
                  {qty3 <= 1
                    ? <RxTrashIcon />
                    : <span style={{ fontSize: 16, color: "#374151", lineHeight: 1 }}>−</span>
                  }
                </button>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1E", minWidth: 16, textAlign: "center" }}>{qty3}</span>
                <button onClick={() => setQty3(qty3 + 1)} className="flex items-center justify-center w-7 h-7 rounded-full text-white text-[16px] font-bold" style={{ background: "hsl(var(--primary))" }}>+</button>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 pb-2 space-y-1.5">
              <div className="flex justify-between">
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>Subtotal</span>
                <span style={{ fontSize: 12, color: "#6B7280" }}>SAR 18.00</span>
              </div>
              <div className="flex justify-between">
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>Delivery</span>
                <span style={{ fontSize: 12, color: "#6B7280" }}>SAR 8.00</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-gray-100">
                <span style={{ fontSize: 13, fontWeight: 700, color: "#1C1C1E" }}>Pharmacy Total</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "hsl(var(--primary))" }}>SAR 26.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── PRESCRIPTION WARNING ── */}
        <div className="mx-3 mt-3 px-4 py-3 rounded-2xl" style={{ background: "#FFF6EE", border: "1px solid #FDDCB5" }}>
          <div className="flex items-center gap-2 mb-1">
            <RxWarningIcon />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#F97316" }}>Prescription Required</span>
          </div>
          <p style={{ fontSize: 12, color: "#374151", margin: "0 0 5px" }}>2 item(s) require a valid prescription</p>
          <button style={{ fontSize: 12, fontWeight: 700, color: "#F97316" }}>Upload prescription now</button>
        </div>

        {/* ── EXPRESS DELIVERY TOGGLE ── */}
        <div className="mx-3 mt-3 px-4 py-3 rounded-2xl flex items-center justify-between" style={{ background: "#EEF2FF", border: "1px solid #E0E7FF" }}>
          <div className="flex items-center gap-3">
            <ExpressDeliveryIcon />
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#6366F1", margin: 0 }}>Express Delivery</p>
              <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Get it in 15-20 minutes (+SAR 16.00)</p>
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
            <div className="flex-1 h-px" style={{ background: "hsl(var(--primary))" }} />
            <p style={{ fontSize: 12, color: "#374151", fontWeight: 500, margin: 0, whiteSpace: "nowrap" }}>Got a coupon?</p>
            <div className="flex-1 h-px" style={{ background: "hsl(var(--primary))" }} />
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
              className="px-4 py-2.5 text-[13px] font-bold"
              style={{ color: "hsl(var(--primary))" }}
            >
              Apply
            </button>
          </div>
          <button style={{ fontSize: 12, color: "hsl(var(--primary))", marginTop: 8, fontWeight: 500 }}>View available coupons &amp; offers</button>
        </div>

        {/* ── ORDER SUMMARY ── */}
        <div className="mx-3 mt-3 mb-2 px-4 py-4 rounded-2xl bg-white" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#1C1C1E", marginBottom: 12 }}>Order Summary</p>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span style={{ fontSize: 13, color: "#6B7280" }}>Subtotal</span>
              <span style={{ fontSize: 13, color: "#6B7280" }}>SAR 210.97</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: 13, color: "#6B7280" }}>VAT</span>
              <span style={{ fontSize: 13, color: "#6B7280" }}>SAR 10.00</span>
            </div>
            <div className="flex justify-between pt-2" style={{ borderTop: "1px solid #F0F0F0" }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#1C1C1E" }}>Grand Total</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: "hsl(var(--primary))" }}>SAR 220.97</span>
            </div>
          </div>
        </div>

      </div>

      {/* FIXED BOTTOM BAR */}
      <div
        className="absolute bottom-0 left-0 right-0 px-4 pt-3 pb-6 flex items-center justify-between"
        style={{ background: "white", boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" }}
      >
        <div>
          <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>Total Amount</p>
          <p style={{ fontSize: 17, fontWeight: 700, color: "hsl(var(--primary))", margin: 0 }}>SAR 220.97</p>
        </div>
        <button
          onClick={handleCheckout}
          className="flex items-center justify-center rounded-2xl"
          style={{ background: "hsl(var(--primary))", color: "white", fontSize: 15, fontWeight: 600, paddingLeft: 44, paddingRight: 44, height: 50 }}
        >
          Checkout
        </button>
      </div>

    </div>
  );
}
