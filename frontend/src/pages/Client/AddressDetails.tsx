import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Home as HomeIcon, Briefcase, MapPin } from "lucide-react";


type AddressType = "home" | "work" | "other";

export default function AddressDetails({ onClose }: { onClose?: () => void } = {}) {
  const navigate = useNavigate();
  const close = () => (onClose ? onClose() : navigate(-1));
  const [type, setType] = useState<AddressType>("home");
  const [form, setForm] = useState({
    label: "",
    street: "",
    building: "",
    floor: "",
    apt: "",
    area: "",
    city: "",
  });

  useEffect(() => {
    const raw = sessionStorage.getItem("pendingAddress");
    if (raw) {
      try {
        const p = JSON.parse(raw);
        if (p.address) {
          setForm((f) => ({ ...f, street: p.address }));
        }
      } catch {}
    }
  }, []);

  const setField = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    sessionStorage.removeItem("pendingAddress");
    if (onClose) onClose();
    else navigate("/");
  };

  const types: { key: AddressType; label: string; Icon: any }[] = [
    { key: "home", label: "Home", Icon: HomeIcon },
    { key: "work", label: "Work", Icon: Briefcase },
    { key: "other", label: "Other", Icon: MapPin },
  ];

  const Field = ({
    label,
    value,
    onChange,
    placeholder,
    required,
  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
    required?: boolean;
  }) => (
    <div>
      <label className="text-[12px] font-semibold text-gray-700 block mb-1.5">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-[13px] outline-none focus:border-[#00B887] bg-white"
      />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "rgba(0,0,0,0.45)", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <button aria-label="Close" className="flex-1" onClick={() => navigate(-1)} />

      <div
        className="bg-white rounded-t-3xl px-5 pt-5 pb-6 overflow-y-auto"
        style={{ maxHeight: "85vh", boxShadow: "0 -8px 24px rgba(0,0,0,0.12)" }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[17px] font-bold text-gray-900">Address Details</h2>
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X size={18} className="text-gray-600" />
          </button>
        </div>

        <div className="mb-4">
          <p className="text-[12px] font-semibold text-gray-700 mb-2">Address Type</p>
          <div className="grid grid-cols-3 gap-2">
            {types.map(({ key, label, Icon }) => {
              const active = type === key;
              return (
                <button
                  key={key}
                  onClick={() => setType(key)}
                  className="flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all"
                  style={{
                    border: active ? `1.5px solid hsl(var(--primary))` : "1px solid #E5E7EB",
                    background: active ? `hsl(var(--primary))10` : "white",
                  }}
                >
                  <Icon size={18} style={{ color: active ? "hsl(var(--primary))" : "#6B7280" }} />
                  <span
                    className="text-[12px] font-semibold"
                    style={{ color: active ? "hsl(var(--primary))" : "#374151" }}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Field
            label="Label"
            required
            value={form.label}
            onChange={(v) => setField("label", v)}
            placeholder="e.g., Home, Office, Mom's place"
          />
          <Field
            label="Street Address"
            required
            value={form.street}
            onChange={(v) => setField("street", v)}
            placeholder="8419 King Fahd Road, Al Muruj"
          />
          <div className="grid grid-cols-3 gap-2">
            <Field label="Building" value={form.building} onChange={(v) => setField("building", v)} placeholder="No." />
            <Field label="Floor" value={form.floor} onChange={(v) => setField("floor", v)} placeholder="No." />
            <Field label="Apt" value={form.apt} onChange={(v) => setField("apt", v)} placeholder="No." />
          </div>
          <Field
            label="Area/District"
            required
            value={form.area}
            onChange={(v) => setField("area", v)}
            placeholder="e.g., Al Olaya"
          />
          <Field
            label="City"
            value={form.city}
            onChange={(v) => setField("city", v)}
            placeholder="e.g., Riyadh"
          />
        </div>

        <button
          onClick={save}
          className="w-full rounded-full py-3.5 text-white font-bold text-[14px] mt-5"
          style={{ background: "hsl(var(--primary))", boxShadow: "0 6px 16px rgba(0,184,135,0.3)" }}
        >
          Save Address
        </button>
      </div>
    </div>
  );
}
