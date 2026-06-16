import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, Home as HomeIcon, Briefcase, MapPin, Plus, MoreHorizontal } from "lucide-react";
import apiFetch from "../../api/apiClient";

interface SavedAddress {
  id: string;
  label: string;
  type: "home" | "work" | "other";
  isDefault?: boolean;
  address: string;
  latitude?: number;
  longitude?: number;
}

export default function DeliveryAddress({ onClose }: { onClose?: () => void } = {}) {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const close = () => (onClose ? onClose() : navigate(-1));

  const iconFor = (t: SavedAddress["type"]) =>
    t === "home" ? HomeIcon : t === "work" ? Briefcase : MapPin;

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await apiFetch("/api/v1/addresses");
        if (res.ok) {
          const data = await res.json();
          if (active && Array.isArray(data)) {
            const mapped: SavedAddress[] = data.map((a: any, idx: number) => {
              const parts = [];
              if (a.building) parts.push(`Building ${a.building}`);
              if (a.floor) parts.push(`Floor ${a.floor}`);
              if (a.apt) parts.push(`Apt ${a.apt}`);
              if (a.street) parts.push(a.street);
              if (a.area) parts.push(a.area);
              if (a.city) parts.push(a.city);
              const addressStr = parts.filter(Boolean).join(", ");

              return {
                id: a.id,
                label: a.label || (a.type === "home" ? "Home" : a.type === "work" ? "Work" : "Other"),
                type: a.type as "home" | "work" | "other",
                isDefault: idx === 0, // Designate the first address as default/primary
                address: addressStr,
                latitude: a.latitude,
                longitude: a.longitude,
              };
            });
            setAddresses(mapped);
            
            // Auto-select the previously saved/selected address, or default to the first
            if (mapped.length > 0) {
              let initialSelectedId = "";
              const storedSelected = localStorage.getItem("selected_delivery_address");
              if (storedSelected) {
                try {
                  const parsed = JSON.parse(storedSelected);
                  if (parsed && parsed.id && mapped.some((m) => m.id === parsed.id)) {
                    initialSelectedId = parsed.id;
                  }
                } catch {}
              }
              if (!initialSelectedId) {
                const defaultAddr = mapped.find((m) => m.isDefault) || mapped[0];
                initialSelectedId = defaultAddr.id;
              }
              setSelected(initialSelectedId);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load addresses", err);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const handleSelect = (addr: SavedAddress) => {
    setSelected(addr.id);
    // Persist selection for home page delivery label
    localStorage.setItem("selected_delivery_address", JSON.stringify(addr));
    localStorage.setItem("client_location_label", addr.address);
    // Dispatch a storage event or a custom event to alert Home.tsx to reload address
    window.dispatchEvent(new Event("address_changed"));
    close();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "rgba(0,0,0,0.45)", fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Tap-out overlay */}
      <button
        aria-label="Close"
        className="flex-1"
        onClick={close}
      />

      {/* Sheet */}
      <div
        className="bg-white rounded-t-3xl px-5 pt-5 pb-6"
        style={{ boxShadow: "0 -8px 24px rgba(0,0,0,0.12)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[17px] font-bold text-gray-900">Delivery Address</h2>
          <button
            onClick={close}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X size={18} className="text-gray-600" />
          </button>
        </div>

        <p className="text-[13px] text-gray-500 mb-4">Choose your delivery address</p>

        <div className="flex flex-col gap-3 mb-4 max-h-[300px] overflow-y-auto">
          {loading ? (
            <div className="text-center py-8 text-gray-500 text-[13px]">Loading addresses...</div>
          ) : addresses.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-[12px] bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              No saved addresses found. Add a new address to continue.
            </div>
          ) : (
            addresses.map((a) => {
              const Icon = iconFor(a.type);
              const active = selected === a.id;
              return (
                <button
                  key={a.id}
                  onClick={() => handleSelect(a)}
                  className="w-full text-left rounded-2xl p-3 flex items-start gap-3 transition-all"
                  style={{
                    border: active ? `1.5px solid hsl(var(--primary))` : "1px solid #E5E7EB",
                    background: active ? `hsl(var(--primary) / 0.03)` : "white",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `hsl(var(--primary) / 0.08)` }}
                  >
                    <Icon size={18} style={{ color: "hsl(var(--primary))" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[14px] font-bold text-gray-900">{a.label}</span>
                      {a.isDefault && (
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ background: `hsl(var(--primary) / 0.12)`, color: "hsl(var(--primary))" }}
                        >
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-gray-500 leading-snug">{a.address}</p>
                  </div>
                  <MoreHorizontal size={18} className="text-gray-400 flex-shrink-0" />
                </button>
              );
            })
          )}
        </div>

        <div
          className="rounded-xl px-3 py-2.5 mb-4 text-[11px] leading-snug"
          style={{ background: "#FEF9E7", color: "#92722A" }}
        >
          <span className="font-bold">Note:</span> Make sure the delivery address is accurate to ensure timely delivery of your medicines.
        </div>

        <button
          onClick={() => navigate("/delivery-address/map")}
          className="w-full rounded-full py-3.5 text-white font-bold text-[14px] flex items-center justify-center gap-2"
          style={{ background: "hsl(var(--primary))", boxShadow: "0 6px 16px rgba(0,184,135,0.3)" }}
        >
          <Plus size={18} />
          Add New Address
        </button>
      </div>
    </div>
  );
}
