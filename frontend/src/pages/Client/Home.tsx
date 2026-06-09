import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../../components/BottomNav";
import apiFetch from "../../api/apiClient";


import {
  ThermometerIcon,
  GlucoseIcon,
  HeartCheckIcon,
  VitaminIcon,
  MedicinePillIcon,
  UploadIllus,
  PharmacistIllus,
  EmergencyIllus,
  PinIcon,
  HeaderLocationPinIcon,
  ChevronDownIcon,
  OutlineHeartIcon,
  BellIcon,
  SearchIcon,
  MicrophoneIcon,
  SolidPinIcon,
  RatingStarIcon,
  MiniClockIcon,
  RedPinIcon,
  ScooterIllus,
} from "../../components/Icons";

const DEFAULT_CATS = [
  { id: 1, label: "Fever & Pain", bg: "#FDE8E8", Icon: ThermometerIcon },
  { id: 2, label: "Diabetes",     bg: "#DBEAFE", Icon: GlucoseIcon },
  { id: 3, label: "Heart Care",   bg: "#FFE4E9", Icon: HeartCheckIcon },
  { id: 4, label: "Vitamins",     bg: "#FEF9EC", Icon: VitaminIcon },
];

const EXPANDED_MEDICINE_ICON_POOL = [
  MedicinePillIcon,
  ThermometerIcon,
  VitaminIcon,
  HeartCheckIcon,
];

const EXPANDED_MEDICINE_BG_POOL = ["#DCFCE7", "#FDE8E8", "#FEF9EC", "#FFE4E9"];

const ACTIONS = [
  { label: "Upload\nPrescription", color: "#F59E0B", Illus: UploadIllus, bg: "#FFF8E8", path: "" },
  { label: "Consult\nPharmacist",  color: "#3B82F6", Illus: PharmacistIllus, bg: "#EFF6FF", path: "/consult" },
  { label: "Emergency\nContact",   color: "#EF4444", Illus: EmergencyIllus, bg: "#FFF0F0", path: "/emergency-contact" },
];

const LOCATION_CACHE_KEY = "client_location_label";
const CLIENT_COORDINATES_CACHE_KEY = "client_coordinates";

interface ReverseGeocodeResponse {
  address?: {
    city?: string;
    town?: string;
    village?: string;
    suburb?: string;
    neighbourhood?: string;
    road?: string;
    state?: string;
  };
}

interface ApiCategory {
  categoryId?: string;
  category_id?: string;
  id?: string;
  categoryName?: string;
  category_name?: string;
  name?: string;
  parentId?: string | null;
  parent_id?: string | null;
  categoryType?: string;
  category_type?: string;
  approvalStatus?: string;
  approval_status?: string;
  isActive?: boolean;
  is_active?: boolean;
  logoUrl?: string | null;
  logo_url?: string | null;
  iconUrl?: string | null;
  icon_url?: string | null;
  imageUrl?: string | null;
  image_url?: string | null;
  thumbnailUrl?: string | null;
  thumbnail_url?: string | null;
  categoryLogoUrl?: string | null;
  category_logo_url?: string | null;
  image?: string | null;
}

interface UiCategory {
  id: string;
  label: string;
  bg: string;
  Icon: () => JSX.Element;
  imageUrl: string | null;
}

interface NearbyPharmacy {
  id: string;
  name: string;
  distance: string;
  time: string;
  open: boolean;
  address: string;
}

const buildExpandedCategories = (allCategories: UiCategory[]) => {
  return allCategories.map((cat) => {
    if (cat.Icon !== MedicinePillIcon) {
      return cat;
    }

    const seed = cat.label
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const index = seed % EXPANDED_MEDICINE_ICON_POOL.length;

    return {
      ...cat,
      Icon: EXPANDED_MEDICINE_ICON_POOL[index],
      bg: EXPANDED_MEDICINE_BG_POOL[index],
    };
  });
};

