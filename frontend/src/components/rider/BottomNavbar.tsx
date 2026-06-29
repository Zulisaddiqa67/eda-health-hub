import { NavLink } from "react-router-dom";

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#00B67A" : "#9CA3AF"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const LedgerIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#00B67A" : "#9CA3AF"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const OrdersIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#00B67A" : "#9CA3AF"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors">
    <path d="M6 10V6a6 6 0 0 1 12 0v4" />
    <path d="M3 10h18l-1.5 9a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2L3 10z" />
  </svg>
);

const ProfileIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#00B67A" : "#9CA3AF"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const items = [
  { label: "Home", to: "/rider", IconComponent: HomeIcon },
  { label: "Ledger", to: "/rider/ledger", IconComponent: LedgerIcon },
  { label: "Orders", to: "/rider/order", IconComponent: OrdersIcon },
  { label: "Profile", to: "/rider/profile", IconComponent: ProfileIcon },
];

export default function BottomNavbar() {
  return (
    <div className="fixed bottom-5 inset-x-0 px-4 z-50 pointer-events-none">
      <nav className="mx-auto max-w-sm rounded-[2rem] bg-white/95 backdrop-blur-xl py-3 px-6 shadow-xl border border-slate-100 flex items-center justify-between pointer-events-auto">
        {items.map(({ label, to, IconComponent }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] font-extrabold transition-all duration-300 ${
                isActive ? "text-[#00B67A] scale-105" : "text-[#9CA3AF] hover:text-[#111827]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <IconComponent active={isActive} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
