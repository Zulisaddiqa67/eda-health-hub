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
  ChevronRight,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { mockDocStats } from "@/lib/doctorData";

const DoctorDashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [date, setDate] = useState<Date | undefined>(new Date());

  const menuItems = [
    { icon: BarChart3, label: "Overview", path: "/doctor/dashboard" },
    { icon: CalendarIcon, label: "Appointments", path: "/doctor/dashboard/appointments" },
    { icon: Users, label: "My Patients", path: "/doctor/dashboard/patients" },
    { icon: Clock, label: "Schedule", path: "/doctor/dashboard/schedule" },
    { icon: Bell, label: "Notifications", path: "/doctor/dashboard/notifications" },
    { icon: Settings, label: "Practice Settings", path: "/doctor/dashboard/settings" },
  ];

  return (
    <div className="doctor-portal flex h-screen bg-[#f8fafc] font-body overflow-hidden relative">
      {/* Background Atmosphere */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />

      {/* Sidebar */}
      <aside className="w-[280px] bg-white border-r border-slate-200/60 flex flex-col p-6 overflow-y-auto custom-scrollbar shrink-0 z-20 shadow-xl shadow-indigo-900/[0.02]">
        <Link to="/doctor/dashboard" className="flex items-center gap-3 mb-12 group pl-2">
          <div className="w-11 h-11 rounded-[1.25rem] bg-primary flex items-center justify-center text-white glow-primary transform -rotate-3 group-hover:rotate-0 transition-all duration-500">
            <Stethoscope size={24} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-[15px] font-black italic text-slate-900 group-hover:text-primary transition-colors uppercase tracking-tight leading-none">EDAH-PHARMA</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5 opacity-60">Physician Portal</p>
          </div>
        </Link>

        <nav className="space-y-1.5 mb-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-4 ml-3 italic opacity-60">Menu</h3>
          {menuItems.map((item) => {
             const Icon = item.icon;
             const isActive = location.pathname === item.path;
             return (
               <Link 
                 key={item.path} 
                 to={item.path}
                 className={cn(
                   "flex items-center justify-between px-4 py-3.5 rounded-2xl group transition-all duration-300 relative",
                   isActive ? "bg-primary text-white glow-primary depth-2" : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                 )}
               >
                 <div className="flex items-center gap-4">
                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} className={cn(isActive ? "animate-pulse" : "")} />
                    <span className="text-[11px] font-black uppercase tracking-widest">{item.label}</span>
                 </div>
                 {isActive && <ChevronRight size={14} strokeWidth={4} className="animate-in slide-in-from-left-2" />}
               </Link>
             );
          })}
        </nav>

        {/* Quick Stats Sidebar Card */}
        <div className="mb-10 space-y-4">
           <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 ml-3 italic opacity-60">Health Calendar</h3>
           <div className="bg-slate-50/50 border border-slate-100 rounded-[2rem] p-2 glass">
             <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-2xl border-0 p-2"
              />
           </div>
        </div>

        <div className="space-y-4 mb-4">
           <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 ml-3 italic opacity-60">Practice Pulse</h3>
           <div className="grid grid-cols-2 gap-3 pb-4">
              <div className="bg-indigo-50/40 p-5 rounded-[1.75rem] border border-indigo-100/50 group hover:bg-indigo-50 transition-colors">
                 <p className="text-xl font-black italic text-primary leading-none tracking-tight">{mockDocStats?.todayEarnings?.toLocaleString() || "0"}</p>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mt-2 italic group-hover:text-primary transition-colors">Earnings</p>
              </div>
              <div className="bg-indigo-50/40 p-5 rounded-[1.75rem] border border-indigo-100/50 group hover:bg-indigo-50 transition-colors">
                 <p className="text-xl font-black italic text-primary leading-none tracking-tight">{mockDocStats?.totalPatients || "0"}</p>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter mt-2 italic group-hover:text-primary transition-colors">Patients</p>
              </div>
           </div>
        </div>

        <div className="mt-auto">
          <Button 
            onClick={() => navigate("/doctor/login")}
            variant="ghost" 
            className="w-full h-12 rounded-2xl text-slate-500 hover:text-red-500 hover:bg-red-50 transition-all justify-start px-4 gap-4"
          >
            <LogOut size={18} strokeWidth={3} />
            <span className="text-xs font-black uppercase tracking-widest">Logout Practice</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <header className="h-24 bg-white/60 backdrop-blur-xl border-b border-slate-200/50 px-10 flex items-center justify-between shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative w-full max-w-xl group">
               <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-all duration-300 scale-110">
                 <Search size={18} />
               </div>
               <Input 
                 placeholder="Search Patients, Records, Medical History..." 
                 className="h-13 bg-slate-50/50 border-slate-200/60 rounded-2xl pl-13 font-bold text-sm focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/40 transition-all depth-1 hover:depth-2 placeholder:italic placeholder:font-medium"
               />
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <button className="relative w-12 h-12 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all depth-1 hover:depth-2 active:scale-90">
                 <Bell size={20} strokeWidth={2.5} />
                 <div className="absolute top-3.5 right-3.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse" />
              </button>
              <button className="relative w-12 h-12 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all depth-1 hover:depth-2 active:scale-90">
                 <Plus size={20} strokeWidth={2.5} />
              </button>
            </div>
            
            <div className="h-10 w-[1px] bg-slate-200/60" />
            
            <div className="flex items-center gap-4 group cursor-pointer pl-1">
               <div className="text-right flex flex-col">
                  <span className="text-[13px] font-black italic text-slate-900 uppercase group-hover:text-primary transition-colors">Dr. Bakayoko</span>
                  <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mt-0.5 opacity-80">General MD • 12Y Exp</span>
               </div>
               <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-indigo-50 via-primary/5 to-primary/20 flex items-center justify-center text-primary shadow-sm border border-primary/10 group-hover:scale-105 transition-all duration-500 group-hover:glow-primary relative overflow-hidden">
                  <User size={26} strokeWidth={2.5} className="relative z-10" />
                  <div className="absolute inset-0 bg-primary/10 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
               </div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboardLayout;
