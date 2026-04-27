import { LogOut, Shield, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { getSidebarNavigation } from "@/config/routes.config";

const AppSidebar = () => {
  const navItems = getSidebarNavigation("client").sort((a, b) => a.order - b.order);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border hidden md:flex flex-col z-40">
      {/* Logo */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-display font-bold text-sm">EP</span>
          </div>
          <div>
            <h1 className="font-display text-base font-bold tracking-tight">EDAH-PHARMA</h1>
            <p className="text-[10px] text-muted-foreground">Healthcare Delivery</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Emergency */}
      <div className="p-3">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors">
          <Shield size={20} />
          Emergency SOS
        </button>
      </div>

      {/* User */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
            <User size={18} className="text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{user?.fullName || user?.email || "Guest"}</p>
            <p className="text-[10px] text-muted-foreground capitalize">
              {user?.role?.replace(/_/g, ' ').toLowerCase() || "Client account"}
            </p>
          </div>
          <button 
            onClick={handleLogout}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
          >
            <LogOut size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
