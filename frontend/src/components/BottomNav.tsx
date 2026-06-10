import { useLocation, useNavigate } from "react-router-dom";
import {
  HomeNavIcon,
  HealthNavIcon,
  OrdersNavIcon,
  CartNavIcon,
  ProfileNavIcon,
} from "./Icons";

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
  cartBadge = 2,
  fixed = true,
}: Props) {
  const location = useLocation();
  const navigate = useNavigate();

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

  return (
    <>
      {/* SVG filter for liquid glass distortion */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id="liquid-glass" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.012"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale="8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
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
          style={{
            width: "calc(100% - 28px)",
            maxWidth: 460,
          }}
        >
          {/* Outer glow */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-[36px] pointer-events-none"
            style={{
              boxShadow:
                "0 24px 60px -16px rgba(15, 23, 42, 0.35), 0 8px 24px -8px rgba(15, 23, 42, 0.18)",
            }}
          />

          {/* Glass capsule */}
          <div
            className="relative overflow-hidden rounded-[36px]"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.25) 50%, rgba(255,255,255,0.45) 100%)",
              backdropFilter: "blur(22px) saturate(180%)",
              WebkitBackdropFilter: "blur(22px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.55)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(255,255,255,0.25), inset 0 0 30px rgba(255,255,255,0.18)",
            }}
          >
            {/* Liquid distortion layer */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-60 pointer-events-none"
              style={{
                background:
                  "radial-gradient(120% 80% at 20% 0%, rgba(255,255,255,0.6), transparent 60%), radial-gradient(120% 80% at 80% 100%, rgba(255,255,255,0.4), transparent 60%)",
                filter: "url(#liquid-glass)",
                mixBlendMode: "screen",
              }}
            />

            {/* Specular highlight on top edge */}
            <div
              aria-hidden
              className="absolute left-6 right-6 top-0 h-px pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)",
              }}
            />

            {/* Liquid active pill indicator */}
            {activeIndex >= 0 && (
              <div
                className="absolute top-1.5 bottom-1.5 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
                style={{
                  width: `calc((100% - 12px) / ${TABS.length})`,
                  left: `calc(6px + ((100% - 12px) / ${TABS.length}) * ${activeIndex})`,
                }}
              >
                <div
                  className="w-full h-full rounded-[28px]"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(255,255,255,0.65))",
                    boxShadow:
                      "0 6px 18px -6px hsl(var(--primary) / 0.45), inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(0,0,0,0.05)",
                    border: "1px solid rgba(255,255,255,0.8)",
                  }}
                />
              </div>
            )}

            {/* Tabs */}
            <div className="relative flex items-center px-1.5 py-2">
              {TABS.map((item) => {
                const active = item.id === resolvedActiveTab;
                const badge = item.id === "cart" ? cartBadge : 0;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 relative transition-transform active:scale-90"
                  >
                    <div
                      className="relative transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                      style={{
                        transform: active ? "translateY(-2px) scale(1.05)" : "none",
                      }}
                    >
                      <TabIcon id={item.id} active={active} />
                      {badge > 0 && (
                        <div
                          className="absolute -top-1.5 -right-2 flex items-center justify-center text-white font-bold"
                          style={{
                            background:
                              "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary) / 0.85))",
                            borderRadius: 999,
                            minWidth: 16,
                            height: 16,
                            fontSize: 9,
                            paddingInline: 4,
                            border: "1.5px solid rgba(255,255,255,0.95)",
                            boxShadow: "0 2px 6px hsl(var(--primary) / 0.4)",
                          }}
                        >
                          {badge}
                        </div>
                      )}
                    </div>
                    <span
                      className="text-[10px] font-semibold transition-colors duration-300"
                      style={{
                        color: active ? "hsl(var(--primary))" : "#6B7280",
                        textShadow: active
                          ? "0 1px 0 rgba(255,255,255,0.6)"
                          : "none",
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
