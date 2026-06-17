import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
  HomeNavIcon,
  HealthNavIcon,
  OrdersNavIcon,
  CartNavIcon,
  ProfileNavIcon,
} from "./Icons";
import { useCart } from "../context/CartContext";

interface Props {
  activeTab?: string;
  onChange?: (tab: string) => void;
  cartBadge?: number;
  fixed?: boolean;
}

const TABS = [
  { id: "home", label: "Home" },
  { id: "health", label: "Health" },
  { id: "orders", label: "Orders" },
  { id: "cart", label: "Cart" },
  { id: "profile", label: "Profile" },
];

function TabIcon({ id, active }: { id: string; active: boolean }) {
  if (id === "home") return <HomeNavIcon active={active} />;
  if (id === "health") return <HealthNavIcon active={active} />;
  if (id === "orders") return <OrdersNavIcon active={active} />;
  if (id === "cart") return <CartNavIcon active={active} />;
  return <ProfileNavIcon active={active} />;
}

export default function BottomNav({
  activeTab,
  onChange,
  cartBadge,
  fixed = true,
}: Props) {
  const { cartItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const dynamicCartBadge = cartBadge !== undefined 
    ? cartBadge 
    : cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const getActiveTabFromPath = (path: string): string => {
    const p = path.toLowerCase();
    if (p.startsWith("/health")) return "health";
    if (
      p.startsWith("/orders") ||
      p.startsWith("/track-order") ||
      p.startsWith("/order-completed") ||
      p.startsWith("/order-success")
    )
      return "orders";
    if (p.startsWith("/cart")) return "cart";
    if (p.startsWith("/profile")) return "profile";
    return "home";
  };

  const resolvedActiveTab = activeTab || getActiveTabFromPath(location.pathname);
  const activeIndex = TABS.findIndex((t) => t.id === resolvedActiveTab);

  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const [prevIndex, setPrevIndex] = useState(activeIndex);
  const [isAnimating, setIsAnimating] = useState(false);

  const measure = () => {
    const el = tabRefs.current[activeIndex];
    const c = containerRef.current;
    if (!el || !c) return;
    const er = el.getBoundingClientRect();
    const cr = c.getBoundingClientRect();
    setPill({ x: er.left - cr.left, w: er.width });
  };

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  useEffect(() => {
    if (prevIndex !== activeIndex) {
      setIsAnimating(true);
      const t = setTimeout(() => {
        setIsAnimating(false);
        setPrevIndex(activeIndex);
      }, 620);
      return () => clearTimeout(t);
    }
  }, [activeIndex, prevIndex]);

  const handleTabClick = (tabId: string) => {
    if (onChange) {
      onChange(tabId);
    } else {
      if (tabId === "home") navigate("/");
      else if (tabId === "health") navigate("/health");
      else if (tabId === "orders") navigate("/orders");
      else if (tabId === "cart") navigate("/cart");
      else if (tabId === "profile") navigate("/profile");
    }
  };

  // Liquid stretch: when moving, the pill stretches between prev and current
  const prevEl = tabRefs.current[prevIndex];
  const currEl = tabRefs.current[activeIndex];
  let liquidX = pill.x;
  let liquidW = pill.w;
  if (isAnimating && prevEl && currEl && containerRef.current) {
    const cr = containerRef.current.getBoundingClientRect();
    const pr = prevEl.getBoundingClientRect();
    const ar = currEl.getBoundingClientRect();
    const left = Math.min(pr.left, ar.left) - cr.left;
    const right = Math.max(pr.right, ar.right) - cr.left;
    liquidX = left;
    liquidW = right - left;
  }

  return (
    <>
      {/* SVG filter for goo / liquid metaball effect */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 22 -11"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
          <filter id="liquid-distort">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015"
              numOctaves="2"
              seed="3"
            />
            <feDisplacementMap in="SourceGraphic" scale="6" />
          </filter>
        </defs>
      </svg>

      <div
        className={`${
          fixed ? "fixed md:hidden z-50" : "absolute z-40"
        } bottom-0 left-0 right-0 flex flex-col items-center pointer-events-none`}
        style={{ paddingBottom: "max(14px, env(safe-area-inset-bottom))" }}
      >
        <div
          className="relative pointer-events-auto"
          style={{ width: "calc(100% - 28px)", maxWidth: 460 }}
        >
          {/* Outer ambient shadow */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              boxShadow:
                "0 28px 60px -18px rgba(15, 23, 42, 0.45), 0 10px 24px -10px rgba(15, 23, 42, 0.22)",
            }}
          />

          {/* Glass pill capsule (iOS 26 Phone style) */}
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-full"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0.55) 100%)",
              backdropFilter: "blur(28px) saturate(200%)",
              WebkitBackdropFilter: "blur(28px) saturate(200%)",
              border: "1px solid rgba(255,255,255,0.7)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(0,0,0,0.05), inset 0 0 24px rgba(255,255,255,0.2)",
            }}
          >
            {/* refracted color wash */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-50 pointer-events-none"
              style={{
                background:
                  "radial-gradient(60% 100% at 10% 0%, hsl(var(--primary) / 0.18), transparent 60%), radial-gradient(60% 100% at 95% 100%, rgba(99,102,241,0.18), transparent 60%)",
                filter: "url(#liquid-distort)",
              }}
            />

            {/* Specular top edge */}
            <div
              aria-hidden
              className="absolute left-8 right-8 top-0 h-px pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,1), transparent)",
              }}
            />

            {/* Liquid sliding pill (with goo stretch) */}
            <div
              aria-hidden
              className="absolute inset-y-0 pointer-events-none"
              style={{ filter: "url(#liquid-goo)" }}
            >
              <div
                className="absolute top-1.5 bottom-1.5"
                style={{
                  left: liquidX,
                  width: liquidW,
                  transition:
                    "left 580ms cubic-bezier(0.7, -0.2, 0.2, 1.4), width 580ms cubic-bezier(0.7, -0.2, 0.2, 1.4)",
                }}
              >
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(225,240,255,0.55) 45%, rgba(190,220,245,0.45) 100%)",
                    boxShadow:
                      "0 8px 22px -6px rgba(120,170,210,0.45), 0 0 18px rgba(255,255,255,0.6), inset 0 1px 0 rgba(255,255,255,1), inset 0 -2px 6px rgba(160,200,230,0.35), inset 0 0 12px rgba(255,255,255,0.55)",
                    border: "1px solid rgba(255,255,255,0.85)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                  }}
                />
              </div>
            </div>

            {/* Pill specular highlight (rides on top of liquid) */}
            <div
              className="absolute top-1.5 bottom-1.5 pointer-events-none"
              style={{
                left: pill.x,
                width: pill.w,
                transition:
                  "left 520ms cubic-bezier(0.34, 1.56, 0.64, 1), width 520ms cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div
                className="absolute left-3 right-3 top-1 h-1/3 rounded-full"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.55), transparent)",
                }}
              />
            </div>

            {/* Tabs */}
            <div className="relative flex items-center px-1.5 py-2">
              {TABS.map((item, idx) => {
                const active = item.id === resolvedActiveTab;
                const badge = item.id === "cart" ? dynamicCartBadge : 0;
                return (
                  <button
                    key={item.id}
                    ref={(el) => (tabRefs.current[idx] = el)}
                    onClick={() => handleTabClick(item.id)}
                    className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2 relative transition-transform active:scale-90"
                  >
                    <div
                      className="relative"
                      style={{
                        transform: active
                          ? "translateY(-1px) scale(1.08)"
                          : "scale(1)",
                        transition:
                          "transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                        color: active ? "hsl(var(--primary))" : "#4B5563",
                      }}
                    >
                      <TabIcon id={item.id} active={active} />
                      {badge > 0 && (
                        <div
                          className="absolute -top-1.5 -right-2 flex items-center justify-center text-white font-bold"
                          style={{
                            background:
                              "linear-gradient(135deg, #FF3B30, #FF6B5A)",
                            borderRadius: 999,
                            minWidth: 16,
                            height: 16,
                            fontSize: 9,
                            paddingInline: 4,
                            border: "1.5px solid rgba(255,255,255,0.95)",
                            boxShadow: "0 2px 6px rgba(255,59,48,0.45)",
                          }}
                        >
                          {badge}
                        </div>
                      )}
                    </div>
                    <span
                      className="text-[10px] font-semibold"
                      style={{
                        color: active ? "hsl(var(--primary))" : "#6B7280",
                        textShadow: active
                          ? "0 1px 0 rgba(255,255,255,0.7)"
                          : "none",
                        transition: "color 400ms ease",
                      }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* iOS home indicator */}
          <div className="flex justify-center mt-2">
            <div
              style={{
                width: 120,
                height: 4,
                background: "#1C1C1E",
                borderRadius: 4,
                opacity: 0.22,
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
