import { Search, Bell, Moon, Sun, Globe, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export const Header = () => {
  const { language, toggleLanguage } = useLanguage();
  
  return (
    <header className="h-16 md:h-20 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 transition-all duration-300">
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search orders or inventory..."
            className="w-full bg-muted/50 border border-transparent h-11 ps-10 pe-4 rounded-xl text-sm focus:bg-card focus:border-border focus:ring-4 focus:ring-primary/5 transition-all outline-none font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-6">
        {/* Store Status Toggle */}
        <div className="hidden lg:flex items-center gap-2.5 px-4 h-10 bg-success/5 border border-success/20 rounded-xl transition-all hover:bg-success/10 cursor-pointer">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
          <span className="text-[10px] font-bold text-success uppercase tracking-widest">Store Online</span>
        </div>

        <div className="h-8 w-px bg-border hidden sm:block" />

        <div className="flex items-center gap-1 md:gap-2">
            <button 
              onClick={toggleLanguage}
              className="h-9 px-3 md:h-10 flex items-center gap-2 text-muted-foreground hover:bg-muted rounded-xl transition-all border border-transparent hover:border-border text-[10px] font-bold uppercase tracking-widest"
            >
              <Globe size={16} />
              <span>{language === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <button className="h-9 w-9 md:h-10 md:w-10 flex items-center justify-center text-muted-foreground hover:bg-muted rounded-xl transition-all relative border border-transparent hover:border-border">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background shadow-sm" />
            </button>
            <button className="h-9 w-9 md:h-10 md:w-10 flex items-center justify-center text-muted-foreground hover:bg-muted rounded-xl transition-all border border-transparent hover:border-border">
                <Settings size={18} />
            </button>
        </div>
        
        <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-xl border border-border">
           <button className="p-1.5 text-muted-foreground hover:bg-card hover:text-foreground rounded-lg transition-all">
             <Sun size={14} />
           </button>
           <button className="p-1.5 bg-card text-primary shadow-sm rounded-lg transition-all border border-border/50">
             <Moon size={14} />
           </button>
        </div>
      </div>
    </header>
  );
};
