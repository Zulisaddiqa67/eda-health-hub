import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Product } from "./ProductDetail";
import BottomNav from "../../components/BottomNav";
import FilterSortSheet, { FilterState } from "../../components/FilterSortSheet";
import {
  AdolBox,
  SolpadeineBox,
  DrKidsBox,
  TylenolBox,
  BackArrowIcon,
  MiniSearchIcon,
  FilterIcon,
  CloseCrossIcon,
  HeartIcon,
  MiniStarIcon,
  PlusPlusIcon
} from "../../components/Icons";



interface Props {
  category?: string;
  onBack?: () => void;
  onProductTap?: (product: Product) => void;
  onCartTap?: () => void;
}

const FILTERS = ["Moov", "Panadol", "Tigreat", "Nurofen", "Brufen"];

export const PRODUCTS: (Product & { cartQty: number; favorited: boolean })[] = [
  {
    id: 1,
    name: "Adol caplets plus 500",
    fullName: "Adol Caplets Plus 500mg",
    variant: "24 tablets",
    brand: "GSK Consumer",
    rating: 4.6,
    reviews: 268,
    price: 12.20,
    originalPrice: null,
    discount: null,
    badge: "Best seller",
    badgeColor: "#2563EB",
    inStock: true,
    rxRequired: false,
    cartQty: 2,
    favorited: false,
    Image: AdolBox,
    description: "Adol provides effective relief from mild to moderate pain including headaches, migraines, dental pain, back pain and period pain. It also reduces fever.",
    ingredients: ["Paracetamol 500mg"],
    warnings: "Do not exceed the stated dose. Keep out of reach of children. Consult your doctor if symptoms persist.",
  },
  {
    id: 2,
    name: "Solpadeine",
    fullName: "Solpadeine 500mg",
    variant: "Soluble 20 tablets",
    brand: "NadaCare",
    rating: 4.8,
    reviews: 378,
    price: 18.00,
    originalPrice: 22.99,
    discount: 17,
    badge: "Rx Required",
    badgeColor: "#DC2626",
    inStock: true,
    rxRequired: true,
    cartQty: 0,
    favorited: true,
    Image: SolpadeineBox,
    description: "Panadol Extra provides effective relief from pain and discomfort. Contains paracetamol and caffeine for enhanced pain relief. Suitable for headaches, migraines, dental pain, and period pain.",
    ingredients: ["Paracetamol 500mg", "Caffeine 65mg"],
    warnings: "Do not exceed the stated dose. Keep out of reach of children. Consult your doctor if symptoms persist.",
  },
  {
    id: 3,
    name: "DrKids pain+Fever",
    fullName: "DrKids Pain + Fever 250mg",
    variant: "24 tablets",
    brand: "DrKids Pharma",
    rating: 4.6,
    reviews: 268,
    price: 12.20,
    originalPrice: 13.15,
    discount: null,
    badge: null,
    badgeColor: null,
    inStock: true,
    rxRequired: false,
    cartQty: 0,
    favorited: false,
    Image: DrKidsBox,
    description: "DrKids Pain + Fever is specially formulated for children to relieve pain and reduce fever quickly and effectively. Gentle on the stomach.",
    ingredients: ["Paracetamol 250mg"],
    warnings: "Keep out of reach of children. Follow dosage instructions carefully. Do not give to children under 2 years.",
  },
  {
    id: 4,
    name: "Tylenol",
    fullName: "Tylenol Pain + Fever 500mg",
    variant: "Soluble 20 tablets",
    brand: "Johnson & Johnson",
    rating: 4.7,
    reviews: 378,
    price: 18.00,
    originalPrice: 27.35,
    discount: null,
    badge: "Out of stock",
    badgeColor: "#DC2626",
    inStock: false,
    rxRequired: false,
    cartQty: 0,
    favorited: true,
    Image: TylenolBox,
    description: "Tylenol Pain + Fever provides fast and effective relief from pain and fever. Cherry flavored soluble tablets make them easy to take for the whole family.",
    ingredients: ["Paracetamol 500mg"],
    warnings: "Do not exceed the stated dose. Keep out of reach of children. Consult your doctor if symptoms persist.",
  },
];

