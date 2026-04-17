import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  TrendingUp, 
  Settings, 
  HelpCircle, 
  LogOut,
  Store,
  User,
  ShieldAlert
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: 'Dashboard', href: '/pharmacy-dashboard', icon: LayoutDashboard },
  { name: 'Orders', href: '/pharmacy-dashboard/orders', icon: ClipboardList },
  { name: 'Inventory', href: '/pharmacy-dashboard/inventory', icon: Package },
  { name: 'Analytics', href: '/pharmacy-dashboard/reports', icon: TrendingUp },
];

const secondaryNavigation = [
  { name: 'Settings', href: '/pharmacy-dashboard/settings', icon: Settings },
  { name: 'Support', href: '/pharmacy-dashboard/support', icon: HelpCircle },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border hidden md:flex flex-col z-40">
      {/* Logo Section */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-sm group">
            <Store size={22} className="group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h1 className="font-display text-base font-bold tracking-tight">EDAH PHARMA</h1>
            <p className="text-[10px] text-muted-foreground font-medium">Pharmacy Portal</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar">
        <div className="px-3 py-2">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-2">Management</p>
        </div>
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-card" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.2 : 1.8} className="shrink-0" />
              {item.name}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white opacity-60" />
              )}
            </Link>
          );
        })}

        <div className="px-3 py-4">
            <div className="h-px bg-border w-full" />
        </div>

        {secondaryNavigation.map((item) => {
           const isActive = location.pathname === item.href;
           return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all focus:outline-none",
                  isActive 
                    ? "bg-muted text-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon size={20} className="shrink-0" />
                {item.name}
              </Link>
           );
        })}
      </nav>

      {/* Action Footer */}
      <div className="p-3">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-destructive/5 text-destructive hover:bg-destructive/10 transition-colors">
          <ShieldAlert size={20} />
          Lock Terminal
        </button>
      </div>

      {/* User Session Info */}
      <div className="p-4 border-t border-border bg-muted/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary group-hover:scale-105 transition-transform overflow-hidden border border-primary/10">
            <User size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate text-foreground leading-tight">Riviera Center</p>
            <p className="text-[10px] text-muted-foreground font-medium truncate uppercase tracking-tighter">Main Branch Pharmacist</p>
          </div>
          <button className="p-2 rounded-xl hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-all">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};
