import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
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
  MiniClockIcon,
  BlueBannerIcon,
  OrangeBannerIcon,
  HeartWhite,
  MarkerPinIcon,
  BubbleIconOrange,
  BubbleIconBlue,
  BubbleIconYellow,
  BubbleIconPurple,
  BubbleQuickBlueIcon,
  BubbleQuickRedIcon,
  BubbleQuickOrangeIcon,
  EmergencyNavIcon,
  DoctorNavIcon,
  PrescriptionNavIcon,
} from "../../components/Icons";
import DeliveryAddress from "./DeliveryAddress";
import scottyImg from "../../components/svg/dashboard/Banner/scotty.png";
import ActiveOrderBanner from "@/components/ActiveOrderBanner";

const DEFAULT_CATS = [
  { id: 1, label: "Fever & Pain", bg: BubbleIconOrange, Icon: ThermometerIcon },
  { id: 2, label: "Diabetes",     bg: BubbleIconBlue, Icon: GlucoseIcon },
  { id: 3, label: "Heart Care",   bg: BubbleIconOrange, Icon: HeartCheckIcon },
  { id: 4, label: "Vitamins",     bg: BubbleIconYellow, Icon: VitaminIcon },
];

// const EXPANDED_MEDICINE_ICON_POOL = [
//   MedicinePillIcon,
//   ThermometerIcon,
//   VitaminIcon,
//   HeartCheckIcon,
// ];

// const EXPANDED_MEDICINE_BG_POOL = ["#FDE8E8", "#FDE8E8", "#FEF9EC", "#FFE4E9"];

const ACTIONS = [
  { label: "Upload\nPrescription", color: "#F59E0B", Illus: PrescriptionNavIcon, bg: BubbleQuickOrangeIcon, path: "" },
  { label: "Consult\nPharmacist",  color: "#3B82F6", Illus: DoctorNavIcon, bg: BubbleQuickBlueIcon, path: "/consult" },
  { label: "Emergency\nContact",   color: "#EF4444", Illus: EmergencyNavIcon, bg: BubbleQuickRedIcon, path: "/emergency-contact" },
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
  icon?:string;
  background?:string;
}

interface UiCategory {
  id: string;
  label: string;
  bg: React.ComponentType<any>;
  Icon: () => JSX.Element;
  imageUrl: string | null;
}

interface NearbyPharmacy {
  id: string;
  branchId: string;
  name: string;
  distance: string;
  time: string;
  open: boolean;
  address: string;
  rating?: number;
}

// const buildExpandedCategories = (allCategories: UiCategory[]) => {
//   return allCategories.map((cat) => {
//     if (cat.Icon !== MedicinePillIcon) {
//       return cat;
//     }

//     const seed = cat.label
//       .split("")
//       .reduce((acc, char) => acc + char.charCodeAt(0), 0);
//     const index = seed % EXPANDED_MEDICINE_ICON_POOL.length;

//     return {
//       ...cat,
//       Icon: EXPANDED_MEDICINE_ICON_POOL[index],
//       bg: EXPANDED_MEDICINE_BG_POOL[index],
//     };
//   });
// };

