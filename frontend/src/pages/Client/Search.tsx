import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../../components/BottomNav";

// Interfaces
interface Product {
  productId: string;
  productName: string;
  brandName?: string;
  categoryName?: string;
  price?: number;
  minPrice?: number;
  maxPrice?: number;
  imageUrl?: string;
  variant?: string;
  rxRequired?: boolean;
  status?: string;
  stockQuantity?: number;
  description?: string;
  discountPrice?: number;
  branchName?: string;
  branchId?: string;
  rating?: number;
  reviews?: number;
  badge?: string;
  badgeColor?: string;
  inStock?: boolean;
  favorited?: boolean;
  Image?: React.FC;
}

interface BranchOption {
  branchId: string;
  branchName: string;
}

function EmptyBoxIcon() {
  return (
    <svg width="180" height="160" viewBox="0 0 180 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* shadow */}
      <ellipse cx="90" cy="148" rx="62" ry="5" fill="#E5E7EB" />
      {/* pill bottle */}
      <rect x="74" y="18" width="26" height="10" rx="2" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.5" />
      <rect x="76" y="28" width="22" height="30" rx="2" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.5" />
      <rect x="80" y="36" width="14" height="3" rx="1" fill="#9CA3AF" />
      <rect x="80" y="42" width="14" height="3" rx="1" fill="#9CA3AF" />
      {/* capsules */}
      <g transform="rotate(-25 115 35)">
        <rect x="105" y="28" width="22" height="10" rx="5" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.3" />
        <rect x="105" y="28" width="11" height="10" rx="5" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.3" />
      </g>
      <g transform="rotate(35 120 55)">
        <rect x="110" y="48" width="22" height="10" rx="5" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.3" />
        <rect x="110" y="48" width="11" height="10" rx="5" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.3" />
      </g>
      <g transform="rotate(15 60 45)">
        <rect x="50" y="38" width="22" height="10" rx="5" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.3" />
        <rect x="50" y="38" width="11" height="10" rx="5" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.3" />
      </g>
      {/* box back flaps */}
      <path d="M40 70 L75 58 L90 68 L55 80 Z" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M140 70 L105 58 L90 68 L125 80 Z" fill="#F3F4F6" stroke="#9CA3AF" strokeWidth="1.5" strokeLinejoin="round" />
      {/* box body */}
      <path d="M40 70 L90 88 L90 138 L40 118 Z" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M140 70 L90 88 L90 138 L140 118 Z" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.5" strokeLinejoin="round" />
      {/* face */}
      <circle cx="60" cy="98" r="2" fill="#6B7280" />
      <circle cx="78" cy="105" r="2" fill="#6B7280" />
      <path d="M64 106 Q69 112 75 110" stroke="#6B7280" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* cheeks */}
      <circle cx="56" cy="106" r="2" fill="#FCA5A5" opacity="0.5" />
      <circle cx="80" cy="113" r="2" fill="#FCA5A5" opacity="0.5" />
      {/* door */}
      <path d="M120 100 L120 125 L130 121 L130 96 Z" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

import {
  BackArrowIcon,
  MiniSearchIcon,
  CloseCrossIcon,
  FilterIcon,
  HeartIcon,
  MiniStarIcon,
  PlusPlusIcon,
} from "../../components/Icons";
import { Pill } from "lucide-react";
import apiFetch from "@/api/apiClient";
import { useAuth } from "@/context/AuthContext";

const CHIPS = ["Paracetamol", "Vitamin D", "Insulin", "Blood Pressure"];
const RECENT = ["Paracetamol", "Vitamin D", "Insulin", "Minerals", "Panadol", "Adol", "Amoxilin", "Blood Pressure"];

type Mode = "initial" | "smart" | "loading" | "results" | "empty";

export default function Search() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<Mode>("initial");
  const [navTab, setNavTab] = useState("home");
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // State for API integration
  const [products, setProducts] = useState<Product[]>([]);
  const [branchOptions, setBranchOptions] = useState<BranchOption[]>([{ branchId: "", branchName: "All" }]);
  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState<Product[]>([]);

  // Load nearby branches on component mount
  useEffect(() => {
    const loadBranches = async () => {
      try {
        let latitude: number | null = null;
        let longitude: number | null = null;

        // Try to get saved coordinates
        const savedCoords = localStorage.getItem("client_coordinates");
        if (savedCoords) {
          const coords = savedCoords.split(",").map((p) => Number(p.trim()));
          if (coords.length === 2 && !Number.isNaN(coords[0]) && !Number.isNaN(coords[1])) {
            latitude = coords[0];
            longitude = coords[1];
          }
        }

        // If no saved coords, get current location
        if (latitude === null || longitude === null) {
          if (!navigator.geolocation) {
            console.warn("Geolocation not available");
            return;
          }

          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { maximumAge: 10000, timeout: 10000 });
          });
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
          localStorage.setItem("client_coordinates", `${latitude},${longitude}`);
        }

        // Fetch nearby branches
        const response = await fetch(`/api/v1/branches/nearby?latitude=${latitude}&longitude=${longitude}&limit=8`);
        if (response.ok) {
          const branches = await response.json();
          if (Array.isArray(branches) && branches.length > 0) {
            const options: BranchOption[] = branches
              .map((branch) => ({
                branchId: branch.branchId || branch.branch_id || "",
                branchName: branch.branchName || branch.branch_name || "Unknown Branch",
              }))
              .filter((option) => option.branchId.trim() !== "");

            const uniqueOptions = [
              { branchId: "", branchName: "All" },
              ...options.filter((option, index, self) =>
                self.findIndex((o) => o.branchId === option.branchId) === index
              ),
            ];
            setBranchOptions(uniqueOptions);
          }
        }
      } catch (error) {
        console.error("Error loading branches:", error);
      }
    };

    loadBranches();
  }, []);

  // Load user's recent searches (replace hardcoded RECENT)
  useEffect(() => {
    const loadRecent = async () => {
      const LOCAL_KEY = "recent_searches_local";
      // If no logged-in user, load localStorage fallback
      if (!user) {
        try {
          const raw = localStorage.getItem(LOCAL_KEY);
          if (raw) {
            const arr = JSON.parse(raw) as any[];
            setRecentSearches(arr.map((it) => ({ productId: it.productId, productName: it.productName })) as Product[]);
            return;
          }
        } catch (e) {
          // ignore
        }
        return;
      }

      try {
        const res = await apiFetch(`/api/v1/recent-searches?userId=${encodeURIComponent(user.id)}&limit=10`);
        if (res.ok) {
          const data = await res.json();
          // Expecting array of recent items with product info; fall back to local if empty
          if (Array.isArray(data) && data.length > 0) {
            const mapped = data.map((item: any) => ({
              productId: item.productId || item.product_id || "",
              productName: item.productName || item.product_name || item.name || "",
              imageUrl: item.imageUrl || item.image_url || undefined,
            })) as Product[];
            setRecentSearches(mapped.filter((p) => p.productName));
            return;
          }
        }
      } catch (e) {
        // ignore
      }

      // fallback to localStorage if API fails or returns nothing
      try {
        const raw = localStorage.getItem(LOCAL_KEY);
        if (raw) {
          const arr = JSON.parse(raw) as any[];
          setRecentSearches(arr.map((it) => ({ productId: it.productId, productName: it.productName })) as Product[]);
        }
      } catch (e) {
        // ignore
      }
    };

    loadRecent();
  }, [user]);

  // Handle query change
  const onChangeQuery = (val: string) => {
    setQ(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!val.trim()) {
      setMode("initial");
      setSuggestions([]);
      return;
    }
    // typing → smart suggestions
    setMode("smart");
    // Fetch suggestions from API
    debounceRef.current = setTimeout(() => {
      fetchSuggestionsAndSearch(val);
    }, 300);
  };

  // Fetch suggestions and products from API
  const fetchSuggestionsAndSearch = async (term: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/v1/products/search?q=${encodeURIComponent(term)}&limit=50`);
      if (response.ok) {
        const data: Product[] = await response.json();
        
        // Extract unique product names for suggestions
        const uniqueNames = Array.from(new Set(data.map((p) => p.productName || p.brandName || "")))
          .filter((name) => name.trim() !== "")
          .slice(0, 5);
        setSuggestions(uniqueNames);
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  // Search function that fetches from backend
  const runSearch = (term: string) => {
    setQ(term);
    setMode("loading");
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/v1/products/search?q=${encodeURIComponent(term)}&limit=50`);
        if (response.ok) {
          let data: Product[] = await response.json();

          // Filter results to match search term more strictly
          const termLower = term.toLowerCase().trim();
          data = data.filter((product) => {
            const productNameLower = (product.productName || "").toLowerCase();
            const brandNameLower = (product.brandName || "").toLowerCase();
            
            // Match if search term is in product name or brand name
            return productNameLower.includes(termLower) || brandNameLower.includes(termLower);
          });

          // Filter by selected branch if one is selected
          if (selectedBranchId) {
            data = data.filter((p) => p.branchId === selectedBranchId);
          }

          if (data.length === 0) {
            setMode("empty");
          } else {
            setProducts(data);
            setMode("results");
          }
        } else {
          setMode("empty");
        }
      } catch (error) {
        console.error("Search error:", error);
        setMode("empty");
      } finally {
        setLoading(false);
      }
    }, 1100);
  };

  // Save a recent search for the current user
  const saveRecentSearch = async (productId: string) => {
    if (!productId) return;
    try {
      // Prefer letting server infer user from auth token; include userId if available
      const body: any = { productId };
      if (user?.id) body.userId = user.id;
      await apiFetch(`/api/v1/recent-searches`, {
        method: "POST",
        body: JSON.stringify(body),
      });
      // Optionally refresh recent list
      if (user?.id) {
        const res = await apiFetch(`/api/v1/recent-searches?userId=${encodeURIComponent(user.id)}&limit=10`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            const mapped = data.map((item: any) => ({
              productId: item.productId || item.product_id || "",
              productName: item.productName || item.product_name || item.name || "",
              imageUrl: item.imageUrl || item.image_url || undefined,
            })) as Product[];
            setRecentSearches(mapped.filter((p) => p.productName));
          }
        }
      }
    } catch (e) {
      // if API save failed, fallback to saving locally for anonymous or offline users
      try {
        const LOCAL_KEY = "recent_searches_local";
        const raw = localStorage.getItem(LOCAL_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        // Avoid duplicates
        const exists = arr.find((it: any) => it.productId === productId);
        if (!exists) {
          arr.unshift({ productId, productName: q || productId });
          // keep last 20
          localStorage.setItem(LOCAL_KEY, JSON.stringify(arr.slice(0, 20)));
          setRecentSearches(arr.map((it: any) => ({ productId: it.productId, productName: it.productName })));
        }
      } catch (e2) {
        // ignore
      }
    }
  };

  const handleProductClick = (product: Product) => {
    if (product?.productId) {
      saveRecentSearch(product.productId).catch(() => {});
    }
    navigate(`/product/${encodeURIComponent(product.productId)}`);
  };

  const clearQ = () => {
    setQ("");
    setMode("initial");
    setSuggestions([]);
    setProducts([]);
    inputRef.current?.focus();
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div
      className="relative flex flex-col bg-white"
      style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* HEADER */}
      <div className="flex items-center gap-3 px-4 pt-6 pb-3 bg-white">
        <button onClick={() => navigate(-1)} className="flex-shrink-0 p-1">
          <BackArrowIcon />
        </button>
        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-100">
          <MiniSearchIcon />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => onChangeQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && q.trim()) runSearch(q); }}
            placeholder="Search medicines, vitamins..."
            className="flex-1 bg-transparent outline-none text-[13px] text-gray-800 placeholder:text-gray-400"
          />
          {q && (
            <button onClick={clearQ} aria-label="clear">
              <CloseCrossIcon stroke="#6B7280" />
            </button>
          )}
        </div>
      </div>

      {/* BODY */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        {/* SMART SUGGESTIONS — typing, not yet submitted */}
        {mode === "smart" && (
          <div className="px-4">
            {/* BRANCH FILTER PILLS */}
            <div className="mb-3 pt-2">
              <p className="text-[12px] text-gray-500 mb-2 px-2">Select a pharmacy</p>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-2">
                {branchOptions.map((branch) => {
                  const isActive = selectedBranchId === branch.branchId;
                  return (
                    <button
                      key={branch.branchId || branch.branchName}
                      onClick={() => setSelectedBranchId(branch.branchId)}
                      className="flex-shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium"
                      style={isActive
                        ? { background: "hsl(var(--primary))", color: "white", border: `1.5px solid hsl(var(--primary))` }
                        : { background: "white", color: "#374151", border: "1.5px solid #E5E7EB" }
                      }
                    >
                      {branch.branchName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SEARCH SUGGESTIONS */}
            <div className="bg-white">
              {suggestions.length > 0 ? (
                suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => runSearch(s)}
                    className="w-full flex items-center gap-3 py-3 border-b border-gray-100 text-left"
                  >
                    <MiniSearchIcon />
                    <span className="text-[14px] text-gray-800">{s}</span>
                  </button>
                ))
              ) : (
                <div className="py-3 px-3">
                  <p className="text-[14px] text-gray-500">No suggestions found</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* INITIAL — chips + recent searches */}
        {mode === "initial" && (
          <>
            <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
              <button className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 text-[12px] font-medium text-gray-600 bg-white">
                <FilterIcon />
                Filter
              </button>
              {CHIPS.map((c) => (
                <button
                  key={c}
                  onClick={() => runSearch(c)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full border border-gray-200 text-[12px] font-medium text-gray-700 bg-white"
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="px-4 pt-2">
              <p className="text-[13px] font-semibold text-gray-700 mb-3">Recent Searches</p>
              <div className="flex flex-wrap gap-2">
                {(recentSearches.length > 0 ? recentSearches : RECENT.map((name) => ({ productName: name, productId: name }))).map((r: any) => (
                  <button
                    key={r.productId || r}
                    onClick={() => runSearch(r.productName || r)}
                    className="px-3 py-1.5 rounded-full bg-gray-100 text-[12px] text-gray-700"
                  >
                    {r.productName || r}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* LOADING SKELETON */}
        {mode === "loading" && (
          <div className="px-3 pt-2">
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                  <div className="bg-gray-200 animate-pulse" style={{ height: 150 }} />
                  <div className="p-3 space-y-2">
                    <div className="h-2.5 bg-gray-200 rounded animate-pulse w-2/3" />
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-5/6" />
                    <div className="h-2.5 bg-gray-200 rounded animate-pulse w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESULTS */}
        {mode === "results" && (
          <>
            {/* BRANCH FILTER PILLS */}
            <div className="px-4 pb-2">
              <p className="text-[12px] text-gray-500 mb-2">Select a pharmacy</p>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {branchOptions.map((branch) => {
                  const isActive = selectedBranchId === branch.branchId;
                  return (
                    <button
                      key={branch.branchId || branch.branchName}
                      onClick={() => setSelectedBranchId(branch.branchId)}
                      className="flex-shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium"
                      style={isActive
                        ? { background: "hsl(var(--primary))", color: "white", border: `1.5px solid hsl(var(--primary))` }
                        : { background: "white", color: "#374151", border: "1.5px solid #E5E7EB" }
                      }
                    >
                      {branch.branchName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
              <button className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 text-[12px] font-medium text-gray-600 bg-white">
                <FilterIcon />
                Filter
              </button>
              {CHIPS.map((c) => (
                <button key={c} className="flex-shrink-0 px-3 py-1.5 rounded-full border border-gray-200 text-[12px] font-medium text-gray-700 bg-white">
                  {c}
                </button>
              ))}
            </div>
            <div className="px-4 pb-2">
              <span className="text-[13px] text-gray-500 font-medium">{products.length} results found</span>
            </div>
            <div className="px-3">
              <div className="grid grid-cols-2 gap-3">
                {products.map((product) => (
                  <div
                    key={`${product.productId}::${product.branchId}`}
                    onClick={() => handleProductClick(product)}
                    className="bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer"
                    style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "1px solid #F3F4F6" }}
                  >
                    <div className="relative bg-gray-50 flex items-center justify-center" style={{ height: 130 }}>
                      {product.badge && (
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-white text-[10px] font-bold z-10" style={{ background: product.badgeColor || "#10B981" }}>
                          {product.badge}
                        </div>
                      )}
                      <button className="absolute top-2 right-2 z-10">
                        <HeartIcon filled={!!product.favorited} />
                      </button>
                      <div style={{ opacity: product.inStock !== false ? 1 : 0.45, width: "80%", height: "80%", backgroundColor: "#E5E7EB", borderRadius: "8px" }}>
                        {product.imageUrl ? (
                          <img src={product.imageUrl} alt={product.productName} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <Pill size={32} />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="px-3 pt-2 pb-3 flex flex-col gap-1">
                      <p className="text-[11px] text-gray-400">Get in <span className="font-bold" style={{ color: "#EF4444" }}>40 Mins</span></p>
                      <p className="text-[13px] font-bold text-gray-900 leading-tight">{product.productName}</p>
                      <p className="text-[11px] text-gray-400">{product.branchName}</p>
                      <div className="flex items-center gap-1">
                        <MiniStarIcon />
                        <span className="text-[11px] font-semibold text-gray-700">{product.rating || 4.5}</span>
                        <span className="text-[11px] text-gray-400">({product.reviews || 0})</span>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[14px] font-bold" style={{ color: "hsl(var(--primary))" }}>SAR {(product.price || product.minPrice || 0).toFixed(2)}</span>
                        <button className="w-7 h-7 rounded-full flex items-center justify-center text-white" style={{ background: "hsl(var(--primary))" }}>
                          <PlusPlusIcon />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* EMPTY */}
        {mode === "empty" && (
          <div className="flex flex-col items-center justify-center px-6 pt-20 text-center">
            <div className="mb-5">
              <EmptyBoxIcon />
            </div>
            <p className="text-[15px] font-bold text-gray-800 mb-1">No search result found</p>
            <p className="text-[12.5px] text-gray-500 leading-relaxed">
              Search for items to start adding<br />them to your list
            </p>
          </div>
        )}
      </div>

      <BottomNav
        activeTab={navTab}
        onChange={(t) => {
          if (t === "cart") return navigate("/cart");
          if (t === "orders") return navigate("/orders");
          if (t === "profile") return navigate("/profile");
          if (t === "home") return navigate("/");
          if (t === "health") return navigate("/health");
          setNavTab(t);
        }}
        fixed={false}
      />
    </div>
  );
}
