import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { 
  BarChart3, 
  Calendar as CalendarIcon, 
  Clock, 
  Settings, 
  Users, 
  LogOut, 
  Bell, 
  Search, 
  User,
  Stethoscope,
  Plus,
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { mockDocStats } from "@/lib/doctorData";

const DoctorDashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: BarChart3, label: "Overview", path: "/doctor/dashboard" },
    { icon: CalendarIcon, label: "Appointments", path: "/doctor/dashboard/appointments" },
    { icon: Users, label: "My Patients", path: "/doctor/dashboard/patients" },
    { icon: Clock, label: "Schedule", path: "/doctor/dashboard/schedule" },
    { icon: Bell, label: "Notifications", path: "/doctor/dashboard/notifications" },
    { icon: Settings, label: "Practice Settings", path: "/doctor/dashboard/settings" },
  ];

  return (
    <div className="min-h-screen bg-background font-body relative">
      {/* Sidebar - Matching AppSidebar EXACTLY */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border hidden md:flex flex-col z-40">
        <div className="p-5 border-b border-border">
          <Link to="/doctor/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-card">
              <Stethoscope size={22} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-display text-base font-bold tracking-tight">EDAH-PHARMA</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Physician Portal</p>
            </div>
          </Link>
        </div>
        
        <nav className="flex-1 p-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Practice Pulse - Standardized */}
        <div className="p-3 border-t border-border space-y-3">
          <div className="p-4 bg-muted/50 rounded-2xl border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Today</span>
              <span className="text-xs font-bold text-primary">{mockDocStats?.todayEarnings?.toLocaleString()} FCFA</span>
            </div>
            <div className="w-full bg-border h-1 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[70%]" />
            </div>
          </div>
          
          <button 
            onClick={() => navigate("/doctor/login")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
          >
            <LogOut size={18} />
            Logout Practice
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="md:ml-64 pb-20 md:pb-0 min-h-screen flex flex-col">
        {/* Top Header - Matching AppLayout EXACTLY */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border px-6 md:px-8 py-3 md:py-4 h-16 md:h-20 flex items-center">
          <div className="flex items-center justify-between w-full">
            <div>
              <div className="md:hidden flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <span className="text-primary-foreground font-display font-bold text-[10px]">EP</span>
                </div>
                <span className="font-display font-bold text-base tracking-tight text-foreground">EDAH-PHARMA</span>
              </div>
              <div className="hidden md:block">
                <h1 className="font-display text-xl font-bold">Doctor Dashboard</h1>
                <p className="text-sm text-muted-foreground mt-0.5">Manage your practice and patients</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden lg:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input 
                  placeholder="Search records..." 
                  className="h-10 pl-9 pr-4 rounded-xl bg-muted border-0 text-sm focus:ring-2 focus:ring-primary/30 w-64 transition-shadow outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <button className="relative p-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
                  <Bell size={18} className="text-muted-foreground" />
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-[9px] font-bold flex items-center justify-center">3</span>
                </button>
                <button className="p-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-sm">
                  <Plus size={18} />
                </button>
              </div>
              
              <div className="h-8 w-[1px] bg-border mx-2" />
              
              <div className="flex items-center gap-3">
                 <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-foreground leading-none">Dr. Bakayoko</p>
                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1">General MD</p>
                 </div>
                 <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-sm">
                    <User size={20} />
                 </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content View - Standardized Spacing */}
        <main className="flex-1 p-4 md:p-8">
           <div className="max-w-[1600px] mx-auto">
             <Outlet />
           </div>
        </main>
      </div>
    </div>
  );
};

export default DoctorDashboardLayout;
