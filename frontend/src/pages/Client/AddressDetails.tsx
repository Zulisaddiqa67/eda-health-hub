import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { X, Home as HomeIcon, Briefcase, MapPin } from "lucide-react";
import { State as StateLibrary, City as CityLibrary } from "country-state-city";
import apiFetch from "../../api/apiClient";

type AddressType = "home" | "work" | "other";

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

const SearchableSelect = ({
  label,
  value,
  onChange,
  onSelectOption,
  options,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  onSelectOption?: (name: string, code: string) => void;
  options: { name: string; code: string }[];
  placeholder?: string;
  required?: boolean;
}) => {
  const [search, setSearch] = useState(value || "");
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSearch(value || "");
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter((opt) =>
    opt.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative" ref={ref}>
      <label className="text-[12px] font-semibold text-gray-700 block mb-1.5">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          onChange(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-[13px] outline-none focus:border-[#00B887] bg-white"
      />
      {isOpen && filteredOptions.length > 0 && (
        <div
          className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl max-h-48 overflow-y-auto z-50 shadow-lg"
          style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
        >
          {filteredOptions.slice(0, 50).map((opt) => (
            <button
              key={opt.code + "-" + opt.name}
              type="button"
              onClick={() => {
                setSearch(opt.name);
                onChange(opt.name);
                if (onSelectOption) onSelectOption(opt.name, opt.code);
                setIsOpen(false);
              }}
              className="w-full px-4 py-2.5 text-left text-[13px] hover:bg-gray-50 text-gray-800 border-b border-gray-100 last:border-0"
            >
              {opt.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default function AddressDetails({ onClose }: { onClose?: () => void } = {}) {
  const navigate = useNavigate();
  const close = () => (onClose ? onClose() : navigate(-1));
  const [type, setType] = useState<AddressType>("home");
  const [loading, setLoading] = useState(false);
  const [states, setStates] = useState<{ name: string; code: string }[]>([]);
  const [cities, setCities] = useState<{ name: string; code: string }[]>([]);
  const [countryCode, setCountryCode] = useState<string>("SA");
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

        if (p.lat && p.lng) {
          // Detect country, state, city from current selected position coords
          fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${p.lat}&lon=${p.lng}`)
            .then((res) => res.json())
            .then((data) => {
              if (data && data.address) {
                const detectedCountry = (data.address.country_code || "SA").toUpperCase();
                setCountryCode(detectedCountry);

                const detectedState = data.address.state || "";
                const detectedCity = data.address.city || data.address.town || data.address.village || data.address.state || "";
                const detectedArea = data.address.suburb || data.address.neighbourhood || data.address.road || "";

                // Get state list for this country
                const countryStates = StateLibrary.getStatesOfCountry(detectedCountry).map((s) => ({
                  name: s.name,
                  code: s.isoCode,
                }));
                setStates(countryStates);

                // Find matching state from geocoding
                const matchedState = countryStates.find((s) =>
                  s.name.toLowerCase().includes(detectedState.toLowerCase()) ||
                  detectedState.toLowerCase().includes(s.name.toLowerCase())
                );

                const activeStateCode = matchedState ? matchedState.code : "";

                // Load cities
                let countryCities = [];
                if (activeStateCode) {
                  countryCities = CityLibrary.getCitiesOfState(detectedCountry, activeStateCode).map((c) => ({
                    name: c.name,
                    code: c.stateCode,
                  }));
                } else {
                  countryCities = CityLibrary.getCitiesOfCountry(detectedCountry).map((c) => ({
                    name: c.name,
                    code: c.stateCode,
                  }));
                }
                setCities(countryCities);

                setForm((f) => ({
                  ...f,
                  area: matchedState ? matchedState.name : detectedState || detectedArea,
                  city: detectedCity,
                }));
              }
            })
            .catch((err) => {
              console.error("Geocoding details fetch failed", err);
              // Fallback default SA
              fallbackSA();
            });
        } else {
          fallbackSA();
        }
      } catch (e) {
        fallbackSA();
      }
    } else {
      fallbackSA();
    }
  }, []);

  const fallbackSA = () => {
    setCountryCode("SA");
    const saSaudiStates = StateLibrary.getStatesOfCountry("SA").map((s) => ({
      name: s.name,
      code: s.isoCode,
    }));
    setStates(saSaudiStates);

    const saSaudiCities = CityLibrary.getCitiesOfCountry("SA").map((c) => ({
      name: c.name,
      code: c.stateCode,
    }));
    setCities(saSaudiCities);
  };

  const setField = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const handleStateSelect = (name: string, code: string) => {
    const filteredCities = CityLibrary.getCitiesOfState(countryCode, code).map((c) => ({
      name: c.name,
      code: c.stateCode,
    }));
    setCities(filteredCities);
    setField("city", ""); // Reset city when district/region changes
  };

  const save = async () => {
    if (loading) return;
    setLoading(true);

    let lat = "";
    let lng = "";
    const raw = sessionStorage.getItem("pendingAddress");
    if (raw) {
      try {
        const p = JSON.parse(raw);
        if (p.lat !== undefined && p.lng !== undefined) {
          lat = String(p.lat);
          lng = String(p.lng);
        }
      } catch {}
    }

    try {
      const response = await apiFetch("/api/v1/addresses", {
        method: "POST",
        body: JSON.stringify({
          type,
          label: form.label || null,
          street: form.street,
          building: form.building || null,
          floor: form.floor || null,
          apt: form.apt || null,
          area: form.area,
          city: form.city || null,
          latitude: lat || null,
          longitude: lng || null,
        }),
      });

      if (!response.ok) {
        let serverErrorMsg = "";
        try {
          const errData = await response.json();
          serverErrorMsg = errData.message || errData.error || "";
        } catch {}
        throw new Error(serverErrorMsg || "Failed to save address details");
      }

      sessionStorage.removeItem("pendingAddress");
      if (onClose) onClose();
      else navigate("/");
    } catch (err: any) {
      console.error("Save address error", err);
      alert(`Error saving address details: ${err.message || "Please try again."}`);
    } finally {
      setLoading(false);
    }
  };

  const types: { key: AddressType; label: string; Icon: any }[] = [
    { key: "home", label: "Home", Icon: HomeIcon },
    { key: "work", label: "Work", Icon: Briefcase },
    { key: "other", label: "Other", Icon: MapPin },
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "rgba(0,0,0,0.45)", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <button aria-label="Close" className="flex-1" onClick={close} />

      <div
        className="bg-white rounded-t-3xl px-5 pt-5 pb-40 overflow-y-auto"
        style={{ maxHeight: "85vh", boxShadow: "0 -8px 24px rgba(0,0,0,0.12)" }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[17px] font-bold text-gray-900">Address Details</h2>
          <button
            onClick={close}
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
          <SearchableSelect
            label="Area/District"
            required
            value={form.area}
            onChange={(v) => setField("area", v)}
            onSelectOption={handleStateSelect}
            options={states}
            placeholder="Search or type state/province, e.g., Riyadh"
          />
          <SearchableSelect
            label="City"
            required
            value={form.city}
            onChange={(v) => setField("city", v)}
            options={cities}
            placeholder="Search or type city, e.g., Riyadh"
          />
        </div>

        <button
          onClick={save}
          disabled={loading}
          className="w-full rounded-full py-3.5 text-white font-bold text-[14px] mt-5 opacity-90 disabled:opacity-50"
          style={{ background: "hsl(var(--primary))", boxShadow: "0 6px 16px rgba(0,184,135,0.3)" }}
        >
          {loading ? "Saving..." : "Save Address"}
        </button>
      </div>
    </div>
  );
}
