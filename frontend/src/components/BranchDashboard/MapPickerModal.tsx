import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Loader2, MapPin, Navigation, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Fix leaflet default icon URLs broken by Vite bundling
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface MapPickerModalProps {
  open: boolean;
  onClose: () => void;
  /** Called when user confirms a location. Null in read-only mode where you just view. */
  onConfirm?: (lat: number, lng: number) => void;
  initialLat?: number | null;
  initialLng?: number | null;
  /** When true the user can only view, not pick a new location */
  readOnly?: boolean;
  title?: string;
}

const DEFAULT_LAT = 24.8607;   // Karachi default
const DEFAULT_LNG = 67.0011;

const MapPickerModal = ({
  open,
  onClose,
  onConfirm,
  initialLat,
  initialLng,
  readOnly = false,
  title = "Pick Location",
}: MapPickerModalProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const [pickedLat, setPickedLat] = useState<number | null>(null);
  const [pickedLng, setPickedLng] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState<string | null>(null);

  // ── initialise map when modal opens ─────────────────────────────────────
  useEffect(() => {
    if (!open) return;

    // slight delay so the DOM node is rendered
    const timer = setTimeout(() => {
      if (!mapRef.current) return;
      if (mapInstanceRef.current) return; // already mounted

      const startLat = initialLat ?? DEFAULT_LAT;
      const startLng = initialLng ?? DEFAULT_LNG;

      const map = L.map(mapRef.current, { zoomControl: true }).setView(
        [startLat, startLng],
        initialLat ? 15 : 12
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      // Show existing marker if we have coords
      if (initialLat && initialLng) {
        const m = L.marker([initialLat, initialLng], { draggable: !readOnly }).addTo(map);
        if (!readOnly) {
          m.on("dragend", () => {
            const pos = m.getLatLng();
            setPickedLat(pos.lat);
            setPickedLng(pos.lng);
          });
        }
        markerRef.current = m;
        setPickedLat(initialLat);
        setPickedLng(initialLng);
      }

      // Click to place / move marker (pick mode only)
      if (!readOnly) {
        map.on("click", (e: L.LeafletMouseEvent) => {
          const { lat, lng } = e.latlng;
          setPickedLat(lat);
          setPickedLng(lng);

          if (markerRef.current) {
            markerRef.current.setLatLng([lat, lng]);
          } else {
            const m = L.marker([lat, lng], { draggable: true }).addTo(map);
            m.on("dragend", () => {
              const pos = m.getLatLng();
              setPickedLat(pos.lat);
              setPickedLng(pos.lng);
            });
            markerRef.current = m;
          }
        });
      }

      mapInstanceRef.current = map;

      // Auto-geolocate on open if no initial coords
      if (!initialLat && !readOnly) {
        autoLocate(map);
      }
    }, 80);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // ── cleanup when closed ──────────────────────────────────────────────────
  useEffect(() => {
    if (!open) {
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
      setPickedLat(null);
      setPickedLng(null);
      setLocateError(null);
    }
  }, [open]);

  // ── geolocation helper ───────────────────────────────────────────────────
  const autoLocate = (map?: L.Map) => {
    const m = map ?? mapInstanceRef.current;
    if (!m) return;
    setLocating(true);
    setLocateError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        m.setView([lat, lng], 16);
        setPickedLat(lat);
        setPickedLng(lng);

        if (markerRef.current) {
          markerRef.current.setLatLng([lat, lng]);
        } else {
          const mk = L.marker([lat, lng], { draggable: true }).addTo(m);
          mk.on("dragend", () => {
            const p = mk.getLatLng();
            setPickedLat(p.lat);
            setPickedLng(p.lng);
          });
          markerRef.current = mk;
        }
        setLocating(false);
      },
      (err) => {
        setLocateError(
          err.code === 1
            ? "Location permission denied. Click on the map to pick manually."
            : "Could not get location. Click on the map to pick manually."
        );
        setLocating(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  if (!open) return null;

  const hasLocation = pickedLat !== null && pickedLng !== null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.55)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden flex flex-col"
           style={{ maxHeight: "90vh" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-[#1a6b4a]" />
            <span className="font-semibold text-foreground">{title}</span>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Map */}
        <div className="relative flex-1" style={{ minHeight: 380 }}>
          <div ref={mapRef} style={{ width: "100%", height: "100%", minHeight: 380 }} />

          {/* Coords overlay */}
          {hasLocation && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[1000]
                            bg-white/90 backdrop-blur-sm border border-border rounded-full
                            px-4 py-1.5 text-xs font-mono text-foreground shadow flex items-center gap-2">
              <MapPin size={12} className="text-[#1a6b4a]" />
              {pickedLat!.toFixed(6)}, {pickedLng!.toFixed(6)}
            </div>
          )}

          {/* Locate spinner overlay */}
          {locating && (
            <div className="absolute inset-0 z-[999] flex items-center justify-center bg-white/50">
              <Loader2 size={32} className="animate-spin text-[#1a6b4a]" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border bg-gray-50 space-y-2">
          {locateError && (
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              {locateError}
            </p>
          )}

          <div className="flex items-center justify-between gap-3">
            {!readOnly && (
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-[#1a6b4a] border-[#1a6b4a] hover:bg-[#1a6b4a]/5"
                onClick={() => autoLocate()}
                disabled={locating}
              >
                {locating
                  ? <Loader2 size={14} className="animate-spin" />
                  : <Navigation size={14} />}
                Auto-locate me
              </Button>
            )}

            <div className="flex gap-2 ml-auto">
              <Button variant="outline" size="sm" onClick={onClose}>
                {readOnly ? "Close" : "Cancel"}
              </Button>
              {!readOnly && onConfirm && (
                <Button
                  size="sm"
                  className="bg-[#1a6b4a] hover:bg-[#155a3e] text-white gap-1.5"
                  disabled={!hasLocation}
                  onClick={() => {
                    if (pickedLat !== null && pickedLng !== null) {
                      onConfirm(pickedLat, pickedLng);
                      onClose();
                    }
                  }}
                >
                  <CheckCircle2 size={14} />
                  Confirm Location
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPickerModal;
