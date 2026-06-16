import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    google: any;
    __googleMapsInitCb?: () => void;
    __googleMapsLoading?: Promise<void>;
  }
}

const BROWSER_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || import.meta.env.VITE_GOOGLE_MAPS_BROWSER_KEY || import.meta.env.GOOGLE_MAPS_BROWSER_KEY) as string;
const TRACKING_ID = (import.meta.env.VITE_GOOGLE_MAPS_TRACKING_ID || import.meta.env.GOOGLE_MAPS_TRACKING_ID) as string;

console.log("Maps key loaded:", !!BROWSER_KEY, BROWSER_KEY?.slice(0, 8));

export function loadGoogleMaps(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.google?.maps) return Promise.resolve();
  if (window.__googleMapsLoading) return window.__googleMapsLoading;

  window.__googleMapsLoading = new Promise<void>((resolve, reject) => {
    window.__googleMapsInitCb = () => resolve();
    const script = document.createElement("script");
    // NOTE: Do NOT add `libraries=places` here — it loads the legacy Places
    // library which conflicts with the new AutocompleteSuggestion API that
    // AddressMapSelect uses via importLibrary("places").
    const params = new URLSearchParams({
      key: BROWSER_KEY || "",
      loading: "async",
      callback: "__googleMapsInitCb",
      ...(TRACKING_ID ? { channel: TRACKING_ID } : {}),
    });
    script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error("Failed to load Google Maps"));
    document.head.appendChild(script);
  });
  return window.__googleMapsLoading;
}

export interface LatLng {
  lat: number;
  lng: number;
}

export interface GoogleMapPickerProps {
  value?: LatLng;
  defaultCenter?: LatLng;
  zoom?: number;
  onChange?: (pos: LatLng, address?: string) => void;
  className?: string;
  style?: React.CSSProperties;
  markerLabel?: string;
}

const DEFAULT_CENTER: LatLng = { lat: 24.7136, lng: 46.6753 }; // Riyadh

export default function GoogleMapPicker({
  value,
  defaultCenter = DEFAULT_CENTER,
  zoom = 15,
  onChange,
  className,
  style,
  markerLabel,
}: GoogleMapPickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const geocoderRef = useRef<any>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const center = value || defaultCenter;
        const map = new window.google.maps.Map(containerRef.current, {
          center,
          zoom,
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
          gestureHandling: "greedy",
        });
        const marker = new window.google.maps.Marker({
          position: center,
          map,
          draggable: true,
        });
        geocoderRef.current = new window.google.maps.Geocoder();
        mapRef.current = map;
        markerRef.current = marker;

        const emit = (pos: LatLng) => {
          if (!onChange) return;
          geocoderRef.current?.geocode({ location: pos }, (results: any[], status: string) => {
            const addr = status === "OK" && results?.[0] ? results[0].formatted_address : undefined;
            onChange(pos, addr);
          });
        };

        marker.addListener("dragend", (e: any) => {
          const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
          map.panTo(pos);
          emit(pos);
        });
        map.addListener("click", (e: any) => {
          const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
          marker.setPosition(pos);
          map.panTo(pos);
          emit(pos);
        });
        setReady(true);
      })
      .catch((err) => setError(err.message));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready || !value || !mapRef.current || !markerRef.current) return;
    markerRef.current.setPosition(value);
    mapRef.current.panTo(value);
  }, [ready, value?.lat, value?.lng]);

  const useMyLocation = () => {
    if (!navigator.geolocation || !mapRef.current) return;
    navigator.geolocation.getCurrentPosition((p) => {
      const pos = { lat: p.coords.latitude, lng: p.coords.longitude };
      markerRef.current.setPosition(pos);
      mapRef.current.panTo(pos);
      mapRef.current.setZoom(16);
      geocoderRef.current?.geocode({ location: pos }, (results: any[], status: string) => {
        const addr = status === "OK" && results?.[0] ? results[0].formatted_address : undefined;
        onChange?.(pos, addr);
      });
    });
  };

  return (
    <div className={className} style={{ position: "relative", ...style }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
      {!ready && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500 text-sm">
          Loading map…
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-50 text-red-600 text-sm p-4 text-center">
          {error}
        </div>
      )}
      {markerLabel && ready && (
        <div className="absolute left-1/2 -translate-x-1/2 top-1/3 bg-white px-3 py-1.5 rounded-lg text-[11px] font-semibold shadow-md pointer-events-none">
          {markerLabel}
        </div>
      )}
      <button
        type="button"
        onClick={useMyLocation}
        className="absolute bottom-4 right-4 bg-white px-3 py-2 rounded-full shadow-md text-[12px] font-semibold flex items-center gap-1.5"
        style={{ color: "#00B887" }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
        Current location
      </button>
    </div>
  );
}