export default function CategoryProducts({ category, onBack, onProductTap, onCartTap }: Props) {
  const navigate = useNavigate();
  const params = useParams<{ category?: string }>();
  const categoryName = category ?? params.category ?? "";
  const [quantities, setQuantities] = useState<Record<number, number>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.cartQty]))
  );
  const [favorites, setFavorites] = useState<Record<number, boolean>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.favorited]))
  );
  const [activeFilter, setActiveFilter] = useState(categoryName);
  const [activePharmacy, setActivePharmacy] = useState("MediPlus Pharmacy");
  const [navTab, setNavTab] = useState("home");
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ sortBy: "", offerTypes: [], delivery: [] });

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, [categoryName]);

  const handleBack = onBack ?? (() => navigate(-1));
  const handleProductTap = onProductTap ?? ((product: Product) => navigate(`/product/${product.id}`));
  const handleCartTap = onCartTap ?? (() => navigate("/cart"));

  const addToCart = (id: number) =>
    setQuantities((q) => ({ ...q, [id]: (q[id] || 0) + 1 }));
  const removeFromCart = (id: number) =>
    setQuantities((q) => ({ ...q, [id]: Math.max(0, (q[id] || 0) - 1) }));
  const toggleFav = (id: number) =>
    setFavorites((f) => ({ ...f, [id]: !f[id] }));

  return (
    <div
      className="relative flex flex-col bg-white"
      style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* STATUS BAR */}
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

      {/* HEADER — back + search */}
      <div className="flex items-center gap-3 px-4 pt-2 pb-3 bg-white">
        <button onClick={handleBack} className="flex-shrink-0 p-1">
          <BackArrowIcon />
        </button>
        <div
          className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-full bg-gray-100"
        >
          <MiniSearchIcon />
          <span className="text-[13px] text-gray-400 select-none">Search medicines, vitamins...</span>
        </div>
      </div>

      {/* FILTER CHIPS — horizontally scrollable */}
      <div
        className="flex items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar"
      >
        {/* Filter button */}
        <button
          onClick={() => setFilterOpen(true)}
          className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 text-[12px] font-medium text-gray-600 bg-white"
        >
          <FilterIcon />
          Filter
        </button>

        {/* Active chip — green */}
        <button
          className="flex-shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-semibold"
          style={{ border: `1.5px solid hsl(var(--primary))`, color: "hsl(var(--primary))", background: "#F0FDF9" }}
          onClick={() => setActiveFilter("")}
        >
          {activeFilter || category}
          <CloseCrossIcon />
        </button>

        {/* Inactive chips */}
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

      {/* PHARMACY FILTER */}
      <div className="px-4 pb-2">
        <p className="text-[12px] text-gray-500 mb-2">Select a pharmacy to filter</p>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {["All", "MediPlus Pharmacy", "Nahda Pharmacy", "Quick Pharma", "City Pharmacy"].map((p) => {
            const isActive = activePharmacy === p;
            return (
              <button
                key={p}
                onClick={() => setActivePharmacy(p)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium"
                style={isActive
                  ? { background: "hsl(var(--primary))", color: "white", border: `1.5px solid hsl(var(--primary))` }
                  : { background: "white", color: "#374151", border: "1.5px solid #E5E7EB" }
                }
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* PHARMACY AVAILABILITY BANNER */}
      {activePharmacy !== "All" && (
        <div
          className="mx-4 mb-2 px-3 py-2.5 rounded-xl"
          style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}
        >
          <p className="text-[12px] font-semibold" style={{ color: "#92400E", margin: 0 }}>
            Not available in {activePharmacy}
          </p>
          <p className="text-[12px]" style={{ color: "#B45309", margin: "2px 0 0" }}>
            Available from other pharmacies
          </p>
        </div>
      )}

      {/* RESULT COUNT */}
      <div className="px-4 pb-2">
        <span className="text-[13px] text-gray-500 font-medium">10 results found</span>
      </div>

      {/* PRODUCT GRID */}
      <div
        className="flex-1 overflow-y-auto px-3 pb-28 no-scrollbar"
      >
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
          {!loading && PRODUCTS.map((product) => {
            const qty = quantities[product.id] ?? 0;
            const fav = favorites[product.id];
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer"
                style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "1px solid #F3F4F6" }}
                onClick={() => handleProductTap(product)}
              >
                {/* Image area */}
                <div className="relative bg-gray-50 flex items-center justify-center" style={{ height: 130 }}>
                  {/* Badge top-left */}
                  {product.badge && (
                    <div
                      className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-white text-[10px] font-bold z-10"
                      style={{ background: product.badgeColor! }}
                    >
                      {product.badge}
                    </div>
                  )}
                  {/* Heart top-right */}
                  <button
                    className="absolute top-2 right-2 z-10"
                    onClick={() => toggleFav(product.id)}
                  >
                    <HeartIcon filled={fav} />
                  </button>
                  {/* Product image */}
                  <div style={{ opacity: product.inStock ? 1 : 0.45 }}>
                    <product.Image />
                  </div>
                </div>

                {/* Pagination dots */}
                <div className="flex justify-center gap-1 pt-2">
                  <div className="w-3 h-1 rounded-full" style={{ background: "hsl(var(--primary))" }} />
                  <div className="w-1 h-1 rounded-full bg-gray-200" />
                  <div className="w-1 h-1 rounded-full bg-gray-200" />
                </div>

                {/* Info */}
                <div className="px-3 pt-2 pb-3 flex flex-col gap-1 flex-1">
                  {/* Delivery time */}
                  <p className="text-[11px] text-gray-400">
                    Get in <span className="font-bold" style={{ color: "#EF4444" }}>40 Mins</span>
                  </p>
                  {/* Name */}
                  <p className="text-[13px] font-bold text-gray-900 leading-tight">{product.name}</p>
                  {/* Variant */}
                  <p className="text-[11px] text-gray-400">{product.variant}</p>
                  {/* Stars */}
                  <div className="flex items-center gap-1">
                    <MiniStarIcon />
                    <span className="text-[11px] font-semibold text-gray-700">{product.rating}</span>
                    <span className="text-[11px] text-gray-400">({product.reviews})</span>
                  </div>

                  {/* Price + action */}
                  <div className="flex items-center justify-between mt-1">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[14px] font-bold" style={{ color: "hsl(var(--primary))" }}>
                          SAR {product.price.toFixed(2)}
                        </span>
                        {product.discount && (
                          <span
                            className="text-[10px] font-bold"
                            style={{ color: "hsl(var(--primary))" }}
                          >
                            {product.discount}% off
                          </span>
                        )}
                      </div>
                      {product.originalPrice && (
                        <span className="text-[11px] text-gray-400 line-through">
                          {product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Cart control */}
                    {!product.inStock ? (
                      <button
                        className="w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ background: "#E5E7EB" }}
                        disabled
                      >
                        <PlusPlusIcon stroke="#9CA3AF" />
                      </button>
                    ) : qty > 0 ? (
                      <div
                        className="flex items-center gap-2 rounded-full px-2 py-1"
                        style={{ background: "hsl(var(--primary))" }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className="text-white font-bold text-[14px] w-5 h-5 flex items-center justify-center"
                          onClick={(e) => { e.stopPropagation(); removeFromCart(product.id); }}
                        >
                          −
                        </button>
                        <span className="text-white text-[13px] font-bold min-w-[14px] text-center">
                          {qty}
                        </span>
                        <button
                          className="text-white font-bold text-[14px] w-5 h-5 flex items-center justify-center"
                          onClick={(e) => { e.stopPropagation(); addToCart(product.id); }}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white"
                        style={{ background: "hsl(var(--primary))" }}
                        onClick={(e) => { e.stopPropagation(); addToCart(product.id); }}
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
        bgColor="#F9FAFB" 
        fixed={false}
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
