import { useState } from "react";
import { 
  Calendar as CalendarIcon, 
  ListTodo, 
  Video, 
  MessagesSquare, 
  Mic, 
  ChevronRight, 
  Clock, 
  MoreVertical,
  CalendarCheck2,
  AlertCircle,
  FileText,
  User,
  ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { mockAppointments, Appointment } from "@/lib/doctorData";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
  SheetFooter
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

const DoctorOverview = () => {
  const [selectedTab, setSelectedTab] = useState("agenda");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const getTypeIcon = (type: Appointment['type']) => {
    switch (type) {
      case 'Video': return <Video size={14} strokeWidth={3} className="text-primary" />;
      case 'Audio': return <Mic size={14} strokeWidth={3} className="text-violet-500" />;
      case 'Chat': return <MessagesSquare size={14} strokeWidth={3} className="text-emerald-500" />;
    }
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'Upcoming': return 'bg-primary/10 text-primary border-primary/20';
      case 'In Progress': return 'bg-amber-100/50 text-amber-600 border-amber-200 animate-pulse';
      case 'Completed': return 'bg-emerald-100/50 text-emerald-600 border-emerald-200';
      case 'Cancelled': return 'bg-red-100/50 text-red-600 border-red-200';
    }
  };

  return (
    <div className="doctor-portal space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-8 h-full">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h2 className="text-4xl font-black italic text-slate-900 uppercase tracking-tighter leading-none">Today's <span className="text-primary text-glow">Schedule</span></h2>
            <p className="text-xs font-black text-slate-400 italic uppercase tracking-widest flex items-center gap-2">
              <Clock size={14} className="text-primary" /> Wednesday, April 10, 2024 • 4 Sessions Pending
            </p>
          </div>
          
          <div className="glass p-1.5 rounded-[1.5rem] depth-1 border-white/60">
             <TabsList className="bg-transparent border-0 h-11 gap-1">
                <TabsTrigger value="agenda" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white glow-primary text-[10px] font-black uppercase tracking-widest px-6 h-full transition-all">
                  <ListTodo size={14} className="mr-2" /> Agenda
                </TabsTrigger>
                <TabsTrigger value="calendar" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white glow-primary text-[10px] font-black uppercase tracking-widest px-6 h-full transition-all">
                  <CalendarIcon size={14} className="mr-2" /> Weekly 
                </TabsTrigger>
             </TabsList>
          </div>
        </div>

        <TabsContent value="agenda" className="mt-0 outline-none">
          <div className="space-y-5">
            {mockAppointments.map((apt) => (
               <div 
                 key={apt.id} 
                 onClick={() => setSelectedAppointment(apt)}
                 className="glass rounded-[2.5rem] p-7 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-primary/40 transition-all cursor-pointer group animate-in slide-in-from-left-4 duration-500 depth-1 hover:depth-2 border-white/60 relative overflow-hidden"
               >
                  <div className="absolute inset-y-0 left-0 w-[5px] bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center gap-8 flex-1 w-full md:w-auto">
                     <div className="w-24 text-center flex flex-col justify-center border-r border-slate-100/60 pr-8">
                        <p className="text-xl font-black italic text-primary uppercase tracking-tight leading-none text-glow">{apt?.time?.split(' ')?.[0] || "00:00"}</p>
                        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mt-2">{apt?.time?.split(' ')?.[1] || "AM"}</p>
                     </div>

                     <div className="flex items-center gap-5">
                        <div className="relative w-16 h-16 rounded-[1.5rem] bg-indigo-50 border border-indigo-100 flex items-center justify-center text-primary overflow-hidden shadow-sm shrink-0 group-hover:glow-primary transition-all duration-500">
                           {apt.patientPhoto ? (
                             <img src={apt.patientPhoto} alt={apt.patientName} className="w-full h-full object-cover" />
                           ) : (
                             <div className="relative">
                               <User size={28} strokeWidth={2.5} />
                               <div className="absolute inset-0 bg-primary/10 animate-pulse rounded-full opacity-0 group-hover:opacity-100" />
                             </div>
                           )}
                           <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-lg transform translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform">
                              {getTypeIcon(apt.type)}
                           </div>
                        </div>
                        <div className="text-left">
                           <h4 className="text-xl font-black italic text-slate-900 leading-none mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">{apt.patientName}</h4>
                           <div className="flex items-center gap-3">
                              <Badge variant="outline" className={cn("text-[10px] px-3 py-0.5 font-black uppercase tracking-widest h-6 rounded-xl border-2", getStatusColor(apt.status))}>
                                 {apt.status}
                              </Badge>
                              <div className="h-4 w-[1.5px] bg-slate-100" />
                              <span className="text-[11px] font-black text-slate-400 italic tracking-widest">#{apt.id}</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="flex items-center gap-4 w-full md:w-auto mt-4 md:mt-0">
                     <div className="hidden lg:flex items-center gap-2.5 px-5 h-12 rounded-2xl bg-slate-50 border border-slate-100 text-slate-500 mr-2 group-hover:border-primary/20 transition-colors">
                        <Clock size={16} strokeWidth={3} className="text-primary" />
                        <span className="text-[10px] font-black uppercase tracking-widest italic opacity-80">30 Mins Block</span>
                     </div>
                     
                     <Button 
                       disabled={apt.status === 'Completed' || apt.status === 'Cancelled'}
                       className={cn(
                         "flex-1 md:flex-none h-13 px-10 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all gap-3 hov-scale",
                         apt.status === 'In Progress' ? "bg-amber-500 hover:bg-amber-600 text-white shadow-xl shadow-amber-500/20" : 
                         "bg-primary hover:bg-indigo-600 text-white glow-primary"
                       )}
                     >
                       {apt.status === 'In Progress' ? 'Resume session' : 'Join Call'}
                       <ArrowUpRight size={16} strokeWidth={4} />
                     </Button>

                     <Button variant="ghost" className="w-13 h-13 rounded-2xl p-0 transition-all hover:text-primary hover:bg-primary/5 active:scale-90 border border-transparent hover:border-primary/20">
                        <MoreVertical size={20} strokeWidth={3} />
                     </Button>
                  </div>
               </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="calendar" className="mt-0 outline-none">
           <div className="glass rounded-[3rem] p-20 text-center space-y-6 border-white/60 depth-1 relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 animate-pulse -z-10" />
              <div className="w-24 h-24 bg-indigo-50 text-primary rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-100 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500 glow-primary">
                 <CalendarIcon size={44} strokeWidth={2.5} />
              </div>
              <h3 className="text-3xl font-black italic text-slate-900 uppercase tracking-tight">Weekly Grid View</h3>
              <p className="text-slate-500 font-bold max-w-sm mx-auto uppercase italic text-[10px] tracking-[0.2em] leading-relaxed opacity-60">
                 System is syncing practice resources for visual calendar allocation... 
              </p>
           </div>
        </TabsContent>
      </Tabs>


      {/* Appointment Detail Sheet */}
      <Sheet open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
        <SheetContent side="right" className="w-full sm:max-w-lg border-slate-100 p-0 font-body glass border-l border-white/20">
          {selectedAppointment && (
            <div className="h-full flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
              
              <SheetHeader className="p-10 border-b border-slate-100/50 space-y-8 relative z-10">
                <div className="flex items-center justify-between">
                   <Badge variant="outline" className={cn("text-[10px] px-4 py-1 font-black uppercase tracking-widest rounded-xl border-2", getStatusColor(selectedAppointment.status))}>
                      {selectedAppointment.status}
                   </Badge>
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 italic">ID: {selectedAppointment.id}</span>
                </div>
                
                <div className="flex items-center gap-6">
                   <div className="w-24 h-24 rounded-[2rem] bg-indigo-50 border border-indigo-100 shadow-xl overflow-hidden flex items-center justify-center text-primary glow-primary">
                      {selectedAppointment.patientPhoto ? (
                        <img src={selectedAppointment.patientPhoto} alt={selectedAppointment.patientName} className="w-full h-full object-cover" />
                      ) : (
                        <User size={36} strokeWidth={2.5} />
                      )}
                   </div>
                   <div>
                      <SheetTitle className="text-4xl font-black italic text-slate-900 uppercase tracking-tighter leading-none mb-2">{selectedAppointment.patientName}</SheetTitle>
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                         <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">{selectedAppointment.type} Session • Premium Patient</p>
                      </div>
                   </div>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar relative z-10">
                 <div className="space-y-5">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-400 italic flex items-center gap-3">
                       <AlertCircle size={16} className="text-primary" />
                       Reported Symptoms
                    </h4>
                    <div className="p-6 bg-indigo-50/40 border border-indigo-100/50 rounded-[2rem] depth-1">
                       <p className="text-[13px] font-bold text-slate-700 leading-relaxed italic">
                          "{selectedAppointment.symptoms}"
                       </p>
                    </div>
                 </div>

                 {selectedAppointment.history && (
                   <div className="space-y-5">
                      <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-400 italic flex items-center gap-3">
                         <Clock size={16} className="text-primary" />
                         Clinical Background
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {selectedAppointment.history.map((h, i) => (
                           <div key={i} className="flex items-center gap-4 p-4 bg-white/60 border border-slate-100 rounded-[1.25rem] depth-1 hover:depth-2 transition-all">
                              <div className="w-2.5 h-2.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                              <span className="text-[11px] font-black text-slate-600 italic uppercase tracking-tight">{h}</span>
                           </div>
                        ))}
                      </div>
                   </div>
                 )}

                 {selectedAppointment.attachments && (
                   <div className="space-y-5">
                      <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-400 italic flex items-center gap-3">
                         <FileText size={16} className="text-primary" />
                         Documents & Labs
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                         {selectedAppointment.attachments.map((file, i) => (
                            <div key={i} className="flex items-center justify-between p-5 bg-white border border-slate-100 rounded-[1.5rem] group hover:border-primary/40 transition-all cursor-pointer depth-1 hover:depth-2">
                               <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-primary flex items-center justify-center group-hover:glow-primary transition-all">
                                     <FileText size={22} />
                                  </div>
                                  <div>
                                     <span className="text-[11px] font-black uppercase tracking-widest text-slate-900 group-hover:text-primary transition-colors leading-none">{file}</span>
                                     <p className="text-[9px] font-bold text-slate-400 mt-1">PDF DOCUMENT • 2.4 MB</p>
                                  </div>
                               </div>
                               <ChevronRight size={18} className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                            </div>
                         ))}
                      </div>
                   </div>
                 )}

                 <div className="space-y-5">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-400 italic flex items-center gap-2">
                       <FileText size={16} className="text-primary" />
                       Consultation Notes
                    </h4>
                    <Textarea 
                      placeholder="Type clinical observations..." 
                      className="min-h-[140px] bg-slate-50/50 border-slate-200/60 rounded-[1.5rem] p-5 font-bold text-sm text-slate-700 focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/40 transition-all placeholder:italic depth-1 focus:depth-2"
                    />
                 </div>
              </div>

              <SheetFooter className="p-10 border-t border-slate-100/50 bg-white/40 block space-y-5 relative z-10">
                 <div className="flex gap-4">
                    <Button variant="outline" className="flex-1 h-13 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 border-slate-200 hover:border-primary hover:text-primary transition-all active:scale-95">
                       Reschedule
                    </Button>
                    <Button variant="outline" className="flex-1 h-13 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 border-red-100 text-red-500 hover:bg-red-50 hover:border-red-500 transition-all active:scale-95">
                       Cancel Slot
                    </Button>
                 </div>
                 <Button className="w-full h-16 bg-primary hover:bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest glow-primary transition-all gap-4 hov-scale">
                    Launch Consultation Now <ChevronRight size={20} strokeWidth={4} />
                 </Button>
              </SheetFooter>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default DoctorOverview;
