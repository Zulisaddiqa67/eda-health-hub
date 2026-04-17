import { useState } from "react";
import { 
  Clock, 
  Plus, 
  Trash2, 
  Save, 
  CalendarDays,
  Timer
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const DoctorSchedule = () => {
  const [activeDays, setActiveDays] = useState<string[]>(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
  
  const toggleDay = (day: string) => {
    setActiveDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  return (
    <div className="doctor-portal max-w-5xl space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h2 className="text-4xl font-black italic text-slate-900 uppercase tracking-tighter leading-none">Availability <span className="text-primary text-glow">Desk</span></h2>
          <p className="text-xs font-black text-slate-400 italic uppercase tracking-widest flex items-center gap-2">
            <Timer size={14} className="text-primary" /> Manage clinic hours and professional break periods
          </p>
        </div>
        <Button className="h-14 px-10 bg-primary hover:bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest glow-primary transition-all gap-3 hov-scale">
           <Save size={18} strokeWidth={3} /> Synchronize Schedule
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Slot Duration Config */}
        <div className="glass rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between depth-1 border-white/60 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform" />
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-50 text-primary flex items-center justify-center shadow-xl shadow-indigo-100 group-hover:glow-primary transition-all duration-500">
                 <Timer size={30} strokeWidth={2.5} />
              </div>
              <div>
                 <h4 className="text-xl font-black italic text-slate-900 uppercase tracking-tight">Consultation Pulse</h4>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2 italic flex items-center gap-1.5 leading-none">
                   <Clock size={12} /> Resource allocation per session
                 </p>
              </div>
           </div>
           <div className="mt-6 md:mt-0 w-full md:w-auto">
             <Select defaultValue="15">
                <SelectTrigger className="w-full md:w-56 h-14 bg-white/60 border-slate-200/60 rounded-2xl px-6 font-black text-[11px] uppercase tracking-widest depth-1 transition-all focus:ring-4 focus:ring-primary/5 focus:border-primary/40">
                   <SelectValue placeholder="Select Duration" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-slate-100 depth-3">
                   <SelectItem value="10" className="text-[10px] font-black uppercase tracking-widest py-3 hover:bg-primary/5">Quick Check (10m)</SelectItem>
                   <SelectItem value="15" className="text-[10px] font-black uppercase tracking-widest py-3 hover:bg-primary/5">Standard (15m)</SelectItem>
                   <SelectItem value="30" className="text-[10px] font-black uppercase tracking-widest py-3 hover:bg-primary/5">In-depth (30m)</SelectItem>
                   <SelectItem value="45" className="text-[10px] font-black uppercase tracking-widest py-3 hover:bg-primary/5">Extended (45m)</SelectItem>
                </SelectContent>
             </Select>
           </div>
        </div>

        {/* Weekly Grid */}
        <div className="space-y-5">
           <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 ml-4 italic opacity-60">Weekly Rotation</h3>
           {days.map((day) => {
             const isActive = activeDays.includes(day);
             return (
               <div key={day} className={cn(
                 "glass rounded-[2.5rem] p-8 transition-all duration-500 group relative border-white/60 overflow-hidden",
                 isActive ? "depth-2 border-primary/20 bg-white/80" : "depth-1 border-slate-100/40 opacity-40 grayscale"
               )}>
                  <div className="absolute inset-y-0 left-0 w-2 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                     <div className="flex items-center gap-6 shrink-0 min-w-[200px]">
                        <Checkbox 
                          checked={isActive} 
                          onCheckedChange={() => toggleDay(day)}
                          className="w-8 h-8 rounded-xl border-2 border-slate-200 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all glow-primary"
                        />
                        <span className={cn(
                          "text-xl font-black uppercase tracking-tighter italic group-hover:text-primary transition-colors",
                          isActive ? "text-slate-900" : "text-slate-400"
                        )}>{day}</span>
                     </div>

                     {isActive && (
                       <div className="flex-1 flex flex-col md:flex-row items-center gap-10 animate-in slide-in-from-right-8 duration-700">
                          <div className="flex items-center gap-6">
                             <div className="space-y-2">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2 italic leading-none">Opening</Label>
                                <div className="flex items-center gap-3 h-13 px-5 bg-white/60 border border-slate-100 rounded-2xl text-[11px] font-black italic text-primary group-hover:depth-1 transition-all">
                                   <Clock size={16} strokeWidth={3} />
                                   <input type="time" defaultValue="09:00" className="bg-transparent border-0 outline-none w-20 appearance-none uppercase tracking-widest" />
                                </div>
                             </div>
                             <div className="pt-8 text-slate-300 font-black italic opacity-40 uppercase text-[10px]">to</div>
                             <div className="space-y-2">
                                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2 italic leading-none">Closing</Label>
                                <div className="flex items-center gap-3 h-13 px-5 bg-white/60 border border-slate-100 rounded-2xl text-[11px] font-black italic text-primary group-hover:depth-1 transition-all">
                                   <Clock size={16} strokeWidth={3} />
                                   <input type="time" defaultValue="17:00" className="bg-transparent border-0 outline-none w-20 appearance-none uppercase tracking-widest" />
                                </div>
                             </div>
                          </div>

                          <div className="h-12 w-[2px] bg-slate-100 hidden md:block opacity-60" />

                          <div className="flex-1 space-y-4">
                             <div className="flex items-center justify-between">
                                <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-400 italic">Managed Breaks</h5>
                                <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-indigo-600 flex items-center gap-2 transition-all p-2 hover:bg-primary/5 rounded-lg active:scale-95 group/add">
                                   <Plus size={14} strokeWidth={4} className="group-hover/add:rotate-90 transition-transform" /> Add Period
                                </button>
                             </div>
                             <div className="flex items-center gap-3 flex-wrap">
                                <div className="px-5 py-2.5 bg-white border border-slate-200/60 rounded-2xl flex items-center gap-4 group/break transition-all hover:border-primary/40 hover:glow-primary depth-1 active:scale-[0.98] cursor-pointer">
                                   <span className="text-[10px] font-black text-slate-900 uppercase italic tracking-tighter">13:00 - 14:00</span>
                                   <button className="text-slate-300 hover:text-red-500 transition-all hover:scale-125"><Trash2 size={14} strokeWidth={3} /></button>
                                </div>
                             </div>
                          </div>
                       </div>
                     )}

                     {!isActive && (
                       <div className="flex-1 flex items-center justify-center">
                          <p className="text-[11px] font-black text-slate-300 uppercase tracking-[0.5em] italic opacity-50">Clinic Closed</p>
                       </div>
                     )}
                  </div>
               </div>
             );
           })}
        </div>
      </div>

      <div className="p-16 glass rounded-[3rem] border-primary/20 border-dashed border-2 text-center space-y-6 relative overflow-hidden group hover:bg-white/90 transition-all duration-700">
         <div className="absolute inset-0 bg-primary/5 animate-pulse -z-10" />
         <div className="w-20 h-20 bg-white rounded-[1.75rem] flex items-center justify-center mx-auto text-primary depth-2 border border-slate-100 mb-8 group-hover:glow-primary transition-all duration-500 transform group-hover:rotate-12">
            <CalendarDays size={40} strokeWidth={2.5} />
         </div>
         <h4 className="text-3xl font-black italic text-slate-900 uppercase tracking-tight leading-none text-glow">Practice Ready</h4>
         <p className="max-w-sm mx-auto text-[11px] font-black text-slate-400 leading-relaxed uppercase italic tracking-[0.2em] opacity-80">
            Real-time synchronization active. Your availability is now visible to all registered patients globally.
         </p>
      </div>
    </div>
  );
};

export default DoctorSchedule;