const resolveCategoryVisual = (label: string, categoryType?: string) => {
  const normalized = label.toLowerCase();
  const normalizedType = (categoryType || "").toLowerCase();

  if (
    normalized.includes("prescription") ||
    normalized.includes("otc") ||
    normalized.includes("medical") ||
    normalized.includes("device") ||
    normalized.includes("surgical") ||
    normalized.includes("disposable") ||
    normalizedType.includes("medicine") ||
    normalized.includes("medicine") ||
    normalized.includes("medic") ||
    normalized.includes("drug") ||
    normalized.includes("tablet") ||
    normalized.includes("capsule")
  ) {
    return { bg: "#DCFCE7", Icon: MedicinePillIcon };
  }

  if (normalized.includes("fever") || normalized.includes("pain") || normalized.includes("analges")) {
    return { bg: "#FDE8E8", Icon: ThermometerIcon };
  }
  if (normalized.includes("diabet") || normalized.includes("sugar") || normalized.includes("glucose")) {
    return { bg: "#DBEAFE", Icon: GlucoseIcon };
  }
  if (normalized.includes("heart") || normalized.includes("card") || normalized.includes("bp") || normalized.includes("pressure")) {
    return { bg: "#FFE4E9", Icon: HeartCheckIcon };
  }
  if (normalized.includes("vitamin") || normalized.includes("supplement") || normalized.includes("nutrition")) {
    return { bg: "#FEF9EC", Icon: VitaminIcon };
  }
  if (normalized.includes("cold") || normalized.includes("flu") || normalized.includes("respir")) {
    return { bg: "#E0F2FE", Icon: ThermometerIcon };
  }
  if (normalized.includes("kid") || normalized.includes("baby") || normalized.includes("child")) {
    return { bg: "#F3E8FF", Icon: VitaminIcon };
  }
  if (normalized.includes("skin") || normalized.includes("derma") || normalized.includes("beauty")) {
    return { bg: "#FCE7F3", Icon: HeartCheckIcon };
  }

  const stableIndex = label
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0) % DEFAULT_CATS.length;
  const fallback = DEFAULT_CATS[stableIndex];
  return { bg: fallback.bg, Icon: fallback.Icon };
};

