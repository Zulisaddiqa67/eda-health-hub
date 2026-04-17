import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Calendar as CalendarIcon, 
  ListTodo, 
  Video, 
  MessagesSquare, 
  Mic, 
  ChevronRight, 
  Clock, 
  MoreVertical,
  AlertCircle,
  FileText,
  User,
  ArrowUpRight,
  TrendingUp,
  Users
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
      case 'Video': return <Video size={14} strokeWidth={2.5} className="text-primary" />;
      case 'Audio': return <Mic size={14} strokeWidth={2.5} className="text-violet-500" />;
      case 'Chat': return <MessagesSquare size={14} strokeWidth={2.5} className="text-emerald-500" />;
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold tracking-tight">Today's Schedule</h2>
          <p className="text-sm text-muted-foreground flex items-center justify-center sm:justify-start gap-2">
            <Clock size={14} className="text-primary" /> Wednesday, April 10, 2024 • 4 Sessions Pending
          </p>
        </div>
        
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full sm:w-auto">
          <TabsList className="bg-muted p-1 rounded-xl h-11 w-full sm:w-auto shadow-sm">
            <TabsTrigger value="agenda" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-6 text-xs font-semibold">
              <ListTodo size={14} className="mr-2" /> Agenda
            </TabsTrigger>
            <TabsTrigger value="calendar" className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-6 text-xs font-semibold">
              <CalendarIcon size={14} className="mr-2" /> Weekly 
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Metrics Row - Standardized Metrics style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Patient Volume', value: '24', icon: Users, trend: '+12%', isUp: true },
          { label: 'Teleconsults', value: '18', icon: Video, trend: '+4', isUp: true },
          { label: 'Success Rate', value: '98%', icon: TrendingUp, trend: 'Stable', isUp: true },
          { label: 'Avg Support', value: '4.9', icon: Clock, trend: '+0.2', isUp: true },
        ].map((metric, i) => (
          <div key={i} className="bg-card border border-border p-5 rounded-2xl shadow-card hover:border-primary/20 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <metric.icon size={20} />
              </div>
              <Badge variant="outline" className="text-[10px] font-bold border-success/20 text-success bg-success/5 uppercase tracking-wider">
                {metric.trend}
              </Badge>
            </div>
            <p className="text-2xl font-bold tracking-tight leading-none">{metric.value}</p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mt-2">{metric.label}</p>
          </div>
        ))}
      </div>

      <Tabs value={selectedTab} className="mt-0">
        <TabsContent value="agenda" className="mt-0 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {mockAppointments.map((apt, i) => (
              <motion.div 
                key={apt.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedAppointment(apt)}
                className="bg-card rounded-2xl p-5 border border-border flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-card hover:border-primary/20 transition-all cursor-pointer group relative overflow-hidden"
              >
                  <div className="flex items-center gap-6 flex-1 w-full">
                    <div className="w-20 text-center flex flex-col justify-center border-r border-border pr-6 shrink-0">
                        <p className="text-lg font-bold text-primary leading-none">{apt?.time?.split(' ')?.[0]}</p>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1.5">{apt?.time?.split(' ')?.[1]}</p>
                    </div>

                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-14 h-14 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary overflow-hidden shrink-0">
                          {apt.patientPhoto ? (
                            <img src={apt.patientPhoto} alt={apt.patientName} className="w-full h-full object-cover" />
                          ) : (
                            <User size={24} />
                          )}
                          <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-background border border-border flex items-center justify-center shadow-sm">
                              {getTypeIcon(apt.type)}
                          </div>
                        </div>
                        <div className="text-left">
                          <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">{apt.patientName}</h4>
                          <div className="flex items-center gap-3 mt-1">
                              <Badge variant="outline" className={cn("text-[10px] px-2 py-0 h-5 rounded-lg border", getStatusColor(apt.status))}>
                                {apt.status}
                              </Badge>
                              <span className="text-[10px] text-muted-foreground font-medium">#{apt.id}</span>
                          </div>
                        </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="hidden lg:flex items-center gap-2 px-4 h-11 rounded-xl bg-muted/50 text-muted-foreground">
                        <Clock size={14} className="text-primary" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">30 Min Block</span>
                    </div>
                    
                    <Button 
                      disabled={apt.status === 'Completed' || apt.status === 'Cancelled'}
                      className={cn(
                        "flex-1 md:flex-none h-11 px-8 rounded-xl text-xs font-bold transition-all gap-2 shadow-sm",
                        apt.status === 'In Progress' ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-primary hover:bg-primary/90 text-primary-foreground"
                      )}
                    >
                      {apt.status === 'In Progress' ? 'Resume' : 'Join Call'}
                      <ArrowUpRight size={14} />
                    </Button>

                    <Button variant="ghost" size="icon" className="h-11 w-11 rounded-xl hover:bg-muted transition-colors border border-transparent hover:border-border">
                        <MoreVertical size={18} />
                    </Button>
                  </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="calendar" className="mt-0 outline-none">
           <div className="bg-card rounded-2xl p-20 text-center space-y-6 border border-border shadow-card relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 animate-pulse -z-10" />
              <div className="w-24 h-24 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-sm transform transition-transform duration-500 group-hover:scale-110">
                 <CalendarIcon size={44} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight">Weekly Grid View</h3>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                 Practice resource allocation and weekly scheduling grid is being synchronized. 
              </p>
              <Button className="rounded-xl h-11 px-8 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">
                Refresh View
              </Button>
           </div>
        </TabsContent>
      </Tabs>


      {/* Appointment Detail Sheet */}
      <Sheet open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
        <SheetContent side="right" className="w-full sm:max-w-lg border-border p-0 font-body bg-background">
          {selectedAppointment && (
            <div className="h-full flex flex-col relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
              
              <SheetHeader className="p-8 border-b border-border space-y-6">
                <div className="flex items-center justify-between">
                   <Badge variant="outline" className={cn("text-[10px] px-3 py-0.5 font-bold uppercase tracking-wider rounded-lg border", getStatusColor(selectedAppointment.status))}>
                      {selectedAppointment.status}
                   </Badge>
                   <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">ID: {selectedAppointment.id}</span>
                </div>
                
                <div className="flex items-center gap-5">
                   <div className="w-20 h-20 rounded-2xl bg-primary/5 border border-primary/10 shadow-sm overflow-hidden flex items-center justify-center text-primary">
                      {selectedAppointment.patientPhoto ? (
                        <img src={selectedAppointment.patientPhoto} alt={selectedAppointment.patientName} className="w-full h-full object-cover" />
                      ) : (
                        <User size={32} />
                      )}
                   </div>
                   <div>
                      <SheetTitle className="font-display text-2xl font-bold tracking-tight">{selectedAppointment.patientName}</SheetTitle>
                      <div className="flex items-center gap-2 mt-1">
                         <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                         <p className="text-xs text-muted-foreground font-medium">{selectedAppointment.type} Session • Premium Patient</p>
                      </div>
                   </div>
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                 <div className="space-y-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                       <AlertCircle size={14} className="text-primary" />
                       Reported Symptoms
                    </h4>
                    <div className="p-5 bg-muted/50 border border-border rounded-2xl">
                       <p className="text-sm text-foreground leading-relaxed italic">
                          "{selectedAppointment.symptoms}"
                       </p>
                    </div>
                 </div>

                 {selectedAppointment.history && (
                   <div className="space-y-4">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                         <Clock size={14} className="text-primary" />
                         Clinical Background
                      </h4>
                      <div className="grid grid-cols-1 gap-2">
                        {selectedAppointment.history.map((h, i) => (
                           <div key={i} className="flex items-center gap-3 p-3 bg-card border border-border rounded-xl shadow-sm hover:border-primary/20 transition-all">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-tight">{h}</span>
                           </div>
                        ))}
                      </div>
                   </div>
                 )}

                 {selectedAppointment.attachments && (
                   <div className="space-y-4">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                         <FileText size={14} className="text-primary" />
                         Documents & Labs
                      </h4>
                      <div className="grid grid-cols-1 gap-2">
                         {selectedAppointment.attachments.map((file, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-card border border-border rounded-2xl group hover:border-primary/40 transition-all cursor-pointer shadow-sm hover:shadow-card">
                               <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center transition-all">
                                     <FileText size={20} />
                                  </div>
                                  <div>
                                     <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors leading-none">{file}</span>
                                     <p className="text-[10px] text-muted-foreground mt-1">PDF DOCUMENT • 2.4 MB</p>
                                  </div>
                               </div>
                               <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                            </div>
                         ))}
                      </div>
                   </div>
                 )}

                 <div className="space-y-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                       <FileText size={14} className="text-primary" />
                       Consultation Notes
                    </h4>
                    <Textarea 
                      placeholder="Type clinical observations..." 
                      className="min-h-[120px] bg-muted/30 border-border rounded-2xl p-4 text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all placeholder:italic"
                    />
                 </div>
              </div>

              <SheetFooter className="p-8 border-t border-border bg-card block space-y-4">
                 <div className="flex gap-3">
                    <Button variant="outline" className="flex-1 h-11 rounded-xl text-[10px] font-bold uppercase tracking-widest border-border hover:border-primary hover:text-primary transition-all">
                       Reschedule
                    </Button>
                    <Button variant="outline" className="flex-1 h-11 rounded-xl text-[10px] font-bold uppercase tracking-widest border-destructive/20 text-destructive hover:bg-destructive/5 hover:border-destructive transition-all">
                       Cancel Slot
                    </Button>
                 </div>
                 <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-xs font-bold uppercase tracking-widest transition-all gap-3 shadow-sm hover:shadow-card">
                    Launch Consultation <ChevronRight size={18} />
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
