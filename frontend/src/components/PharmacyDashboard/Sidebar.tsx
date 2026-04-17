
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  ClipboardList, 
  TrendingUp, 
  Settings, 
  HelpCircle, 
  LogOut,
  Store
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: 'Overview', href: '/pharmacy-dashboard', icon: LayoutDashboard },
  { name: 'Order Management', href: '/pharmacy-dashboard/orders', icon: ClipboardList },
  { name: 'Product Catalog', href: '/pharmacy-dashboard/inventory', icon: Package },
  { name: 'Reports', href: '/pharmacy-dashboard/reports', icon: TrendingUp },
];

const secondaryNavigation = [
  { name: 'Settings', href: '/pharmacy-dashboard/settings', icon: Settings },
  { name: 'Support', href: '/pharmacy-dashboard/support', icon: HelpCircle },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col w-64 border-r border-border bg-card h-full">
      <div className="flex items-center gap-3 px-6 h-16 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-sm">
          <Store size={20} />
        </div>
        <span className="font-display font-black text-sm tracking-tight">EDAH PHARMA</span>
      </div>

      <div className="flex-1 flex flex-col pt-6 overflow-y-auto">
        <nav className="flex-1 px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "group flex items-center px-3 py-2 text-sm font-bold rounded-xl transition-all",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className={cn(
                  "mr-3 h-5 w-5 shrink-0",
                  isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                )} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-3 pb-6 space-y-1">
           <div className="px-3 py-2 mb-2">
             <div className="h-[1px] bg-border" />
           </div>
          {secondaryNavigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="group flex items-center px-3 py-2 text-sm font-bold text-muted-foreground rounded-xl hover:bg-muted hover:text-foreground transition-all"
            >
              <item.icon className="mr-3 h-5 w-5 shrink-0" />
              {item.name}
            </Link>
          ))}
          <button
            className="w-full group flex items-center px-3 py-2 text-sm font-bold text-destructive rounded-xl hover:bg-destructive/10 transition-all"
            onClick={() => console.log('logout')}
          >
            <LogOut className="mr-3 h-5 w-5 shrink-0" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-black text-primary">
            RD
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black truncate text-foreground">Riviera Dashboard</p>
            <p className="text-[10px] text-muted-foreground truncate">Pharmacie du Plateau</p>
          </div>
        </div>
      </div>
    </div>
  );
};
