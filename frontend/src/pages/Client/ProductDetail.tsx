import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { toast } from "react-toastify";
import {
  BackArrowIcon,
  ShareIcon,
  HeartIcon,
  StarIcon,
  WarningCircleIcon,
  CartIcon,
} from "../../components/Icons";

export interface Product {
  productId: string;
  productName: string;
  fullName?: string;
  variant?: string;
  brandName?: string;
  rating?: number;
  reviews?: number;
  price?: number;
  originalPrice?: number | null;
  discount?: number | null;
  badge?: string | null;
  badgeColor?: string | null;
  inStock?: boolean;
  rxRequired?: boolean;
  description?: string;
  ingredients?: string[];
  warnings?: string;
  imageUrl?: string;
  branchId?: string | number;
  branchName?: string;
}

interface Props {
  product: Product;
  onBack: () => void;
  onNavigate: (cat: string) => void;
}

export default function ProductDetail({ product: initialProduct, onBack, onNavigate }: Partial<Props>) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const [favorited, setFavorited] = useState(false);
  const [activeTab, setActiveTab] = useState<"Description" | "Usage" | "Reviews">("Description");
  const [product, setProduct] = useState<Product | null>(initialProduct ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function loadProduct() {
      if (initialProduct || !id) {
        return;
      }

      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/v1/products/${encodeURIComponent(id)}`);
        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();
        setProduct({
          productId: data.productId,
          productName: data.productName,
          fullName: data.productName,
          variant: data.packSize || data.dosageForm || "",
          brandName: data.brandName,
          rating: 4.7,
          reviews: 120,
          price: data.price ?? data.minPrice ?? 0,
          originalPrice: data.discountPrice ?? null,
          discount: null,
          badge: data.status === "OUT_OF_STOCK" ? "Out of stock" : data.isPrescriptionRequired ? "Rx Required" : null,
          badgeColor: data.status === "OUT_OF_STOCK" ? "#DC2626" : data.isPrescriptionRequired ? "#DC2626" : "#2563EB",
          inStock: data.stockQuantity == null || data.stockQuantity > 0,
          rxRequired: data.isPrescriptionRequired ?? false,
          description: data.description ?? "",
          ingredients: [],
          warnings: "Follow package instructions and consult your physician if symptoms persist.",
          imageUrl: data.imageUrl,
          branchId: data.branchId || "1",
          branchName: data.branchName || "Unknown Pharmacy",
        });
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : "Unable to load product.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id, initialProduct]);

  const handleBack = onBack ?? (() => navigate(-1));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">Loading product...</div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-700">{error}</div>
    );
  }

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.productId,
      name: product.productName,
      price: product.price ?? 0,
      branchId: product.branchId || "1",
      branchName: product.branchName || "Unknown Pharmacy",
      distance: "1.2 km",
      quantity: qty,
      format: product.variant ?? "",
      requiresPrescription: product.rxRequired ?? false,
      imageUrl: product.imageUrl,
    });
    toast.success(`${qty} × ${product.productName} added to cart`);
    navigate("/cart");
  };

  return (
    <div className="relative flex flex-col bg-white" style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}>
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

      <div className="flex items-center justify-between px-4 py-3">
        <button onClick={handleBack}>
          <BackArrowIcon />
        </button>
        <span className="text-[16px] font-bold text-gray-900">{product.productName}</span>
        <div className="flex items-center gap-3">
          <button>
            <ShareIcon />
          </button>
          <button onClick={() => setFavorited(!favorited)}>
            <HeartIcon filled={favorited} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar" style={{ paddingBottom: 100 }}>
        <div className="mx-4 rounded-2xl bg-gray-50 flex flex-col items-center py-6" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
          <div style={{ width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.productName} className="max-h-full max-w-full object-contain" />
            ) : (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center text-sm text-gray-400">
                No image available
              </div>
            )}
          </div>
          <div className="flex gap-1.5 mt-8">
            <div className="w-4 h-1.5 rounded-full" style={{ background: "hsl(var(--primary))" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
            <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          </div>
        </div>

        <div className="px-5 pt-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h2 className="text-[20px] font-bold text-gray-900 leading-tight flex-1">{product.fullName || product.productName}</h2>
            {product.badge && (
              <span className="text-[10px] font-bold px-2 py-1 rounded-md text-white flex-shrink-0 mt-0.5" style={{ background: product.badgeColor ?? "#2563EB" }}>
                {product.badge}
              </span>
            )}
          </div>
          <p className="text-[13px] text-gray-400 mb-0.5">{product.variant || product.brandName || ""}</p>
          <p className="text-[13px] text-gray-400 mb-3">{product.brandName || ""}</p>

          <div className="flex items-center gap-1.5 mb-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <StarIcon key={s} filled={s <= Math.round(product.rating ?? 0)} />
            ))}
            <span className="text-[13px] font-semibold text-gray-700">{(product.rating ?? 0).toFixed(1)}</span>
            <span className="text-[13px] text-gray-400">({product.reviews ?? 0} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <span className="text-[24px] font-bold" style={{ color: "hsl(var(--primary))" }}>SAR {(product.price ?? 0).toFixed(2)}</span>
            {product.originalPrice != null && (
              <span className="text-[14px] text-gray-400 line-through">SAR {product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5 mb-4">
            <div className="w-2 h-2 rounded-full" style={{ background: "hsl(var(--primary))" }} />
            <span className="text-[13px] text-gray-600">{product.inStock ? "In Stock" : "Out of stock"}</span>
          </div>

          {product.rxRequired && (
            <div className="rounded-xl px-4 py-3 mb-4 flex gap-3 items-start" style={{ background: "#FFF7ED", border: "1px solid #FED7AA" }}>
              <WarningCircleIcon />
              <div>
                <p className="text-[13px] font-semibold text-orange-700 mb-0.5">Prescription Required</p>
                <p className="text-[12px] text-orange-500 mb-1.5">You'll need to upload a valid prescription before checkout</p>
                <button className="text-[12px] font-bold" style={{ color: "#F97316" }}>
                  Upload prescription now
                </button>
              </div>
            </div>
          )}

          <div className="flex border-b border-gray-100 mb-4">
            {(["Description", "Usage", "Reviews"] as const).map((tab) => (
              <button
                key={tab}
                className="flex-1 pb-2.5 text-[14px] font-semibold"
                style={{
                  color: activeTab === tab ? "hsl(var(--primary))" : "#9CA3AF",
                  borderBottom: activeTab === tab ? `2px solid hsl(var(--primary))` : "2px solid transparent",
                  marginBottom: -1,
                }}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "Description" && (
            <div className="space-y-3">
              <div>
                <p className="text-[14px] font-bold text-gray-900 mb-1">Description</p>
                <p className="text-[13px] text-gray-500 leading-relaxed">{product.description || "No description available."}</p>
              </div>
              {product.ingredients && product.ingredients.length > 0 && (
                <div>
                  <p className="text-[14px] font-bold text-gray-900 mb-2">Active Ingredients</p>
                  {product.ingredients.map((ing) => (
                    <p key={ing} className="text-[13px] text-gray-500 leading-relaxed">• {ing}</p>
                  ))}
                </div>
              )}
              <div>
                <p className="text-[14px] font-bold text-gray-900 mb-1">Warnings</p>
                <p className="text-[13px] text-gray-500 leading-relaxed">{product.warnings || "Follow package instructions and consult your physician if symptoms persist."}</p>
              </div>
            </div>
          )}
          {activeTab === "Usage" && (
            <div>
              <p className="text-[14px] font-bold text-gray-900 mb-2">How to Use</p>
              <p className="text-[13px] text-gray-500 leading-relaxed">Take 1–2 tablets every 4–6 hours as needed. Do not exceed 8 tablets in 24 hours. Swallow whole with water. Do not crush or chew.</p>
            </div>
          )}
          {activeTab === "Reviews" && (
            <div className="space-y-4">
              {[{ name: "Ahmed K.", rating: 5, text: "Very effective, worked within 30 minutes." }, { name: "Sara M.", rating: 4, text: "Good product but slightly pricey." }].map((r) => (
                <div key={r.name} className="border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[13px] font-semibold text-gray-800">{r.name}</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <StarIcon key={s} filled={s <= r.rating} />
                      ))}
                    </div>
                  </div>
                  <p className="text-[12px] text-gray-500">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white px-4 pt-3 pb-8" style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.08)", zIndex: 40 }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-3 py-2">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-gray-600 font-bold text-[18px] w-6 h-6 flex items-center justify-center">−</button>
            <span className="text-[16px] font-bold text-gray-900 min-w-[20px] text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="font-bold text-[18px] w-6 h-6 flex items-center justify-center" style={{ color: "hsl(var(--primary))" }}>+</button>
          </div>
          <button onClick={handleAddToCart} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl text-white text-[15px] font-bold" style={{ background: "hsl(var(--primary))", boxShadow: `0 4px 16px hsl(var(--primary) / 0.3)` }}>
            <CartIcon />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