const resolveCategoryVisual = (
  bgName?: string,
  iconName?: string
) => {
  // If explicit background or icon names are provided, map them to components.
  const mapBg = (name: string) => {
    switch (name) {
      case "bubbleIconBlue":
        return BubbleIconBlue;
      case "bubbleIconPurple":
        return BubbleIconPurple;
      case "bubbleIconOrange":
        return BubbleIconOrange;
      case "bubbleIconYellow":
        return BubbleIconYellow;
      default:
        // Fallback to default background component.
        return BubbleIconOrange;
    }
  };

  const mapIcon = (name: string) => {
    switch (name) {
      case "ThermometerIcon":
        return ThermometerIcon;
      case "GlucoseIcon":
        return GlucoseIcon;
      case "HeartCheckIcon":
        return HeartCheckIcon;
      case "VitaminIcon":
        return VitaminIcon;
      case "MedicinePillIcon":
        return MedicinePillIcon;
      default:
        // Fallback to a generic icon.
        return MedicinePillIcon;
    }
  };

  if (bgName) {
    const bgComponent = mapBg(bgName);
    const iconComponent = iconName ? mapIcon(iconName) : MedicinePillIcon;
    return { bg: bgComponent, Icon: iconComponent };
  }

  // // Existing heuristic based on label content.
  // const normalized = label.toLowerCase();
  // const normalizedType = (categoryType || "").toLowerCase();

  // if (
  //   normalized.includes("prescription") ||
  //   normalized.includes("otc") ||
  //   normalized.includes("medical") ||
  //   normalized.includes("device") ||
  //   normalized.includes("surgical") ||
  //   normalized.includes("disposable") ||
  //   normalizedType.includes("medicine") ||
  //   normalized.includes("medicine") ||
  //   normalized.includes("medic") ||
  //   normalized.includes("drug") ||
  //   normalized.includes("tablet") ||
  //   normalized.includes("capsule")
  // ) {
  //   return { bg: BlueBannerIcon, Icon: MedicinePillIcon };
  // }

  // if (normalized.includes("fever") || normalized.includes("pain") || normalized.includes("analges")) {
  //   return { bg: BlueBannerIcon, Icon: ThermometerIcon };
  // }
  // if (normalized.includes("diabet") || normalized.includes("sugar") || normalized.includes("glucose")) {
  //   return { bg: BlueBannerIcon, Icon: GlucoseIcon };
  // }
  // if (normalized.includes("heart") || normalized.includes("card") || normalized.includes("bp") || normalized.includes("pressure")) {
  //   return { bg: BlueBannerIcon, Icon: HeartCheckIcon };
  // }
  // if (normalized.includes("vitamin") || normalized.includes("supplement") || normalized.includes("nutrition")) {
  //   return { bg: BlueBannerIcon, Icon: VitaminIcon };
  // }
  // if (normalized.includes("cold") || normalized.includes("flu") || normalized.includes("respir")) {
  //   return { bg: BlueBannerIcon, Icon: ThermometerIcon };
  // }
  // if (normalized.includes("kid") || normalized.includes("baby") || normalized.includes("child")) {
  //   return { bg: BlueBannerIcon, Icon: VitaminIcon };
  // }
  // if (normalized.includes("skin") || normalized.includes("derma") || normalized.includes("beauty")) {
  //   return { bg: BlueBannerIcon, Icon: HeartCheckIcon };
  // }

  // const stableIndex = label
  //   .split("")
  //   .reduce((acc, char) => acc + char.charCodeAt(0), 0) % DEFAULT_CATS.length;
  // const fallback = DEFAULT_CATS[stableIndex];
  return { bg: BlueBannerIcon, Icon: MedicinePillIcon };

};

