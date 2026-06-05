import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Search, X } from "lucide-react";
import GoogleMapPicker, { LatLng } from "../../components/GoogleMapPicker";

const G = "#00B887";

export default function AddressMapSelect() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [pos, setPos] = useState<LatLng>({ lat: 24.7136, lng: 46.6753 });
  const [address, setAddress] = useState("8419 King Fahd Rd, Al Muruj, Riyadh, 12");

  const confirm = () => {
    sessionStorage.setItem(
      "pendingAddress",
      JSON.stringify({ ...pos, address })
    );
    navigate("/delivery-address/form");
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Search bar header */}
      <div className="px-4 pt-12 pb-3 bg-white z-10 flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0"
        >
          <ChevronLeft size={20} className="text-gray-700" />
        </button>
        <div
          className="flex-1 flex items-center gap-2 px-3 py-2 rounded-full bg-white"
          style={{ border: `1.5px solid ${query ? G : "#E5E7EB"}` }}
        >
          <Search size={16} className="text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for your location"
            className="flex-1 bg-transparent outline-none text-[13px]"
          />
          {query && (
            <button onClick={() => setQuery("")}>
              <X size={16} className="text-gray-400" />
            </button>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <GoogleMapPicker
          value={pos}
          onChange={(p, addr) => {
            setPos(p);
            if (addr) setAddress(addr);
          }}
          markerLabel="Your order will be delivered here"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Bottom card */}
      <div className="bg-white px-5 pt-4 pb-6" style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" }}>
        <div className="mb-3">
          <p className="text-[11px] text-gray-500 mb-0.5">Location details:</p>
          <p className="text-[13px] font-semibold text-gray-800">{address}</p>
        </div>
        <button
          onClick={confirm}
          className="w-full rounded-full py-3.5 text-white font-bold text-[14px]"
          style={{ background: G, boxShadow: "0 6px 16px rgba(0,184,135,0.3)" }}
        >
          Confirm Address
        </button>
      </div>
    </div>
  );
}
