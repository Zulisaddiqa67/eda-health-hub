
import { Search, Bell, Moon, Sun, Monitor } from "lucide-react";

export const Header = () => {
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search orders, inventory, or customers..."
            className="w-full bg-muted/50 border-0 h-10 pl-10 pr-4 rounded-xl text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all outline-none font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Store Status Toggle */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 border border-success/20 rounded-full">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-[10px] font-black text-success uppercase tracking-wider">Store Open</span>
        </div>

        <div className="h-6 w-[1px] bg-border mx-2" />

        <button className="p-2 text-muted-foreground hover:bg-muted rounded-xl transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-card" />
        </button>
        
        <div className="flex items-center gap-1 bg-muted p-1 rounded-xl">
           <button className="p-1.5 text-muted-foreground hover:bg-card hover:text-foreground rounded-lg transition-all">
             <Sun size={16} />
           </button>
           <button className="p-1.5 bg-card text-foreground shadow-sm rounded-lg transition-all">
             <Moon size={16} />
           </button>
        </div>
      </div>
    </header>
  );
};