/* ═══════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════ */
export default function Home() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("home");
  const [addressOpen, setAddressOpen] = useState(false);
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

  const loadDeliveryAddress = async (isMounted: boolean) => {
    const setLocation = (value: string) => {
      if (isMounted) setDeliveryLocation(value);
    };

    // 1. Check if user manually selected an address in DeliveryAddress.tsx
    const storedSelected = localStorage.getItem("selected_delivery_address");
    if (storedSelected) {
      try {
        const addrObj = JSON.parse(storedSelected);
        if (addrObj && addrObj.address) {
          setLocation(`${addrObj.label} - ${addrObj.address}`);
          if (addrObj.latitude && addrObj.longitude) {
            const nextCoords = { latitude: Number(addrObj.latitude), longitude: Number(addrObj.longitude) };
            if (isMounted) setClientCoordinates(nextCoords);
            localStorage.setItem(CLIENT_COORDINATES_CACHE_KEY, JSON.stringify(nextCoords));
          }
          return;
        }
      } catch (e) {
        console.error(e);
      }
    }

    // 2. Otherwise, fetch saved addresses from database API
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
          
          const label = first.label || (first.type === "home" ? "Home" : first.type === "work" ? "Work" : "Other");
          setLocation(`${label} - ${addressStr}`);

          if (first.latitude && first.longitude) {
            const nextCoords = { latitude: Number(first.latitude), longitude: Number(first.longitude) };
            if (isMounted) setClientCoordinates(nextCoords);
            localStorage.setItem(CLIENT_COORDINATES_CACHE_KEY, JSON.stringify(nextCoords));
          }
          return;
        }
      }
    } catch (err) {
      console.error("Error fetching addresses in Home.tsx", err);
    }

    // 3. Fallback to geolocation if no address is configured/retrieved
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
          if (isMounted) setClientCoordinates(nextCoordinates);
          localStorage.setItem(CLIENT_COORDINATES_CACHE_KEY, JSON.stringify(nextCoordinates));
          setLocation(label);
          localStorage.setItem(LOCATION_CACHE_KEY, label);
        } catch {
          const fallback = `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`;
          const nextCoordinates = { latitude: coords.latitude, longitude: coords.longitude };
          if (isMounted) setClientCoordinates(nextCoordinates);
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
  };

  useEffect(() => {
    let isMounted = true;
    loadDeliveryAddress(isMounted);

    const handleAddressChanged = () => {
      loadDeliveryAddress(isMounted);
    };
    window.addEventListener("address_changed", handleAddressChanged);

    return () => {
      isMounted = false;
      window.removeEventListener("address_changed", handleAddressChanged);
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
            const label = (cat.categoryName || cat.name || "").trim();
            const background = cat.background? cat.background: "bubbleIconBlue";
            const icon = cat.icon? cat.icon: "HeartCheckIcon"; 
            const visual = resolveCategoryVisual(background, icon);
            const imageUrl = cat.logoUrl || cat.iconUrl || cat.imageUrl || cat.thumbnailUrl || cat.categoryLogoUrl || cat.image || null;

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
          const branchId = String(branch.branchId || branch.branch_id || branch.id || branch.email || `branch-${index}`);
          const distanceKm = branch.distanceKm ?? branch.distance_km;
          const etaMinutes = branch.etaMinutes ?? branch.eta_minutes;
          const status = branch.status || branch.branch_status || "";

          return {
            id: branchId,
            branchId,
            name: branch.branchName || branch.branch_name || branch.email || "Unknown Branch",
            distance: distanceKm != null ? `${Number(distanceKm).toFixed(1)} km` : "Nearby",
            time: etaMinutes != null ? `${etaMinutes} min` : "15 min",
            open: String(status).toLowerCase() === "active",
            address: [branch.address, branch.city].filter(Boolean).join(", "),
            rating: branch.rating ?? branch.averageRating ?? branch.average_rating ?? undefined,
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

  const handleNavigate = (categoryId: string, categoryLabel?: string) => {
    navigate(`/products/${encodeURIComponent(categoryId)}`);
  };

  const handleBranchNavigate = (branchId: string) => {
    navigate(`/products/all?branchId=${encodeURIComponent(branchId)}`);
  };

  // const normalizedCategories = useMemo(() => buildExpandedCategories(categories), [categories]);
  const normalizedCategories = useMemo(() => categories, [categories]);

  const visibleCategories = showAllCategories ? normalizedCategories : normalizedCategories.slice(0, 4);

  return (
    <div
      className="relative flex flex-col"
      style={{ height: "844px", background: "#F7F8FA", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* STATUS BAR */}
      {/* <div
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
      </div> */}

    {/* HEADER — rounded bottom corners, floats above white card */}
      <div className="px-5 pt-2 pb-5" style={{ background: "hsl(var(--primary))", borderBottomLeftRadius: 16, borderBottomRightRadius: 16, position: "relative", zIndex: 10 }}>
        {/* Location row */}
        <div className="flex justify-between items-center mb-3">
          <button
            onClick={() => setAddressOpen(true)}
            className="flex items-center gap-1.5 text-white text-[12.5px]"
          >
            <MarkerPinIcon width={20} height={20}/>
            <span className="truncate max-w-[220px]" title={deliveryLocation}>Deliver: <span className="text-white">{deliveryLocation}</span></span>
            <ChevronDownIcon/>
          </button>
          <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
              <HeartWhite width={18} height={18}/>
            </button>
            <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center relative">
              <BellIcon />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-400 border border-white" />
            </button>
          </div>
        </div>

        {/* Title */}
        <div className="mb-3 text-[20px] text-white">What do you need?</div>

        {/* Search bar */}
        <button
          type="button"
          onClick={() => navigate("/search")}
          className="w-full bg-white rounded-3xl flex items-center px-4 py-3 gap-3 text-left"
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
          {/* ── INCOMPLETE PROFILE BANNER ── */}
          {!localStorage.getItem("profile_completed") && (
            <div className="px-5 pt-10 pb-2">
              <button
                type="button"
                onClick={() => navigate("/complete-profile")}
                className="w-full text-left transition-opacity active:opacity-80 rounded-2xl overflow-hidden"
                style={{border: "1.5px solid #EAD345" }}
              >
                <div className="px-4 pt-3 pb-2 flex items-center justify-between">
                  <div className="flex-1">
                    {/* Pill label */}
                    <span
                      className="inline-block text-[12px] font-semibold px-3 py-0.5 rounded-full mb-1.5"
                      style={{ border: "1px solid #A16207", color: "#A16207", background: "transparent" }}
                    >
                      Incomplete Profile
                    </span>
                    {/* Subtitle */}
                    <p className="text-[13px] font-semibold" style={{ color: "#A16207" }}>
                      Complete your profile for a better experience
                    </p>
                  </div>
                  <ChevronRight size={17} color="#A16207" className="flex-shrink-0 ml-3" />
                </div>
                {/* Progress bar */}
                <div className="mx-4 mb-3 rounded-full overflow-hidden" style={{ height: 4, background: "#FECACA" }}>
                  <div className="h-full rounded-full" style={{ width: "55%", background: "#EA580C" }} />
                </div>
              </button>
            </div>
          )}

          {/* ── CATEGORIES ── */}
          <div className={`px-5 ${!localStorage.getItem("profile_completed") ? "pt-4" : "pt-14"}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[16px] font-bold text-gray-700">Categories</span>
              <button
                type="button"
                onClick={() => setShowAllCategories((prev) => !prev)}
                className="text-[13px] font-semibold px-3 py-1 rounded-2xl"
                style={{ color: "hsl(var(--primary))", border: `1.5px solid hsl(var(--primary))` }}
              >
                {showAllCategories ? "Show Less" : "View All"}
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {visibleCategories.map((cat) => {
                const BgComponent = cat.bg;
                return (
                  <button key={cat.id} className="flex flex-col items-center gap-2" onClick={() => handleNavigate(cat.id, cat.label)}>
                    {/* {typeof cat.bg === "string" ? (
                      <div className="rounded-full flex items-center justify-center" style={{ width: 72, height: 72, background: cat.bg }}>
                        <cat.Icon />
                      </div>
                    ) : ( */}
                      <div className="relative rounded-full flex items-center justify-center" style={{ width: 72, height: 72 }}>
                        <BgComponent className="absolute inset-0 w-full h-full" />
                        <cat.Icon />
                      </div>
                    {/* )} */}
                    {/* Text label in white rounded pill with subtle border */}
                    <span
                      className="text-[12px] text-gray-800 font-medium text-center bg-white px-3 py-1 rounded-full whitespace-nowrap"
                      style={{ border: "1px solid #E5E7EB" }}
                    >
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>


          {/* ── QUICK ACTIONS ── */}
          <div className="px-5 pt-6">
            <span className="text-[16px] font-bold text-gray-700 block mb-2">Quick Actions</span>
            <div className="flex gap-3">
              {ACTIONS.map((a) => (
                <button
                  key={a.label}
                  onClick={() => a.path && navigate(a.path)}
                  className="flex-1 flex flex-col items-center py-2"
                >
                  <div className="relative rounded-full flex items-center justify-center" style={{ width: 80, height: 80 }}>
                    <a.bg className="absolute inset-0 w-full h-full" />
                    <a.Illus className="absolute inset-0 w-full h-full object-contain" />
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
            <span className="text-[16px] font-bold text-gray-700">Nearby Pharmacies</span>
            <button
              type="button"
              onClick={() => setShowAllNearbyPharmacies((prev) => !prev)}
              className="text-[13px] font-semibold px-3 py-1 rounded-2xl"
              style={{ color: "hsl(var(--primary))", border: `1.5px solid hsl(var(--primary))` }}
            >
              {showAllNearbyPharmacies ? "Show Less" : "View All"}
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {nearbyPharmacies.map((p) => (
              <button
                type="button"
                key={p.id}
                className="bg-white flex items-center gap-3 text-left w-full"
                style={{
                  boxShadow: "0 1px 8px rgba(0,0,0,0.07)",
                  border: "1px solid #F0F0F0",
                  borderRadius: 16,
                  padding: "12px 14px",
                }}
                onClick={() => handleBranchNavigate(p.branchId)}
              >
                {/* Icon — rounded square */}
                <div
                  className="flex items-center justify-center flex-shrink-0"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    background: "hsl(var(--primary) / 0.10)",
                  }}
                >
                  <PinIcon />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Name + badge row */}
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[14px] font-semibold text-gray-800 truncate">{p.name}</span>
                    <span
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        background: p.open ? "#DCFCE7" : "#FEE2E2",
                        color: p.open ? "#16A34A" : "#DC2626",
                      }}
                    >
                      {p.open ? "Open" : "Closed"}
                    </span>
                  </div>

                  {/* Meta row: distance · rating · time */}
                  <div className="flex items-center gap-3">
                    {/* Distance */}
                    <div className="flex items-center gap-1">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <path d="M6.5 1C4.567 1 3 2.567 3 4.5c0 2.625 3.5 7.5 3.5 7.5S10 7.125 10 4.5C10 2.567 8.433 1 6.5 1zm0 4.75a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" fill="#9CA3AF"/>
                      </svg>
                      <span className="text-[12px] text-gray-500">{p.distance}</span>
                    </div>

                    {/* Star rating */}
                    <div className="flex items-center gap-1">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="#FBBF24">
                        <path d="M6.5 1l1.545 3.13 3.455.502-2.5 2.437.59 3.44L6.5 8.885 4.41 10.51l.59-3.44L2.5 4.632l3.455-.503L6.5 1z"/>
                      </svg>
                      <span className="text-[12px] text-gray-500">
                        {p.rating != null ? p.rating.toFixed(1) : "4.5"}
                      </span>
                    </div>

                    {/* Time */}
                    <div className="flex items-center gap-1">
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                        <circle cx="6.5" cy="6.5" r="5" stroke="#9CA3AF" strokeWidth="1.3"/>
                        <path d="M6.5 3.5V6.5l2 1.5" stroke="#9CA3AF" strokeWidth="1.3" strokeLinecap="round"/>
                      </svg>
                      <span className="text-[12px] text-gray-500">{p.time}</span>
                    </div>
                  </div>
                </div>
              </button>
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
        <div className="px-4 pt-4">
          <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>

            {/* Express Delivery card — blue */}
            <div className="flex-shrink-0 relative rounded-3xl overflow-hidden" style={{ width: 308, height: 100 }}>
              <BlueBannerIcon width={308} height={100} className="absolute inset-0 w-full h-full" />
              <div className="absolute inset-0 px-4 py-3 flex flex-col justify-center">
                <p className="font-bold text-[15px] leading-tight" style={{ color: "#0F52BA" }}>
                  Express Delivery&nbsp;<span className="font-bold">(2 hrs)</span>
                </p>
                <p className="text-[12px] mt-1" style={{ color: "#0091FF" }}>
                  On orders over SAR 200
                </p>
              </div>
              <img
                src={scottyImg}
                alt="scooter"
                className="absolute right-0 bottom-0 h-[88px] object-contain pointer-events-none"
              />
            </div>

            {/* Orange wallet card */}
            <div className="flex-shrink-0 relative rounded-2xl overflow-hidden" style={{ width: 308, height: 100 }}>
              <OrangeBannerIcon className="absolute inset-0 w-full h-full" />
              <div className="absolute inset-0 px-4 py-3 flex flex-col justify-center">
                <p className="font-bold text-[15px] leading-tight text-white">
                  Open Wallet
                </p>
                <p className="text-[12px] mt-1 text-white/90 leading-tight">
                  Create fast orders<br />with your balance
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>{/* end scroll */}

      {/* BOTTOM NAV — floating white pill */}
      <ActiveOrderBanner fixed={false} />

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
      {addressOpen && <DeliveryAddress onClose={() => setAddressOpen(false)} />}
    </div>
  );
}
