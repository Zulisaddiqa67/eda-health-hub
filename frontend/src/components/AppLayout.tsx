import { ReactNode, useState } from "react";
import AppSidebar from "./AppSidebar";
import { Bell, Search, ShoppingCart, Globe } from "lucide-react";
import UnifiedCart from "./UnifiedCart";
import BottomNav from "./BottomNav";
import ActiveOrderBanner from "./ActiveOrderBanner";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

interface AppLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  hideBottomNav?: boolean;
  hideHeader?: boolean;
  headerActions?: ReactNode;
}

const AppLayout = ({ children, title, subtitle, hideBottomNav, hideHeader, headerActions }: AppLayoutProps) => {
  const [showCart, setShowCart] = useState(false);
  const { cartItems, setCartItems } = useCart();
  const { language, toggleLanguage } = useLanguage();

  const handleSearchClick = () => { // TODO: This seems to mock cart items, should be a real search
    setCartItems([
      { id: 1, name: "Doliprane 1000mg", format: "Box of 8 tablets", price: 1500, branchId: 1, branchName: "Pharma Santé", distance: "1.2 km", quantity: 1, requiresPrescription: false },
      { id: 2, name: "Amoxicillin 500mg", format: "Box of 12 capsules", price: 2500, branchId: 1, branchName: "Pharma Santé", distance: "1.2 km", quantity: 1, requiresPrescription: true },
      { id: 3, name: "Vitamin C Upsa", format: "Effervescent tubes", price: 1200, branchId: 1, branchName: "Pharma Santé", distance: "1.2 km", quantity: 1, requiresPrescription: false },
      { id: 4, name: "Ventolin Inhaler", format: "100mcg - 200 doses", price: 4500, branchId: 2, branchName: "Etoile Branch", distance: "2.5 km", quantity: 1, requiresPrescription: true }
    ]);
    setShowCart(true);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <AppSidebar />
      <div className="md:ms-64 pb-20 md:pb-0">
        {/* Top Bar */}
        {!hideHeader && (
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border px-6 md:px-8 py-3 md:py-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="md:hidden flex items-center">
                  <img src="/logo-full.png" alt="EDAH-PHARMA" className="h-8 w-auto object-contain" />
                </div>
                <div className="hidden md:block">
                  <h1 className="font-display text-xl font-bold">{title}</h1>
                  {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {headerActions}
                <div className="relative hidden md:block">
                  <Search size={16} className="absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    placeholder="Search..."
                    onClick={handleSearchClick}
                    className="h-10 ps-9 pe-4 rounded-xl bg-muted border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 w-64 transition-shadow cursor-default"
                    readOnly
                  />
                </div>
                
                <button 
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors text-xs font-bold uppercase tracking-wider text-muted-foreground"
                >
                  <Globe size={16} />
                  <span>{language === 'en' ? 'AR' : 'EN'}</span>
                </button>

                <button onClick={() => setShowCart(true)} className="relative p-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
                  <ShoppingCart size={18} className="text-muted-foreground" />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground rounded-full text-[9px] font-bold flex items-center justify-center">
                      {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                    </span>
                  )}
                </button>
                <button className="relative p-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
                  <Bell size={18} className="text-muted-foreground" />
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-[9px] font-bold flex items-center justify-center">2</span>
                </button>
              </div>
            </div>
          </header>
        )}
        <main className="px-4 py-6 md:p-8">
          {showCart ? <UnifiedCart onBack={() => setShowCart(false)} /> : children}
        </main>
        {!hideBottomNav && (
          <div className="fixed bottom-0 left-0 right-0 md:left-64 z-40 pointer-events-none">
            <div className="pointer-events-auto">
              <ActiveOrderBanner />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppLayout;