/* ═══════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════ */
export default function Home() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("home");
  const [deliveryLocation, setDeliveryLocation] = useState("Locating your address...");
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllNearbyPharmacies, setShowAllNearbyPharmacies] = useState(false);
  const [categories, setCategories] = useState<UiCategory[]>(
    DEFAULT_CATS.map((cat) => ({ ...cat, id: String(cat.id), imageUrl: null }))
  );
  const [clientCoordinates, setClientCoordinates] = useState<{ latitude: number; longitude: number } | null>(() => {
    const cached = localStorage.getItem(CLIENT_COORDINATES_CACHE_KEY);
    if (!cached) return null;
    try {
      return JSON.parse(cached);
    } catch {
      return null;
    }
  });
  const [nearbyPharmacies, setNearbyPharmacies] = useState<NearbyPharmacy[]>([]);

  useEffect(() => {
    let isMounted = true;

    const setLocation = (value: string) => {
      if (!isMounted) return;
      setDeliveryLocation(value);
    };

    const cachedLocation = localStorage.getItem(LOCATION_CACHE_KEY);
    if (cachedLocation) {
      setLocation(cachedLocation);
    }

    if (!navigator.geolocation) {
      if (!cachedLocation) {
        setLocation("Location unavailable");
      }
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`
          );

          if (!response.ok) {
            throw new Error("Reverse geocoding failed");
          }

          const data: ReverseGeocodeResponse = await response.json();
          const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || "Current location";
          const area = data.address?.road || data.address?.suburb || data.address?.neighbourhood;
          const label = area ? `${city}, ${area}` : city;

          const nextCoordinates = { latitude: coords.latitude, longitude: coords.longitude };
          setClientCoordinates(nextCoordinates);
          localStorage.setItem(CLIENT_COORDINATES_CACHE_KEY, JSON.stringify(nextCoordinates));
          setLocation(label);
          localStorage.setItem(LOCATION_CACHE_KEY, label);
        } catch {
          const fallback = `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`;
          const nextCoordinates = { latitude: coords.latitude, longitude: coords.longitude };
          setClientCoordinates(nextCoordinates);
          localStorage.setItem(CLIENT_COORDINATES_CACHE_KEY, JSON.stringify(nextCoordinates));
          setLocation(fallback);
          localStorage.setItem(LOCATION_CACHE_KEY, fallback);
        }
      },
      () => {
        if (!cachedLocation) {
          setLocation("Enable location to personalize delivery");
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const loadCategories = async () => {
      try {
        const res = await apiFetch("/api/v1/categories/all");
        if (!res.ok) {
          if (active) {
            retryTimer = setTimeout(loadCategories, 8000);
          }
          return;
        }

        const payload: ApiCategory[] = await res.json();
        if (!Array.isArray(payload)) return;

        const parsed = payload
          .filter((cat) => {
            const parentId = cat.parentId ?? cat.parent_id;
            const approvalStatus = cat.approvalStatus ?? cat.approval_status;
            const isActive = cat.isActive ?? cat.is_active;
            const categoryType = cat.categoryType ?? cat.category_type;
            const label = (cat.categoryName || cat.category_name || cat.name || "").trim();

            const isRoot = parentId === null || parentId === undefined || parentId === "";
            const isApproved = !approvalStatus || approvalStatus === "APPROVED";
            const isActiveCat = isActive !== false;
            const type = (categoryType || "").toUpperCase();
            const isDisplayType = !type || type === "PRODUCT" || type === "MEDICINE";
            return isRoot && isApproved && isActiveCat && isDisplayType && !!label;
          })
          .map((cat) => {
            const label = (cat.categoryName || cat.category_name || cat.name || "").trim();
            const categoryType = cat.categoryType ?? cat.category_type;
            const visual = resolveCategoryVisual(label, categoryType);
            const imageUrl =
              cat.logoUrl ||
              cat.logo_url ||
              cat.iconUrl ||
              cat.icon_url ||
              cat.imageUrl ||
              cat.image_url ||
              cat.thumbnailUrl ||
              cat.thumbnail_url ||
              cat.categoryLogoUrl ||
              cat.category_logo_url ||
              cat.image ||
              null;

            return {
              id: String(cat.categoryId || cat.category_id || cat.id || label),
              label,
              bg: visual.bg,
              Icon: visual.Icon,
              imageUrl,
            };
          });

        if (active && parsed.length > 0) {
          setCategories(parsed);
        } else if (active) {
          retryTimer = setTimeout(loadCategories, 8000);
        }
      } catch {
        // Keep local fallback categories when API fails and retry in background.
        if (active) {
          retryTimer = setTimeout(loadCategories, 8000);
        }
      }
    };

    loadCategories();

    return () => {
      active = false;
      if (retryTimer) {
        clearTimeout(retryTimer);
      }
    };
  }, []);

  useEffect(() => {
    let active = true;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const loadNearbyBranches = async () => {
      if (!clientCoordinates) {
        return;
      }

      try {
        const limit = showAllNearbyPharmacies ? 10 : 3;
        const query = new URLSearchParams({
          latitude: String(clientCoordinates.latitude),
          longitude: String(clientCoordinates.longitude),
          limit: String(limit),
        });
        const res = await apiFetch(`/api/v1/branches/nearby?${query.toString()}`);
        if (!res.ok) {
          if (active) {
            retryTimer = setTimeout(loadNearbyBranches, 8000);
          }
          return;
        }

        const payload = await res.json();
        if (!Array.isArray(payload)) {
          if (active) {
            retryTimer = setTimeout(loadNearbyBranches, 8000);
          }
          return;
        }

        const mapped = payload.map((branch, index) => {
          const distanceKm = branch.distanceKm ?? branch.distance_km;
          const etaMinutes = branch.etaMinutes ?? branch.eta_minutes;
          const status = branch.status || branch.branch_status || "";

          return {
            id: String(branch.branchId || branch.branch_id || branch.id || branch.email || `branch-${index}`),
            name: branch.branchName || branch.branch_name || branch.email || "Unknown Branch",
            distance: distanceKm != null ? `${Number(distanceKm).toFixed(1)} km` : "Nearby",
            time: etaMinutes != null ? `${etaMinutes} min` : "15 min",
            open: String(status).toLowerCase() === "active",
            address: [branch.address, branch.city].filter(Boolean).join(", "),
          };
        });

        if (active) {
          setNearbyPharmacies(mapped);
        }
      } catch {
        if (active) {
          retryTimer = setTimeout(loadNearbyBranches, 8000);
        }
      }
    };

    loadNearbyBranches();

    return () => {
      active = false;
      if (retryTimer) {
        clearTimeout(retryTimer);
      }
    };
  }, [clientCoordinates, showAllNearbyPharmacies]);

  const handleNavigate = (category: string) => {
    navigate(`/products/${encodeURIComponent(category)}`);
  };

  const normalizedCategories = useMemo(() => buildExpandedCategories(categories), [categories]);
  const visibleCategories = showAllCategories ? normalizedCategories : normalizedCategories.slice(0, 4);

  return (
    <div
      className="relative flex flex-col"
      style={{ height: "844px", background: "#F7F8FA", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* STATUS BAR */}
      <div
        className="flex justify-between items-center px-7 pt-4 pb-1 text-white text-[12px] font-semibold"
        style={{ background: "hsl(var(--primary))" }}
      >
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="white">
            <rect x="0" y="8" width="3" height="4" rx="0.5" />
            <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
            <rect x="9" y="2" width="3" height="10" rx="0.5" />
            <rect x="13.5" y="0" width="3" height="12" rx="0.5" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 9.5l1.5 2.5h-3L8 9.5z" fill="white" />
            <path d="M4.5 7A5 5 0 0 1 11.5 7" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M2 4.5A8 8 0 0 1 14 4.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="white" strokeOpacity="0.5" />
            <rect x="2" y="2" width="18" height="9" rx="2" fill="white" />
            <path d="M24 4.5v4a2 2 0 0 0 0-4z" fill="white" fillOpacity="0.4" />
          </svg>
        </div>
      </div>

    {/* HEADER — rounded bottom corners, floats above white card */}
      <div className="px-5 pt-2 pb-10" style={{ background: "hsl(var(--primary))", borderBottomLeftRadius: 32, borderBottomRightRadius: 32, position: "relative", zIndex: 10 }}>
        {/* Location row */}
        <div className="flex justify-between items-center mb-3">
          <button
            onClick={() => navigate("/delivery-address")}
            className="flex items-center gap-1.5 text-white text-[12.5px]"
          >
            <HeaderLocationPinIcon />
            <span className="opacity-80">Deliver: Home - <span className="font-semibold text-white">{deliveryLocation}</span></span>
            <ChevronDownIcon />
          </button>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
              <OutlineHeartIcon />
            </button>
            <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center relative">
              <BellIcon />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-400 border border-white" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-white text-[22px] font-bold mb-3">What do you need?</h1>

        {/* Search bar */}
        <button
          type="button"
          onClick={() => navigate("/search")}
          className="w-full bg-white rounded-full flex items-center px-4 py-3 gap-3 text-left"
          style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}
        >
          <SearchIcon />
          <span className="flex-1 text-[13px] text-gray-400 select-none">Search medicine, brand, or category...</span>
          <MicrophoneIcon />
        </button>
      </div>

      {/* SCROLLABLE BODY — gray background */}
      <div className="flex-1 overflow-y-auto" style={{ background: "#F0F4F3", paddingBottom: "165px" }}>

        {/* ══ WHITE FULL-WIDTH CARD — slides behind the green header ══ */}
        <div
          style={{
            background: "white",
            borderRadius: 28,
            marginTop: -32,
            paddingBottom: 24,
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* ── CATEGORIES ── */}
          <div className="px-5 pt-14">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[16px] font-bold text-gray-900">Categories</span>
              <button
                type="button"
                onClick={() => setShowAllCategories((prev) => !prev)}
                className="text-[13px] font-semibold px-3 py-1 rounded-full"
                style={{ color: "hsl(var(--primary))", border: `1.5px solid hsl(var(--primary))` }}
              >
                {showAllCategories ? "Show Less" : "View All"}
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {visibleCategories.map((cat) => (
                <button key={cat.id} className="flex flex-col items-center gap-2" onClick={() => handleNavigate(cat.label)}>
                  <div
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: 72,
                      height: 72,
                      background: cat.bg,
                    }}
                  >
                    <cat.Icon />
                  </div>
                  {/* Text label in white rounded pill with subtle border */}
                  <span
                    className="text-[12px] text-gray-800 font-medium text-center bg-white px-3 py-1 rounded-full whitespace-nowrap"
                    style={{ border: "1px solid #E5E7EB" }}
                  >
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>

          </div>


          {/* ── QUICK ACTIONS ── */}
          <div className="px-5 pt-6">
            <span className="text-[16px] font-bold text-gray-900 block mb-4">Quick Actions</span>
            <div className="flex gap-3">
              {ACTIONS.map((a) => (
                <button
                  key={a.label}
                  onClick={() => a.path && navigate(a.path)}
                  className="flex-1 flex flex-col items-center py-2"
                >
                  <div
                    className="rounded-full flex items-center justify-center mb-2.5"
                    style={{
                      width: 72,
                      height: 72,
                      background: a.bg,
                      boxShadow: "0 4px 16px rgba(0,0,0,0.07)",
                    }}
                  >
                    <a.Illus />
                  </div>
                  <span
                    className="text-[11.5px] font-semibold text-center leading-snug whitespace-pre-line"
                    style={{ color: a.color }}
                  >
                    {a.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* ══ END WHITE CARD ══ */}

        {/* ── NEARBY PHARMACIES ── */}
        <div className="px-5 pt-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[16px] font-bold text-gray-900">Nearby Pharmacies</span>
            <button
              type="button"
              onClick={() => setShowAllNearbyPharmacies((prev) => !prev)}
              className="text-[13px] font-semibold px-3 py-1 rounded-full"
              style={{ color: "hsl(var(--primary))", border: `1.5px solid hsl(var(--primary))` }}
            >
              {showAllNearbyPharmacies ? "Show Less" : "View All"}
            </button>
          </div>
          <div className="flex flex-col gap-2.5">
            {nearbyPharmacies.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl px-4 py-3 flex items-center gap-3"
                style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #F3F4F6" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: `hsl(var(--primary) / 0.08)` }}
                >
                  <PinIcon />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-gray-800 truncate">{p.name}</span>
                    <span
                      className="text-[11px] font-bold px-2.5 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        background: p.open ? "#D1FAE5" : "#FEE2E2",
                        color: p.open ? "#059669" : "#DC2626",
                      }}
                    >
                      {p.open ? "Open" : "Closed"}
                    </span>
                  </div>
                  {p.address && <p className="text-[11px] text-gray-400 mt-1 truncate">{p.address}</p>}
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-0.5">
                      <SolidPinIcon />
                      <span className="text-[11px] text-gray-500">{p.distance}</span>
                    </div>
                    <span className="text-gray-300">·</span>
                    <MiniClockIcon />
                    <span className="text-[11px] text-gray-500">{p.time}</span>
                  </div>
                </div>
              </div>
            ))}
            {nearbyPharmacies.length === 0 && (
              <div
                className="bg-white rounded-2xl px-4 py-5 text-center"
                style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.06)", border: "1px solid #F3F4F6" }}
              >
                <p className="text-[13px] font-semibold text-gray-700">No nearby pharmacies found</p>
                <p className="text-[11px] text-gray-400 mt-1">Enable location or add branch coordinates to see nearest pharmacies.</p>
              </div>
            )}
          </div>
        </div>

        {/* ── EXPRESS DELIVERY ── */}
        <div className="px-4 pt-4 pb-4">
          {/* Horizontally scrollable row — Express Delivery + teaser of next card */}
          <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>

            {/* Express Delivery card — light blue */}
            <div
              className="flex-shrink-0 rounded-3xl overflow-hidden flex items-end justify-between relative"
              style={{ background: "#D6EEF8", width: 300, height: 120, padding: "16px 0 0 16px" }}
            >
              {/* text */}
              <div className="z-10 pb-4">
                <p className="text-gray-800 font-bold text-[15px] leading-tight">
                  Express Delivery&nbsp;
                  <span className="font-bold">(2 hrs)</span>
                </p>
                <p className="text-gray-500 text-[12px] mt-0.5">On orders over SAR 200</p>
              </div>

              {/* scooter + rider illustration */}
              <div className="absolute right-0 bottom-0">
                <ScooterIllus />
              </div>

              {/* red pin */}
              <div className="absolute bottom-3 right-24 z-20">
                <RedPinIcon />
              </div>
            </div>

            {/* Teaser: "Open" / wallet card (orange, partially visible) */}
            <div
              className="flex-shrink-0 rounded-3xl flex flex-col justify-center px-4"
              style={{ background: "#F97316", width: 130, height: 120 }}
            >
              <span className="text-white font-bold text-[15px] mb-1">Open</span>
              <span className="text-white text-[11px] opacity-80 leading-tight">Create fast orders<br />with your balance</span>
            </div>
          </div>
        </div>

      </div>{/* end scroll */}

      {/* BOTTOM NAV — floating white pill */}
      {/* <ActiveOrderBanner fixed={false} /> */}
      <BottomNav 
        activeTab={tab} 
        onChange={(t) => {
          if (t === "cart") return navigate("/cart");
          if (t === "orders") return navigate("/orders");
          if (t === "profile") return navigate("/profile");
          if (t === "health") return navigate("/health");
          setTab(t);
        }} 
        cartBadge={2}
        bgColor="#F0F4F3"
        fixed={false}
      />
    </div>
  );
}
