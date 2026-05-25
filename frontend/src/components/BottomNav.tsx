import {
  HomeNavIcon,
  HealthNavIcon,
  OrdersNavIcon,
  CartNavIcon,
  ProfileNavIcon,
} from "./Icons";

const G = "#00B887";

interface Props {
  activeTab?: string;
  onChange?: (tab: string) => void;
  cartBadge?: number;
  bgColor?: string;
}

const TABS = [
  { id: "home",    label: "Home" },
  { id: "health",  label: "Health" },
  { id: "orders",  label: "Orders" },
  { id: "cart",    label: "Cart", badge: 2 },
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
  activeTab = "home",
  onChange,
  cartBadge = 2,
  bgColor = "#F5F7FA",
}: Props) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 flex flex-col items-center"
      style={{ paddingBottom: 10, background: bgColor }}
    >
      <div
        className="flex items-center justify-around"
        style={{
          background: "white",
          borderRadius: 32,
          width: "calc(100% - 32px)",
          paddingTop: 10,
          paddingBottom: 10,
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
        }}
      >
        {TABS.map((item) => {
          const active = item.id === activeTab;
          const badge = item.id === "cart" ? cartBadge : 0;
          return (
            <button
              key={item.id}
              onClick={() => onChange?.(item.id)}
              className="flex flex-col items-center gap-0.5 relative"
              style={{ minWidth: 52 }}
            >
              <div className="relative">
                <TabIcon id={item.id} active={active} />
                {badge > 0 && (
                  <div
                    className="absolute -top-1.5 -right-1.5 flex items-center justify-center text-white font-bold"
                    style={{
                      background: G,
                      borderRadius: 999,
                      minWidth: 16,
                      height: 16,
                      fontSize: 9,
                      paddingInline: 3,
                      border: "1.5px solid white",
                    }}
                  >
                    {badge}
                  </div>
                )}
              </div>
              <span
                className="text-[10px] font-semibold"
                style={{ color: active ? G : "#9CA3AF" }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
      {/* iOS home indicator */}
      <div
        style={{
          width: 120,
          height: 4,
          background: "#1C1C1E",
          borderRadius: 4,
          marginTop: 6,
          opacity: 0.18,
        }}
      />
    </div>
  );
}
