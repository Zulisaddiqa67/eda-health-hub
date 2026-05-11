import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { getSidebarNavigation } from "@/config/routes.config";

export const Sidebar = () => {
  const allLinks = getSidebarNavigation("branch");
  const navigation = allLinks.filter(link => link.group === "main");
  const secondaryNavigation = allLinks.filter(link => link.group === "secondary");

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path: string) => {
    if (path === "/branch-dashboard") return location.pathname === "/branch-dashboard";
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="fixed inset-y-0 start-0 w-64 bg-white border-e border-border hidden md:flex flex-col z-40">
      {/* Logo Section */}
      <div className="px-5 py-4 border-b border-border">
        <img src="/logo-full.png" alt="EDAH-PHARMA" className="h-10 w-auto object-contain" />
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto custom-scrollbar">
        {navigation.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? "bg-primary text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Icon size={18} strokeWidth={active ? 2.2 : 1.8} className="shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge !== undefined && (
                <span className={cn(
                  "text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center leading-none",
                  active ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
                )}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Secondary Navigation */}
      <div className="px-3 pb-3 space-y-0.5 border-t border-border pt-3">
        {secondaryNavigation.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
                active
                  ? "bg-primary text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Icon size={18} strokeWidth={1.8} className="shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* User Session Info */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden shrink-0">
            <User size={18} className="text-slate-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-foreground leading-tight">{user?.fullName || "Chain Admin"}</p>
            <p className="text-[11px] text-muted-foreground truncate">{user?.email || ""}</p>
          </div>
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-all"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
};
