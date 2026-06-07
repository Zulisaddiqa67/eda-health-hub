import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../../components/BottomNav";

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
import { PRODUCTS } from "./CategoryProducts";



const CHIPS = ["Paracetamol", "Vitamin D", "Insulin", "Blood Pressure"];
const RECENT = ["Paracetamol", "Vitamin D", "Insulin", "Minerals", "Panadol", "Adol", "Amoxilin", "Blood Pressure"];

type Mode = "initial" | "smart" | "loading" | "results" | "empty";

export default function Search() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<Mode>("initial");
  const [navTab, setNavTab] = useState("home");
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Smart suggestions based on query
  const suggestions = useMemo(() => {
    if (!q.trim()) return [];
    const seed = ["Adol", "Solpadeine", "DrKids", "Tylenol", "Paracetamol", "Panadol", "Amoxil"];
    const productNames = PRODUCTS.map(p => p.name);
    const combined = Array.from(new Set([...seed, ...productNames]));
    return combined.filter((s) => s.toLowerCase().includes(q.toLowerCase())).slice(0, 5);
  }, [q]);

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    const termLower = q.toLowerCase().trim();
    if (!termLower) return [];
    return PRODUCTS.filter((product) =>
      product.name.toLowerCase().includes(termLower) ||
      product.brand.toLowerCase().includes(termLower) ||
      product.ingredients.some((ing) => ing.toLowerCase().includes(termLower))
    );
  }, [q]);

  const onChangeQuery = (val: string) => {
    setQ(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!val.trim()) {
      setMode("initial");
      return;
    }
    // typing → smart suggestions
    setMode("smart");
  };

  const runSearch = (term: string) => {
    setQ(term);
    setMode("loading");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const termLower = term.toLowerCase().trim();
      const hasMatch = PRODUCTS.some((product) =>
        product.name.toLowerCase().includes(termLower) ||
        product.brand.toLowerCase().includes(termLower) ||
        product.ingredients.some((ing) => ing.toLowerCase().includes(termLower))
      );
      if (!hasMatch || /^(uber|xyz|zzz)/i.test(term.trim())) {
        setMode("empty");
      } else {
        setMode("results");
      }
    }, 1100);
  };

  const clearQ = () => {
    setQ("");
    setMode("initial");
    inputRef.current?.focus();
  };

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
            <div className="bg-white">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => runSearch(s)}
                  className="w-full flex items-center gap-3 py-3 border-b border-gray-100 text-left"
                >
                  <MiniSearchIcon />
                  <span className="text-[14px] text-gray-800">{s}</span>
                </button>
              ))}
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
                {RECENT.map((r) => (
                  <button
                    key={r}
                    onClick={() => runSearch(r)}
                    className="px-3 py-1.5 rounded-full bg-gray-100 text-[12px] text-gray-700"
                  >
                    {r}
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
              <span className="text-[13px] text-gray-500 font-medium">{filteredProducts.length} results found</span>
            </div>
            <div className="px-3">
              <div className="grid grid-cols-2 gap-3">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer"
                    style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "1px solid #F3F4F6" }}
                  >
                    <div className="relative bg-gray-50 flex items-center justify-center" style={{ height: 130 }}>
                      {product.badge && (
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-white text-[10px] font-bold z-10" style={{ background: product.badgeColor! }}>
                          {product.badge}
                        </div>
                      )}
                      <button className="absolute top-2 right-2 z-10">
                        <HeartIcon filled={!!product.favorited} />
                      </button>
                      <div style={{ opacity: product.inStock ? 1 : 0.45 }}>
                        <product.Image />
                      </div>
                    </div>
                    <div className="px-3 pt-2 pb-3 flex flex-col gap-1">
                      <p className="text-[11px] text-gray-400">Get in <span className="font-bold" style={{ color: "#EF4444" }}>40 Mins</span></p>
                      <p className="text-[13px] font-bold text-gray-900 leading-tight">{product.name}</p>
                      <p className="text-[11px] text-gray-400">{product.variant}</p>
                      <div className="flex items-center gap-1">
                        <MiniStarIcon />
                        <span className="text-[11px] font-semibold text-gray-700">{product.rating}</span>
                        <span className="text-[11px] text-gray-400">({product.reviews})</span>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[14px] font-bold" style={{ color: "hsl(var(--primary))" }}>SAR {product.price.toFixed(2)}</span>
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
        bgColor="#F9FAFB"
        fixed={false}
      />
    </div>
  );
}
