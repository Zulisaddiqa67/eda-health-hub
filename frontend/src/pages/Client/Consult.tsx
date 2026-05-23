import { useState } from "react";
import { Stethoscope, MessageCircle, Phone, Video, Send, Bot, Clock, Star, Shield, ChevronRight, ArrowRight, ArrowLeft, CheckCircle2, CalendarDays, Calendar, Mic, MicOff, VideoOff, PhoneOff, User, Paperclip, FileText, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Phase = "triage" | "select" | "scheduling" | "success" | "incall";

interface TriageMessage {
  from: "bot" | "user";
  text: string;
  isAttachment?: boolean;
}

const triageQuestions = [
  "Hello! 👋 I'm your EDAH health assistant. What symptoms are you experiencing?",
  "How long have you been feeling this way?",
  "Do you have a fever? If so, what's your temperature?",
  "Are you currently taking any medication?",
  "Thank you. Based on your symptoms, I recommend consulting with a General Practitioner. Let me connect you with available doctors.",
];

const doctors = [
  { name: "Dr. Aminata Konaté", specialty: "General Practitioner", rating: 4.9, reviews: 312, experience: "12 years", price: "5,000 FCFA", available: true, languages: ["French", "English"], photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300" },
  { name: "Dr. Ibrahim Cissé", specialty: "Cardiologist", rating: 4.7, reviews: 198, experience: "8 years", price: "8,500 FCFA", available: true, languages: ["French"], photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300" },
  { name: "Dr. Marie Touré", specialty: "Internal Medicine", rating: 4.8, reviews: 256, experience: "15 years", price: "7,500 FCFA", available: false, languages: ["French", "English"], photo: "https://images.unsplash.com/photo-1594824436998-d8abc58ca578?auto=format&fit=crop&q=80&w=300&h=300" },
  { name: "Dr. Ousmane Diallo", specialty: "Pediatrician", rating: 4.6, reviews: 143, experience: "6 years", price: "6,000 FCFA", available: true, languages: ["French", "Dioula"], photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300" },
  { name: "Dr. Sarah Johnson", specialty: "Dermatologist", rating: 4.9, reviews: 420, experience: "10 years", price: "9,000 FCFA", available: true, languages: ["English"], photo: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=300&h=300" },
  { name: "Dr. Jean-Baptiste", specialty: "Psychiatrist", rating: 4.8, reviews: 180, experience: "14 years", price: "10,000 FCFA", available: true, languages: ["French"], photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300&h=300" },
  { name: "Dr. Fatima Sy", specialty: "Neurologist", rating: 5.0, reviews: 89, experience: "9 years", price: "12,000 FCFA", available: false, languages: ["French", "Arabic"], photo: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300&h=300" },
  { name: "Dr. Michael Chen", specialty: "General Practitioner", rating: 4.7, reviews: 215, experience: "5 years", price: "5,500 FCFA", available: true, languages: ["English", "French"], photo: "https://images.unsplash.com/photo-1582750433449-648ed127c09e?auto=format&fit=crop&q=80&w=300&h=300" },
];

const consultMediums = [
  { id: "chat", icon: MessageCircle, label: "Text Chat" },
  { id: "voice", icon: Phone, label: "Voice Call" },
  { id: "video", icon: Video, label: "Video Call" }
];

const availableSlots = [
  { time: "09:00 AM", reserved: false },
  { time: "10:30 AM", reserved: true },
  { time: "11:00 AM", reserved: false },
  { time: "01:00 PM", reserved: true },
  { time: "02:30 PM", reserved: false },
  { time: "04:00 PM", reserved: false },
  { time: "05:30 PM", reserved: false }
];

const generateDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    dates.push({
      date: nextDate,
      dayName: nextDate.toLocaleDateString("en-US", { weekday: 'short' }),
      dayNum: nextDate.getDate(),
      fullDate: nextDate.toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' }),
      isToday: i === 0
    });
  }
  return dates;
};

const Consult = () => {
  const [phase, setPhase] = useState<Phase>("triage");
  const [messages, setMessages] = useState<TriageMessage[]>([{ from: "bot", text: triageQuestions[0] }]);
  const [input, setInput] = useState("");
  const [questionIdx, setQuestionIdx] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [attachments, setAttachments] = useState<string[]>([]);

  // Scheduling State
  const dates = generateDates();
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedMedium, setSelectedMedium] = useState<string | null>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { from: "user" as const, text: input }];
    setInput("");

    if (questionIdx < triageQuestions.length) {
      setTimeout(() => {
        setMessages([...newMessages, { from: "bot", text: triageQuestions[questionIdx] }]);
        if (questionIdx === triageQuestions.length - 1) {
          setTimeout(() => setPhase("select"), 1500);
        }
        setQuestionIdx((prev) => prev + 1);
      }, 800);
    }
    setMessages(newMessages);
  };

  const handleAttach = () => {
    const mockFiles = ["Lab_Results.pdf", "Previous_Prescription.jpg", "Chest_XRay.png"];
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    
    setAttachments([...attachments, randomFile]);
    const newMessages = [...messages, { from: "user" as const, text: randomFile, isAttachment: true }];
    setMessages(newMessages);
    
    setTimeout(() => {
      setMessages([...newMessages, { from: "bot", text: "Securely received your document. It will be attached to your file for the doctor to review." }]);
    }, 1000);
  };

  return (
    <AppLayout title="Consultation" subtitle="Talk to a verified healthcare professional">
      <div className="w-full animate-in fade-in duration-500">
        {/* Phase Indicator */}
        {phase !== "success" && phase !== "incall" && (
          <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 no-scrollbar">
            <div className={cn("shrink-0 flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-[13px] font-bold transition-all", phase === "triage" ? "bg-primary text-white shadow-sm" : "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20")}>
              {phase === "triage" ? <Bot size={18} /> : <CheckCircle2 size={18} />}
              Symptom Check
            </div>
            <ChevronRight size={18} className="text-muted-foreground/30 shrink-0" />
            <div className={cn("shrink-0 flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-[13px] font-bold transition-all", 
              phase === "select" ? "bg-primary text-white shadow-sm" : 
              phase === "scheduling" ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20" : "bg-muted/50 text-muted-foreground border border-transparent"
            )}>
              {phase === "scheduling" ? <CheckCircle2 size={18} /> : <Stethoscope size={18} />}
              Matched Doctors
            </div>
            <ChevronRight size={18} className="text-muted-foreground/30 shrink-0" />
            <div className={cn("shrink-0 flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-[13px] font-bold transition-all", phase === "scheduling" ? "bg-primary text-white shadow-sm" : "bg-muted/50 text-muted-foreground border border-transparent")}>
              <CalendarDays size={18} />
              Appointment
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {phase === "triage" && (
            <motion.div key="triage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -40 }} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Chat */}
              <div className="lg:col-span-2 bg-card rounded-[32px] shadow-sm border border-border flex flex-col h-[calc(100vh-18rem)] min-h-[550px] overflow-hidden">
                <div className="p-5 border-b border-border bg-muted/5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/10">
                    <Bot size={22} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold">EDAH Health Assistant</p>
                    <p className="text-[11px] text-muted-foreground font-bold flex items-center gap-1.5 uppercase tracking-widest">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Operational
                    </p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={cn("max-w-[85%] sm:max-w-[75%] rounded-3xl px-5 py-3.5 text-sm font-medium flex items-center gap-3 shadow-sm",
                        msg.from === "user"
                          ? "bg-primary text-white rounded-br-none"
                          : "bg-muted/50 text-foreground rounded-bl-none border border-border/50"
                      )}>
                        {msg.isAttachment && <FileText size={18} className="opacity-70" />}
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="p-5 border-t border-border bg-muted/5">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={handleAttach} 
                      className="w-12 h-12 rounded-2xl bg-white dark:bg-card text-muted-foreground border border-border flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-all shrink-0 shadow-sm"
                      title="Attach Medical Report"
                    >
                      <Paperclip size={20} />
                    </button>
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                      placeholder="Type your response..."
                      className="flex-1 h-12 px-5 rounded-2xl bg-white dark:bg-card border border-border text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/40 transition-all shadow-sm"
                    />
                    <button onClick={sendMessage} className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-all shrink-0 shadow-lg shadow-primary/20 hover:scale-105 active:scale-95">
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Info Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-card rounded-[28px] p-6 shadow-sm border border-border group">
                  <h3 className="text-sm font-bold mb-5 flex items-center gap-3 text-muted-foreground uppercase tracking-wider">
                    <Shield size={18} className="text-primary" />
                    Protocol Workflow
                  </h3>
                  <div className="space-y-4">
                    {[
                      { icon: Bot, text: "Answer a few questions about your symptoms" },
                      { icon: Stethoscope, text: "Get matched with verified doctors" },
                      { icon: CalendarDays, text: "Book an appointment for video, voice, or chat" },
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-9 h-9 rounded-xl bg-primary/5 flex items-center justify-center shrink-0 mt-0.5 border border-primary/10 transition-colors group-hover:bg-primary/10">
                          <step.icon size={16} className="text-primary" />
                        </div>
                        <p className="text-sm text-foreground/70 font-medium leading-relaxed">{step.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-card rounded-[28px] p-6 shadow-sm border border-border">
                  <h3 className="text-sm font-bold mb-4 flex items-center gap-3 text-muted-foreground uppercase tracking-wider">Common Symptoms</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Headache", "Fever", "Cough", "Fatigue", "Nausea", "Stomach pain", "Dizziness", "Back pain"].map((s) => (
                      <button
                        key={s}
                        onClick={() => { setInput(s); }}
                        className="text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl bg-muted/50 text-muted-foreground hover:bg-primary hover:text-white transition-all border border-transparent hover:border-primary/20"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {attachments.length > 0 && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-primary/5 rounded-[28px] p-6 shadow-sm border border-primary/20">
                    <h3 className="text-sm font-bold mb-4 flex items-center gap-3 text-primary uppercase tracking-wider">Saved Discovery Files</h3>
                    <div className="space-y-3">
                      {attachments.map((file, i) => (
                        <div key={i} className="flex items-center justify-between bg-white dark:bg-card p-3 rounded-2xl border border-border shadow-sm group hover:border-primary/40 transition-all">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <FileText size={16} className="text-primary shrink-0" />
                            <p className="text-xs truncate font-bold text-foreground/80">{file}</p>
                          </div>
                          <Badge className="bg-emerald-500/10 text-emerald-600 border-none text-[9px] font-bold px-2 py-0.5 rounded-lg uppercase">Linked</Badge>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {phase === "select" && (
            <motion.div key="select" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="space-y-8">
              <div className="max-w-4xl">
                <h3 className="text-3xl font-bold tracking-tight mb-2">Matched Specialists</h3>
                <p className="text-sm text-muted-foreground mb-8 font-medium">Based on your triage report, we recommend these verified healthcare professionals.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {doctors.map((doc) => (
                    <div key={doc.name} className={cn("bg-card rounded-[32px] p-6 shadow-sm border transition-all duration-300 hover:shadow-lg hover:border-primary/20 relative group", !doc.available && "opacity-60 grayscale-[0.4]")}>
                        <div className="absolute top-4 right-4 h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]" />
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-16 h-16 rounded-[22px] overflow-hidden bg-muted inline-flex shrink-0 shadow-sm border border-border group-hover:scale-105 transition-transform duration-500">
                          <img src={doc.photo} alt={doc.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[17px] font-bold truncate leading-tight mt-1">{doc.name}</h4>
                          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mt-1.5">{doc.specialty}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-3">
                            <div className="flex items-center gap-1.5 text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/15">
                              <Star size={12} className="fill-amber-600" />
                              <span className="text-[11px] font-bold">{doc.rating}</span>
                            </div>
                            <span className="text-[10px] font-bold px-2 py-1 bg-muted rounded-lg border border-border/50 uppercase tracking-tighter text-muted-foreground">{doc.experience} EXP</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div>
                          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-1">Fee/Session</p>
                          <p className="text-lg font-bold text-primary">{doc.price}</p>
                        </div>
                        {doc.available ? (
                          <Button 
                            onClick={() => {
                              setSelectedDoctor(doc);
                              setPhase("scheduling");
                            }}
                            className="h-11 rounded-xl px-5 font-bold shadow-md shadow-primary/10 hover:shadow-lg hover:scale-[1.03] transition-all"
                          >
                            Book Entry
                          </Button>
                        ) : (
                          <Button disabled variant="outline" className="h-11 rounded-xl px-5 font-bold opacity-60">
                            Unavailable
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={() => setPhase("triage")} className="text-sm text-muted-foreground hover:text-primary font-bold transition-all flex items-center gap-2 group">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to symptom check
              </button>
            </motion.div>
          )}

          {phase === "scheduling" && selectedDoctor && (
            <motion.div key="scheduling" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="max-w-3xl mx-auto space-y-8">
              
              <div className="bg-card rounded-[40px] p-8 md:p-10 shadow-sm border border-border">
                <div className="flex items-center gap-6 mb-10 pb-8 border-b border-border/50">
                  <button onClick={() => setPhase("select")} className="w-11 h-11 rounded-2xl bg-muted/50 hover:bg-primary/10 hover:text-primary transition-all flex items-center justify-center text-muted-foreground group">
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                  </button>
                  <div className="w-16 h-16 rounded-[24px] overflow-hidden bg-muted inline-flex shrink-0 shadow-sm border border-border">
                    <img src={selectedDoctor.photo} alt={selectedDoctor.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight">Secure session with {selectedDoctor.name}</h2>
                    <p className="text-sm text-muted-foreground font-medium mt-1">{selectedDoctor.specialty} • <span className="text-primary font-bold">{selectedDoctor.price}</span> Per Consultation</p>
                  </div>
                </div>

                {/* 1. Date Selection */}
                <div className="mb-10">
                  <h3 className="text-sm flex items-center gap-3 font-bold mb-5 text-muted-foreground uppercase tracking-widest leading-none">
                    <Calendar size={18} className="text-primary" />
                    Preferred Date
                  </h3>
                  <div className="flex overflow-x-auto gap-4 pb-4 -mx-2 px-2 snap-x no-scrollbar">
                    {dates.map((d, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setSelectedDateIndex(idx); setSelectedSlot(null); }}
                        className={cn("shrink-0 snap-start flex flex-col items-center justify-center w-20 h-24 rounded-[24px] border transition-all duration-300",
                          selectedDateIndex === idx 
                          ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105" 
                          : "bg-muted/30 border-transparent hover:border-border text-foreground hover:bg-muted/50"
                        )}
                      >
                        <span className={cn("text-[10px] font-bold uppercase tracking-widest", selectedDateIndex === idx ? "text-white/80" : "text-muted-foreground")}>
                          {d.isToday ? "TDY" : d.dayName}
                        </span>
                        <span className="text-2xl font-bold mt-1.5 tracking-tighter">{d.dayNum}</span>
                      </button>
                    ))}
                  </div>
                  <Badge variant="outline" className="mt-2 ml-1 text-[10px] font-bold uppercase tracking-widest py-1 border-border/50 bg-muted/20">
                    {dates[selectedDateIndex].fullDate}
                  </Badge>
                </div>

                {/* 2. Time Slot Selection */}
                <div className="mb-10">
                  <h3 className="text-sm flex items-center gap-3 font-bold mb-5 text-muted-foreground uppercase tracking-widest leading-none">
                    <Clock size={18} className="text-primary" />
                    Available Nodes
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot.time}
                        disabled={slot.reserved}
                        onClick={() => !slot.reserved && setSelectedSlot(slot.time)}
                        className={cn("py-3 rounded-2xl text-[13px] font-bold border transition-all duration-300",
                          slot.reserved
                          ? "bg-muted text-muted-foreground/30 border-transparent cursor-not-allowed opacity-50 line-through"
                          : selectedSlot === slot.time
                          ? "bg-primary/10 border-primary text-primary shadow-sm"
                          : "bg-muted/30 border-transparent hover:border-border text-foreground/80 hover:bg-muted/50"
                        )}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Medium Selection */}
                <div className="mb-10">
                  <h3 className="text-sm flex items-center gap-3 font-bold mb-5 text-muted-foreground uppercase tracking-widest leading-none">
                    <Video size={18} className="text-primary" />
                    Network Interface
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {consultMediums.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setSelectedMedium(m.id)}
                        className={cn("flex flex-col items-center justify-center gap-3 py-6 rounded-[24px] border transition-all duration-300",
                          selectedMedium === m.id
                          ? "bg-primary/10 border-primary text-primary shadow-sm"
                          : "bg-muted/30 border-transparent hover:border-border text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        )}
                      >
                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-all", selectedMedium === m.id ? "bg-primary text-white" : "bg-card")}>
                             <m.icon size={24} />
                        </div>
                        <span className="text-sm font-bold tracking-tight">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-border/50">
                  <button onClick={() => setPhase("select")} className="text-sm font-bold text-muted-foreground hover:text-foreground transition-all px-6 py-2.5 rounded-xl hover:bg-muted/30">
                    Discard
                  </button>
                  <Button 
                    disabled={!selectedSlot || !selectedMedium}
                    onClick={() => setPhase("success")}
                    className="h-14 px-10 rounded-[20px] font-bold flex items-center gap-3 shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    Confirm Appointment
                    <CheckCircle2 size={20} />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {phase === "success" && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto text-center py-16">
              <div className="w-24 h-24 rounded-[32px] bg-emerald-500/10 flex items-center justify-center mx-auto mb-8 relative">
                <CheckCircle2 size={48} className="text-emerald-500" />
                <div className="absolute inset-0 bg-emerald-500/10 rounded-[32px] animate-ping opacity-20" />
              </div>
              <h2 className="text-4xl font-bold tracking-tight mb-4">Liaison Secured</h2>
              <p className="text-muted-foreground mb-10 font-medium leading-relaxed">
                Your consultation with <strong className="text-foreground">{selectedDoctor?.name}</strong> is synchronized for <strong className="text-foreground">{dates[selectedDateIndex]?.fullDate} at {selectedSlot}</strong> via <strong className="text-primary">{selectedMedium}</strong> interface.
              </p>
              <div className="bg-card rounded-[32px] p-8 border border-border shadow-sm mb-10 text-left space-y-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 blur-2xl" />
                <div className="flex justify-between items-center pb-4 border-b border-border/50">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Settlement Amount</span>
                  <span className="text-xl font-bold text-primary">{selectedDoctor?.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Interface Node</span>
                  <Badge variant="outline" className="font-bold text-[10px] uppercase tracking-widest border-emerald-500/20 text-emerald-600 bg-emerald-500/5 px-2.5 py-1">Ready for Broadcast</Badge>
                </div>
              </div>
              <Button 
                onClick={() => selectedMedium === "video" ? setPhase("incall") : window.location.href = "/"} 
                className="w-full h-14 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-2xl transition-all flex items-center justify-center gap-3"
              >
                {selectedMedium === "video" ? <><Video size={20} /> Initialize Session</> : "Return to Dashboard"}
              </Button>
            </motion.div>
          )}
          {phase === "incall" && selectedDoctor && (
            <motion.div key="incall" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="fixed inset-0 z-[60] bg-zinc-950 flex flex-col overflow-hidden">
              <img src={selectedDoctor.photo} alt={selectedDoctor.name} className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 blur-sm sm:blur-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/60" />
              
              {/* Header */}
              <div className="relative z-10 p-8 flex justify-between items-start">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                        <Shield size={24} className="text-emerald-400" />
                    </div>
                    <div>
                    <h2 className="text-white text-3xl font-bold tracking-tight drop-shadow-lg">{selectedDoctor.name}</h2>
                    <p className="text-emerald-400 text-sm font-bold flex items-center gap-2.5 mt-1 transition-all">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" /> 
                        Encrypted Line Active
                    </p>
                    </div>
                </div>
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-5 py-2.5 text-white font-mono text-lg font-bold">
                    00:14:02
                </div>
              </div>

              {/* PIP User View */}
              <div className="absolute top-8 right-8 w-40 h-56 rounded-3xl bg-zinc-900 border-2 border-white/10 overflow-hidden shadow-2xl z-20 flex flex-col relative group">
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all duration-300">
                   <VideoOff size={32} className="text-white/80" />
                </div>
                <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
                   <User size={64} className="text-zinc-600 opacity-50" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/60 backdrop-blur-md rounded-xl py-2 px-3 flex items-center justify-center border border-white/5">
                    <span className="text-[10px] font-bold text-white uppercase tracking-widest text-center">Your Camera</span>
                </div>
              </div>

              {/* Controls */}
              <div className="mt-auto relative z-10 pb-16 flex justify-center items-center gap-8">
                <button className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-2xl flex items-center justify-center text-white hover:bg-white/10 hover:scale-110 transition-all border border-white/10 shadow-lg group">
                  <Mic size={26} className="group-hover:scale-110 transition-transform" />
                </button>
                <button onClick={() => window.location.href = "/"} className="w-20 h-20 rounded-full bg-rose-500 flex items-center justify-center text-white hover:bg-rose-600 hover:scale-110 transition-all shadow-2xl shadow-rose-500/40 border-4 border-white/10 active:scale-90">
                  <PhoneOff size={32} />
                </button>
                <button className="w-16 h-16 rounded-full bg-white/5 backdrop-blur-2xl flex items-center justify-center text-white hover:bg-white/10 hover:scale-110 transition-all border border-white/10 shadow-lg group">
                  <Video size={26} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Interaction Panel (Floating) */}
              <div className="absolute left-8 bottom-32 w-16 space-y-4 z-20 hidden lg:block">
                 {[MessageCircle, FileText, Info].map((Icon, idx) => (
                     <button key={idx} className="w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all shadow-xl">
                        <Icon size={24} />
                     </button>
                 ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};

export default Consult;
