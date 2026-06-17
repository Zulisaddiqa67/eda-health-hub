import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import BottomNav from "../../components/BottomNav";
import FilterSortSheet, { FilterState } from "../../components/FilterSortSheet";
import { useCart } from "../../context/CartContext";
import {
  BackArrowIcon,
  MiniSearchIcon,
  FilterIcon,
  CloseCrossIcon,
  HeartIcon,
  MiniStarIcon,
  PlusPlusIcon
} from "../../components/Icons";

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
}

interface BranchOption {
  branchId: string;
  branchName: string;
}

interface Props {
  category?: string;
  onBack?: () => void;
  onProductTap?: (product: Product) => void;
  onCartTap?: () => void;
}

export const PRODUCTS: Product[] = [];

const FILTERS = ["Moov", "Panadol", "Tigreat", "Nurofen", "Brufen"];

export default function CategoryProducts({ category, onBack, onProductTap, onCartTap }: Props) {
  const navigate = useNavigate();
  const params = useParams<{ category?: string }>();
  const categoryId = (category ?? params.category ?? "").trim();
  const [categoryLabel, setCategoryLabel] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const { cartItems, addToCart: ctxAddToCart, updateQuantity: ctxUpdateQuantity } = useCart();
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [branchOptions, setBranchOptions] = useState<BranchOption[]>([{ branchId: "", branchName: "All" }]);
  const [activeBranchId, setActiveBranchId] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [navTab, setNavTab] = useState("home");
  const [loading, setLoading] = useState(true);

  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ sortBy: "", offerTypes: [], delivery: [] });

  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const activeBranchOption = branchOptions.find((branch) => branch.branchId === activeBranchId);
  const activeBranchLabel = activeBranchId ? activeBranchOption?.branchName ?? selectedBranch : "All nearby pharmacies";

  const listingKey = (p: Product) => `${p.productId}::${p.branchId ?? p.branchName ?? ""}`;

  // Sync selectedBranch label when activeBranchId or branchOptions change
  useEffect(() => {
    if (activeBranchId) {
      const activeOption = branchOptions.find((option) => option.branchId === activeBranchId);
      if (activeOption) {
        setSelectedBranch(activeOption.branchName);
      }
    } else {
      setSelectedBranch(branchOptions[1]?.branchName ?? "");
    }
  }, [activeBranchId, branchOptions]);

  // Load category label
  useEffect(() => {
    async function loadCategoryLabel() {
      if (!categoryId || categoryId === "all") {
        setCategoryLabel("All products");
        return;
      }

      const isUUID = /^[a-f0-9\-]{36}$/i.test(categoryId);
      if (!isUUID) {
        setCategoryLabel(categoryId);
        return;
      }

      try {
        const res = await fetch(`/api/v1/categories/${encodeURIComponent(categoryId)}`);
        if (res.ok) {
          const data: any = await res.json();
          const label = data.categoryName || data.category_name || categoryId;
          setCategoryLabel(label);
        } else {
          setCategoryLabel(categoryId);
        }
      } catch {
        setCategoryLabel(categoryId);
      }
    }

    loadCategoryLabel();
  }, [categoryId]);

  // Main data fetch — reads branchId directly from URL to avoid race condition
  useEffect(() => {
    async function loadNearbyProducts() {
      setLoading(true);
      setErrorMessage("");
      try {
        const savedCoords = localStorage.getItem("client_coordinates");
        let latitude: number | null = null;
        let longitude: number | null = null;

        if (savedCoords) {
          try {
            // First try parsing as JSON (used by Home.tsx)
            const parsed = JSON.parse(savedCoords);
            if (parsed && typeof parsed.latitude === "number" && typeof parsed.longitude === "number") {
              latitude = parsed.latitude;
              longitude = parsed.longitude;
            }
          } catch {
            // Fallback to comma-separated parsing
            const coords = savedCoords.split(",").map((p) => Number(p.trim()));
            if (coords.length === 2 && !Number.isNaN(coords[0]) && !Number.isNaN(coords[1])) {
              latitude = coords[0];
              longitude = coords[1];
            }
          }
        }

        if (latitude === null || longitude === null) {
          if (!navigator.geolocation) {
            throw new Error("Location is not available in this browser.");
          }

          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { maximumAge: 10000, timeout: 10000 });
          });
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
          localStorage.setItem("client_coordinates", JSON.stringify({ latitude, longitude }));
        }

        // ✅ Read branchId directly from URL — don't rely on activeBranchId state
        const urlBranchId = searchParams.get("branchId") ?? activeBranchId ?? "";

        // Sync activeBranchId state if URL has a value and state doesn't yet
        if (urlBranchId && urlBranchId !== activeBranchId) {
          setActiveBranchId(urlBranchId);
        }

        const queryParams = new URLSearchParams({
          latitude: String(latitude),
          longitude: String(longitude),
          limit: "30",
        });

        if (categoryId && categoryId !== "all") {
          queryParams.set("category", categoryId);
        }

        // ✅ Use urlBranchId instead of activeBranchId so first render is correct
        if (urlBranchId) {
          queryParams.set("branchId", urlBranchId);
        }

        const branchResponse = await fetch(`/api/v1/branches/nearby?latitude=${latitude}&longitude=${longitude}&limit=8`);
        if (branchResponse.ok) {
          const branches = await branchResponse.json();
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

            if (urlBranchId) {
              const activeOption = uniqueOptions.find((option) => option.branchId === urlBranchId);
              if (activeOption) {
                setSelectedBranch(activeOption.branchName);
              }
            } else {
              setSelectedBranch(uniqueOptions[1]?.branchName ?? "");
            }
          }
        }

        const response = await fetch(`/api/v1/products/nearby?${queryParams.toString()}`);
        if (!response.ok) {
          throw new Error(`Unable to load products: ${response.statusText}`);
        }

        const data: Product[] = await response.json();
        setProducts(data);

        if (!urlBranchId) {
          setSelectedBranch(data[0]?.branchName ?? selectedBranch);
        }

        setFavorites(Object.fromEntries(data.map((product) => [listingKey(product), false])));
      } catch (error) {
        setProducts([]);
        setSelectedBranch("");
        setErrorMessage(error instanceof Error ? error.message : "Could not load products.");
      } finally {
        setLoading(false);
      }
    }

    loadNearbyProducts();
  }, [categoryId, activeBranchId, searchParams]); // ✅ searchParams added as dependency

  const handleBack = onBack ?? (() => navigate(-1));
  const handleProductTap = onProductTap ?? ((product: Product) => navigate(`/product/${encodeURIComponent(product.productId)}`));
  const handleCartTap = onCartTap ?? (() => navigate("/cart"));

  const handleAddToCart = (product: Product) => {
    ctxAddToCart({
      id: product.productId,
      name: product.productName,
      price: product.price ?? product.minPrice ?? 0,
      branchId: product.branchId || "",
      branchName: product.branchName || "Unknown Pharmacy",
      distance: "Nearby",
      quantity: 1,
      format: product.variant || "",
      requiresPrescription: product.rxRequired || false,
      imageUrl: product.imageUrl
    });
  };
  const handleRemoveFromCart = (product: Product) => {
    ctxUpdateQuantity(product.productId, product.branchId || "", -1);
  };
  const toggleFav = (id: string) =>
    setFavorites((current) => ({ ...current, [id]: !current[id] }));

  return (
    <div
      className="relative flex flex-col bg-white"
      style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <div className="flex justify-between items-center px-7 pt-4 pb-1 text-black text-[12px] font-semibold bg-white">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <svg width="17" height="12" viewBox="0 0 17 12" fill="#111">
            <rect x="0" y="8" width="3" height="4" rx="0.5" />
            <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
            <rect x="9" y="2" width="3" height="10" rx="0.5" />
            <rect x="13.5" y="0" width="3" height="12" rx="0.5" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 9.5l1.5 2.5h-3L8 9.5z" fill="#111" />
            <path d="M4.5 7A5 5 0 0 1 11.5 7" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M2 4.5A8 8 0 0 1 14 4.5" stroke="#111" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="#111" strokeOpacity="0.4" />
            <rect x="2" y="2" width="18" height="9" rx="2" fill="#111" />
            <path d="M24 4.5v4a2 2 0 0 0 0-4z" fill="#111" fillOpacity="0.4" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 pt-2 pb-3 bg-white">
        <button onClick={handleBack} className="flex-shrink-0 p-1">
          <BackArrowIcon />
        </button>
        <button
          onClick={() => navigate("/search")}
          className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-100 text-left"
        >
          <MiniSearchIcon />
          <span className="text-[13px] text-gray-400 select-none">Search medicines, vitamins...</span>
        </button>
      </div>

      {/* FILTER CHIPS */}
      <div className="flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
        <button onClick={() => setFilterOpen(true)} className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 text-[12px] font-medium text-gray-600 bg-white">
          <FilterIcon />
          Filter
        </button>

        <button
          className="flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-semibold"
          style={{ border: `1.5px solid hsl(var(--primary))`, color: "hsl(var(--primary))", background: "#F0FDF9" }}
          onClick={() => setActiveFilter("")}
        >
          {activeFilter || categoryLabel || "All"}
          <CloseCrossIcon />
        </button>

        {FILTERS.map((f) => (
          <button
            key={f}
            className="flex-shrink-0 px-3 py-1.5 rounded-full border border-gray-200 text-[12px] font-medium text-gray-700 bg-white"
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* BRANCH PILLS */}
      <div className="px-4 pb-2">
        <p className="text-[12px] text-gray-500 mb-2">Select a pharmacy to filter</p>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {branchOptions.map((branch) => {
            const isActive = activeBranchId === branch.branchId;
            return (
              <button
                key={branch.branchId || branch.branchName}
                onClick={() => {
                  setActiveBranchId(branch.branchId);
                  setSelectedBranch(branch.branchName);
                  if (branch.branchId) {
                    setSearchParams({ branchId: branch.branchId });
                  } else {
                    setSearchParams({});
                  }
                }}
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

      {/* INFO BANNER */}
      {products.length === 0 && (
        <div className="mx-4 mb-2 px-3 py-2.5 rounded-xl" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
          <p className="text-[12px] font-semibold" style={{ color: "#92400E", margin: 0 }}>
            {activeBranchId ? "No Product found in the " + activeBranchLabel : "No Product found near your location"}
          </p>
          <p className="text-[12px]" style={{ color: "#B45309", margin: "2px 0 0" }}>
            Try selecting a different pharmacy or check back later.
          </p>
        </div>
      )}

      <div className="px-4 pb-2">
        <span className="text-[13px] text-gray-500 font-medium">
          {loading ? "Loading products..." : `${products.length} product${products.length === 1 ? "" : "s"} found`}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-28 no-scrollbar">
        {errorMessage ? (
          <div className="rounded-2xl bg-red-50 border border-red-100 px-4 py-5 mx-2 mb-4 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-3">
          {loading && Array.from({ length: 6 }).map((_, i) => (
            <div key={`sk-${i}`} className="bg-white rounded-2xl overflow-hidden border border-gray-100" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div className="bg-gray-200 animate-pulse" style={{ height: 130 }} />
              <div className="p-3 space-y-2">
                <div className="h-2.5 bg-gray-200 rounded animate-pulse w-2/3" />
                <div className="h-3 bg-gray-200 rounded animate-pulse w-5/6" />
                <div className="h-2.5 bg-gray-200 rounded animate-pulse w-1/2" />
                <div className="flex justify-between items-center pt-1">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-16" />
                  <div className="w-7 h-7 rounded-full bg-gray-200 animate-pulse" />
                </div>
              </div>
            </div>
          ))}

          {!loading && products.length === 0 && (
            <div className="col-span-2 rounded-2xl border border-gray-200 bg-white p-6 text-center text-sm text-gray-600">
              No products found for this category near your location.
            </div>
          )}

          {!loading && products.map((product) => {
            const listingId = listingKey(product);
            const qty = cartItems.find(
              (item) => String(item.id) === String(product.productId) && String(item.branchId) === String(product.branchId)
            )?.quantity ?? 0;
            const fav = favorites[listingId] ?? false;
            return (
              <div
                key={listingId}
                className="bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "1px solid #F3F4F6" }}
                onClick={() => handleProductTap(product)}
              >
                <div className="relative bg-gray-50 flex items-center justify-center" style={{ height: 130 }}>
                  <button
                    className="absolute top-2 right-2 z-10"
                    onClick={(e) => { e.stopPropagation(); toggleFav(listingId); }}
                  >
                    <HeartIcon filled={fav} />
                  </button>
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.productName}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-sm text-gray-400">
                      No image
                    </div>
                  )}
                </div>

                <div className="px-3 pt-2 pb-3 flex flex-col gap-1 flex-1">
                  <p className="text-[11px] text-gray-400">Available near you — <span className="font-medium text-gray-700">{product.branchName ?? activeBranchLabel}</span></p>
                  <p className="text-[13px] font-bold text-gray-900 leading-tight">{product.productName}</p>
                  <p className="text-[11px] text-gray-400">{product.variant || product.categoryName || product.brandName || ""}</p>
                  <div className="flex items-center gap-1">
                    <MiniStarIcon />
                    <span className="text-[11px] font-semibold text-gray-700">{product.price ? product.price.toFixed(2) : "--"}</span>
                    {product.brandName && <span className="text-[11px] text-gray-400">{product.brandName}</span>}
                  </div>

                  <div className="flex items-center justify-between mt-1">
                    <div>
                      <span className="text-[14px] font-bold" style={{ color: "hsl(var(--primary))" }}>
                        SAR {product.price?.toFixed(2) ?? "0.00"}
                      </span>
                      {product.discountPrice && (
                        <span className="text-[11px] text-gray-400 line-through ml-1">SAR {product.discountPrice.toFixed(2)}</span>
                      )}
                    </div>
                    {qty > 0 ? (
                      <div
                        className="flex items-center gap-2 rounded-full px-2 py-1"
                        style={{ background: "hsl(var(--primary))" }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className="text-white font-bold text-[14px] w-5 h-5 flex items-center justify-center"
                          onClick={(e) => { e.stopPropagation(); handleRemoveFromCart(product); }}
                        >
                          −
                        </button>
                        <span className="text-white text-[13px] font-bold min-w-[14px] text-center">
                          {qty}
                        </span>
                        <button
                          className="text-white font-bold text-[14px] w-5 h-5 flex items-center justify-center"
                          onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white"
                        style={{ background: "hsl(var(--primary))" }}
                        onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                      >
                        <PlusPlusIcon />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav
        activeTab={navTab}
        onChange={(t) => {
          if (t === "cart") {
            handleCartTap();
          } else {
            if (t === "home") navigate("/");
            else if (t === "health") navigate("/health");
            else if (t === "orders") navigate("/orders");
            else if (t === "profile") navigate("/profile");
            setNavTab(t);
          }
        }}
        // bgColor="#F9FAFB"
        // fixed={false}
      />

      <FilterSortSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        initial={filters}
        onApply={setFilters}
      />
    </div>
  );
}