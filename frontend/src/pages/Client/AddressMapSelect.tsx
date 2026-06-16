import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Search, X, MapPin } from "lucide-react";
import GoogleMapPicker, { LatLng, loadGoogleMaps } from "../../components/GoogleMapPicker";
import AddressDetails from "./AddressDetails";



declare global {
  interface Window {
    google: any;
  }
}

interface Suggestion {
  placeId: string;
  primary: string;
  secondary: string;
}

export default function AddressMapSelect() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [pos, setPos] = useState<LatLng>({ lat: 24.7136, lng: 46.6753 });
  const [address, setAddress] = useState("8419 King Fahd Rd, Al Muruj, Riyadh, 12");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const sessionTokenRef = useRef<any>(null);
  const debounceRef = useRef<any>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          const newPos = { lat: coords.latitude, lng: coords.longitude };
          setPos(newPos);
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`
            );
            if (response.ok) {
              const data = await response.json();
              if (data && data.display_name) {
                setAddress(data.display_name);
              } else {
                const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || "Current location";
                const area = data.address?.road || data.address?.suburb || data.address?.neighbourhood;
                setAddress(area ? `${city}, ${area}` : city);
              }
            }
          } catch (e) {
            console.error("Reverse geocoding error", e);
            setAddress(`${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`);
          }
        },
        (error) => {
          console.warn("Geolocation error in map select", error);
        },
        { timeout: 8000, enableHighAccuracy: true }
      );
    }
  }, []);

  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      setSuggestions([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        // Ensure the Maps script is loaded before using importLibrary
        await loadGoogleMaps();
        if (!window.google?.maps?.importLibrary) return;
        const { AutocompleteSuggestion, AutocompleteSessionToken } =
          await window.google.maps.importLibrary("places");
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new AutocompleteSessionToken();
        }
        const { suggestions: result } =
          await AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: query,
            sessionToken: sessionTokenRef.current,
          });
        const mapped: Suggestion[] = (result || [])
          .map((s: any) => {
            const p = s.placePrediction;
            if (!p) return null;
            return {
              placeId: p.placeId,
              primary: p.structuredFormat?.mainText?.text || p.text?.text || "",
              secondary: p.structuredFormat?.secondaryText?.text || "",
            };
          })
          .filter(Boolean);
        setSuggestions(mapped);
        setShowSuggestions(true);
      } catch (e) {
        console.error("Autocomplete error", e);
      }
    }, 250);
    return () => debounceRef.current && clearTimeout(debounceRef.current);
  }, [query]);

  const selectSuggestion = async (s: Suggestion) => {
    setQuery(s.primary);
    setShowSuggestions(false);
    sessionTokenRef.current = null;
    try {
      await loadGoogleMaps();
      const { Place } = await window.google.maps.importLibrary("places");
      const place = new Place({ id: s.placeId });
      await place.fetchFields({ fields: ["location", "formattedAddress"] });
      if (place.location) {
        setPos({ lat: place.location.lat(), lng: place.location.lng() });
        setAddress(place.formattedAddress || s.primary);
      }
    } catch (e) {
      console.error("Place details error", e);
    }
  };
  

  const confirm = () => {
    sessionStorage.setItem("pendingAddress", JSON.stringify({ ...pos, address }));
    setDetailsOpen(true);
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Search bar header */}
      <div className="px-4 pt-12 pb-3 bg-white z-20 flex items-center gap-2 relative">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0"
        >
          <ChevronLeft size={20} className="text-gray-700" />
        </button>
        <div className="flex-1 relative">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-white"
            style={{ border: `1.5px solid ${query ? "hsl(var(--primary))" : "#E5E7EB"}` }}
          >
            <Search size={16} className="text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => suggestions.length && setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              placeholder="Search for your location"
              className="flex-1 bg-transparent outline-none text-[13px]"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setSuggestions([]);
                  setShowSuggestions(false);
                }}
              >
                <X size={16} className="text-gray-400" />
              </button>
            )}
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <div
              className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl overflow-hidden z-30 max-h-80 overflow-y-auto"
              style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
            >
              {suggestions.map((s) => (
                <button
                  key={s.placeId}
                  onClick={() => selectSuggestion(s)}
                  className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 text-left border-b border-gray-50 last:border-0"
                >
                  <MapPin size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-gray-800 truncate">{s.primary}</p>
                    {s.secondary && (
                      <p className="text-[11px] text-gray-500 truncate">{s.secondary}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>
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
          style={{ background: "hsl(var(--primary))", boxShadow: "0 6px 16px rgba(0,184,135,0.3)" }}
        >
          Confirm Address
        </button>
      </div>
      {detailsOpen && (
        <AddressDetails
          onClose={() => {
            setDetailsOpen(false);
            navigate(-1);
          }}
        />
      )}
    </div>
  );
}
