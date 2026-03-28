import { Home, Building2, Package, Stethoscope, User, LogOut, Bell, Shield, ChevronDown } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Building2, label: "Pharmacies", path: "/pharmacies" },
  { icon: Package, label: "Orders", path: "/orders" },
  { icon: Stethoscope, label: "Consult", path: "/consult" },
  { icon: User, label: "Profile", path: "/profile" },
];

const AppSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border flex flex-col z-40">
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
          return (
            <motion.button
              key={item.path}
              onClick={() => navigate(item.path)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              {item.label}
            </motion.button>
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
            <p className="text-sm font-semibold truncate">Amara Koné</p>
            <p className="text-[10px] text-muted-foreground">Client Account</p>
          </div>
          <button className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <LogOut size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
