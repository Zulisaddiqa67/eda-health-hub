import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  VisaIcon,
  MastercardIcon,
  ApplePayIcon,
  StripeIcon,
  LargeBackArrowIcon,
  AddressPinIcon,
  SmallPlusIcon,
  CheckboxCheckIcon
} from "../../components/Icons";
import DeliveryAddress from "./DeliveryAddress";
import apiFetch from "../../api/apiClient";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

interface Props {
  onBack?: () => void;
}

const PAYMENT_METHODS = [
  { id: 1, Icon: VisaIcon,       label: "Visa ending in 1234",         expiry: "06/2028" },
  { id: 2, Icon: MastercardIcon, label: "Mastercard ending in 1234",   expiry: "06/2028" },
  { id: 3, Icon: ApplePayIcon,   label: "Visa ending in 1234",         expiry: "06/2028" },
  { id: 4, Icon: StripeIcon,     label: "Stripe (Visa ending 1234)",   expiry: "06/2028" },
];

export default function PaymentMethod({ onBack }: Props) {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();
  const handleBack = onBack ?? (() => navigate(-1));
  const [selected, setSelected] = useState(1);
  const [addressOpen, setAddressOpen] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("Locating your address...");

  const loadAddress = async () => {
    // 1. Try selected address in localStorage
    const storedSelected = localStorage.getItem("selected_delivery_address");
    if (storedSelected) {
      try {
        const parsed = JSON.parse(storedSelected);
        if (parsed && parsed.address) {
          setDeliveryAddress(parsed.address);
          return;
        }
      } catch {}
    }

    // 2. Fallback: fetch from database
    try {
      const res = await apiFetch("/api/v1/addresses");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const first = data[0];
          const parts = [];
          if (first.building) parts.push(`Building ${first.building}`);
          if (first.floor) parts.push(`Floor ${first.floor}`);
          if (first.apt) parts.push(`Apt ${first.apt}`);
          if (first.street) parts.push(first.street);
          if (first.area) parts.push(first.area);
          if (first.city) parts.push(first.city);
          const addressStr = parts.filter(Boolean).join(", ");
          setDeliveryAddress(addressStr);
          return;
        }
      }
    } catch {}

    // 3. Fallback: geolocation
    const cached = localStorage.getItem("client_location_label");
    if (cached) {
      setDeliveryAddress(cached);
    } else {
      setDeliveryAddress("No address selected");
    }
  };

  useEffect(() => {
    loadAddress();

    const handleAddressChanged = () => {
      loadAddress();
    };
    window.addEventListener("address_changed", handleAddressChanged);
    return () => {
      window.removeEventListener("address_changed", handleAddressChanged);
    };
  }, []);

  const handlePlaceOrder = () => {
    const selectedMethod = PAYMENT_METHODS.find((m) => m.id === selected);
    const orderNumber = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;

    // Prepare items list for pharma_orders
    const itemsList = cartItems.map((item) => ({
      id: String(item.id),
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      requiresPrescription: !!item.requiresPrescription
    }));

    const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Save to pharma_orders array in local storage
    const savedOrdersStr = localStorage.getItem("pharma_orders");
    const existingOrders = savedOrdersStr ? JSON.parse(savedOrdersStr) : [];
    
    const newOrder = {
      id: orderNumber,
      customerName: user?.fullName || "Guest User",
      customerPhone: user?.email || "+225 07 01 02 03",
      status: "New",
      timestamp: new Date().toISOString(),
      elapsedTime: "Just now",
      totalAmount: totalAmount,
      address: deliveryAddress,
      items: itemsList,
      prescriptionUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80"
    };

    localStorage.setItem("pharma_orders", JSON.stringify([newOrder, ...existingOrders]));

    // Dispatch storage event so dashboard contexts update immediately
    window.dispatchEvent(new Event("storage"));

    // Clear cart items
    clearCart();

    navigate("/order-success", {
      state: {
        orderNumber: orderNumber,
        paymentMethod: selectedMethod ? selectedMethod.label : "Payment Card",
        address: deliveryAddress,
        eta: "30-45 minutes",
        itemsCount: itemsList.length,
        subtotal: totalAmount,
        total: totalAmount + 8.00 // base delivery fee
      }
    });
  };

  return (
    <div
      className="relative flex flex-col"
      style={{ width: "390px", height: "844px", background: "#F5F7FA", fontFamily: "'Inter', sans-serif", overflow: "hidden" }}
    >


      {/* STATUS BAR */}
      <div className="flex items-center justify-between px-6 pt-3 pb-1" style={{ background: "white" }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>9:41</span>
        <div className="flex items-center gap-1.5">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
            <rect x="0" y="3" width="3" height="9" rx="1" fill="#1C1C1E"/>
            <rect x="4.5" y="2" width="3" height="10" rx="1" fill="#1C1C1E"/>
            <rect x="9" y="0.5" width="3" height="11.5" rx="1" fill="#1C1C1E"/>
            <rect x="13.5" y="0" width="3" height="12" rx="1" fill="#1C1C1E" opacity="0.3"/>
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 2.4C10.4 2.4 12.6 3.4 14.1 5L15.5 3.5C13.6 1.3 10.9 0 8 0C5.1 0 2.4 1.3 0.5 3.5L1.9 5C3.4 3.4 5.6 2.4 8 2.4Z" fill="#1C1C1E"/>
            <path d="M8 5.6C9.6 5.6 11.1 6.3 12.1 7.4L13.5 5.9C12.1 4.4 10.2 3.5 8 3.5C5.8 3.5 3.9 4.4 2.5 5.9L3.9 7.4C4.9 6.3 6.4 5.6 8 5.6Z" fill="#1C1C1E"/>
            <circle cx="8" cy="10.5" r="1.5" fill="#1C1C1E"/>
          </svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="#1C1C1E" strokeOpacity="0.35"/>
            <rect x="2" y="2" width="16" height="8" rx="2" fill="#1C1C1E"/>
            <path d="M23 4.5v3a1.5 1.5 0 0 0 0-3z" fill="#1C1C1E" opacity="0.4"/>
          </svg>
        </div>
      </div>

      {/* HEADER */}
      <div className="flex items-center px-4 py-3" style={{ background: "white", borderBottom: "1px solid #F0F0F0" }}>
        <button onClick={handleBack} className="p-1 mr-2">
          <LargeBackArrowIcon />
        </button>
        <span style={{ fontSize: 17, fontWeight: 600, color: "#1C1C1E", flex: 1, textAlign: "center", marginRight: 32 }}>Payment Method</span>
      </div>

      {/* SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">

        {/* DELIVERY ADDRESS */}
        <div className="mx-4 mt-4 px-4 py-3 rounded-2xl bg-white flex items-center justify-between" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex items-center justify-center w-9 h-9 rounded-full flex-shrink-0" style={{ background: "#E8F8F3" }}>
              <AddressPinIcon />
            </div>
            <div className="min-w-0 flex-1">
              <p style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1E", margin: 0 }}>Delivery Address</p>
              <p className="truncate" style={{ fontSize: 12, color: "#9CA3AF", margin: 0 }} title={deliveryAddress}>{deliveryAddress}</p>
            </div>
          </div>
          <button onClick={() => setAddressOpen(true)} className="ml-2 flex-shrink-0" style={{ fontSize: 13, fontWeight: 600, color: "hsl(var(--primary))" }}>Change</button>
        </div>

        {/* PAYMENT METHODS HEADER */}
        <div className="flex items-center justify-between px-4 mt-5 mb-3">
          <span style={{ fontSize: 15, fontWeight: 600, color: "#1C1C1E" }}>Payment methods</span>
          <button className="flex items-center gap-1.5">
            <div className="flex items-center justify-center w-5 h-5 rounded-full" style={{ background: "hsl(var(--primary))" }}>
              <SmallPlusIcon />
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, color: "hsl(var(--primary))" }}>Add payment method</span>
          </button>
        </div>

        {/* PAYMENT METHOD CARDS */}
        <div className="px-4 flex flex-col gap-3">
          {PAYMENT_METHODS.map((method) => {
            const isSelected = selected === method.id;
            return (
              <button
                key={method.id}
                onClick={() => setSelected(method.id)}
                className="w-full text-left rounded-2xl bg-white px-4 py-3 flex items-center justify-between"
                style={{
                  border: isSelected ? `2px solid hsl(var(--primary))` : "1.5px solid #E5E7EB",
                  boxShadow: isSelected ? "0 2px 12px rgba(0,184,135,0.10)" : "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                <div className="flex items-center gap-3">
                  <method.Icon />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#1C1C1E", margin: 0 }}>{method.label}</p>
                    <p style={{ fontSize: 12, color: "#9CA3AF", margin: "2px 0 4px" }}>Expiry {method.expiry}</p>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>Set as default</span>
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>|</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "hsl(var(--primary))" }}>Edit</span>
                    </div>
                  </div>
                </div>
                {/* Checkbox */}
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    border: isSelected ? `none` : "1.5px solid #D1D5DB",
                    background: isSelected ? "hsl(var(--primary))" : "white",
                    flexShrink: 0,
                  }}
                >
                  {isSelected && <CheckboxCheckIcon />}
                </div>
              </button>
            );
          })}
        </div>

        {/* ORDER SUMMARY */}
        <div className="mx-4 mt-5 rounded-2xl bg-white px-4 py-4" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
          <div className="flex items-center justify-between mb-4">
            <span style={{ fontSize: 15, fontWeight: 600, color: "#1C1C1E" }}>Order summary</span>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "#E8F8F3" }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "hsl(var(--primary))" }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "hsl(var(--primary))" }}>3 Items</span>
            </div>
          </div>

          {/* Discount row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 13, color: "#6B7280" }}>Discount</span>
              <span
                className="px-2 py-0.5 rounded"
                style={{ fontSize: 11, fontWeight: 700, color: "hsl(var(--primary))", background: "#E8F8F3", letterSpacing: 0.5 }}
              >
                FRIENDS
              </span>
            </div>
            <span style={{ fontSize: 13, color: "#6B7280" }}>10% (SAR 13.90)</span>
          </div>

          {/* Express shipping */}
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontSize: 13, color: "#6B7280" }}>Express shipping</span>
            <span style={{ fontSize: 13, color: "#6B7280" }}>SAR 16.00</span>
          </div>

          {/* VAT */}
          <div className="flex items-center justify-between mb-4">
            <span style={{ fontSize: 13, color: "#6B7280" }}>VAT</span>
            <span style={{ fontSize: 13, color: "#6B7280" }}>SAR 18.22</span>
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: "#F0F0F0", marginBottom: 14 }} />

          {/* Total */}
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1C1C1E" }}>Total Incl. VAT</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: "hsl(var(--primary))" }}>SAR 184.97</span>
          </div>
        </div>

      </div>

      {/* FIXED BOTTOM BAR (Total + Place Order at bottom) */}
      <div
        className="absolute bottom-0 left-0 right-0 px-4 pt-3 pb-6 flex flex-col gap-2"
        style={{ background: "white", boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>Total Amount</p>
            <p style={{ fontSize: 17, fontWeight: 700, color: "hsl(var(--primary))", margin: 0 }}>SAR 184.97</p>
          </div>
          <button
            onClick={handlePlaceOrder}
            className="flex items-center justify-center rounded-2xl"
            style={{ background: "hsl(var(--primary))", color: "white", fontSize: 15, fontWeight: 600, paddingLeft: 36, paddingRight: 36, height: 50 }}
          >
            Place Order
          </button>
        </div>
      </div>

      {addressOpen && <DeliveryAddress onClose={() => setAddressOpen(false)} />}
    </div>
  );
}
