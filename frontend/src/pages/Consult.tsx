import { useState } from "react";
import { Stethoscope, MessageCircle, Phone, Video, Send, Bot, Clock, Star, Shield, ChevronRight, ArrowRight, ArrowLeft, CheckCircle2, CalendarDays, Calendar, Mic, MicOff, VideoOff, PhoneOff, User, Paperclip, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";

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
  { id: "chat", icon: MessageCircle, label: "Chat" },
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
      <div className="w-full">
        {/* Phase Indicator */}
        {phase !== "success" && (
          <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2 no-scrollbar">
            <div className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${phase === "triage" ? "bg-primary text-primary-foreground" : "bg-success/10 text-success"}`}>
              {phase === "triage" ? <Bot size={16} /> : <CheckCircle2 size={16} />}
              1. Symptom Check
            </div>
            <ChevronRight size={16} className="text-muted-foreground shrink-0" />
            <div className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
              phase === "select" ? "bg-primary text-primary-foreground" : 
              phase === "scheduling" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            }`}>
              {phase === "scheduling" ? <CheckCircle2 size={16} /> : <Stethoscope size={16} />}
              2. Matched Doctors
            </div>
            <ChevronRight size={16} className="text-muted-foreground shrink-0" />
            <div className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${phase === "scheduling" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              <CalendarDays size={16} />
              3. Book Appointment
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {phase === "triage" && (
            <motion.div key="triage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -40 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chat */}
              <div className="lg:col-span-2 bg-card rounded-2xl shadow-card border border-border flex flex-col h-[calc(100vh-16rem)] min-h-[500px]">
                <div className="p-4 border-b border-border flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Bot size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">EDAH Health Assistant</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" /> Online
                    </p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm flex items-center gap-2 ${
                        msg.from === "user"
                          ? "bg-primary text-primary-foreground rounded-br-md"
                          : "bg-muted text-foreground rounded-bl-md"
                      }`}>
                        {msg.isAttachment && <FileText size={16} />}
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="p-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={handleAttach} 
                      className="w-11 h-11 rounded-xl bg-muted text-muted-foreground flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors shrink-0 tooltip-trigger"
                      title="Attach Medical Report"
                    >
                      <Paperclip size={18} />
                    </button>
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                      placeholder="Type your response..."
                      className="flex-1 h-11 px-4 rounded-xl bg-muted border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button onClick={sendMessage} className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors shrink-0">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Info Sidebar */}
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-card rounded-2xl p-5 shadow-card border border-border">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Shield size={14} className="text-primary" />
                    How it works
                  </h3>
                  <div className="space-y-3">
                    {[
                      { icon: Bot, text: "Answer a few questions about your symptoms" },
                      { icon: Stethoscope, text: "Get matched with verified doctors" },
                      { icon: CalendarDays, text: "Book an appointment for video, voice, or chat" },
                    ].map((step, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <step.icon size={14} className="text-primary" />
                        </div>
                        <p className="text-xs text-muted-foreground">{step.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-card rounded-2xl p-5 shadow-card border border-border">
                  <h3 className="text-sm font-semibold mb-3">Quick Symptoms</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Headache", "Fever", "Cough", "Fatigue", "Nausea", "Stomach pain", "Dizziness", "Back pain"].map((s) => (
                      <button
                        key={s}
                        onClick={() => { setInput(s); }}
                        className="text-xs px-3 py-1.5 rounded-lg bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {attachments.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl p-5 shadow-card border border-border">
                    <h3 className="text-sm font-semibold mb-3">Saved Files</h3>
                    <div className="space-y-2">
                      {attachments.map((file, i) => (
                        <div key={i} className="flex items-center justify-between bg-muted/40 p-2.5 rounded-xl border border-transparent hover:border-border transition-colors">
                          <div className="flex items-center gap-2 overflow-hidden">
                            <FileText size={14} className="text-primary shrink-0" />
                            <p className="text-xs truncate font-medium">{file}</p>
                          </div>
                          <span className="text-[9px] text-success font-bold bg-success/10 px-1.5 py-0.5 rounded-md shrink-0">Attached</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {phase === "select" && (
            <motion.div key="select" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold mb-1">Doctors for You</h3>
                <p className="text-sm text-muted-foreground mb-6">Based on your symptoms, we recommend booking a session with these specialists.</p>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {doctors.map((doc) => (
                    <div key={doc.name} className={`bg-card rounded-2xl p-6 shadow-card border transition-all hover:shadow-elevated ${!doc.available ? "opacity-60 grayscale-[0.5]" : "border-border"}`}>
                      <div className="flex items-start gap-4 mb-5">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-muted inline-flex shrink-0 shadow-sm border border-border">
                          <img src={doc.photo} alt={doc.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="text-base font-bold truncate">{doc.name}</h4>
                            {doc.available && <span className="w-2 h-2 rounded-full bg-success shrink-0" />}
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">{doc.specialty}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-2">
                            <div className="flex items-center gap-1">
                              <Star size={14} className="text-warning fill-warning" />
                              <span className="text-xs font-semibold">{doc.rating}</span>
                              <span className="text-[11px] text-muted-foreground">({doc.reviews})</span>
                            </div>
                            <span className="text-[11px] font-medium px-2 py-0.5 bg-muted rounded-md">{doc.experience}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-end justify-between mt-auto">
                        <div>
                          <p className="text-[11px] text-muted-foreground font-medium mb-1">Consultation Fee</p>
                          <p className="text-lg font-bold text-primary">{doc.price}</p>
                        </div>
                        {doc.available ? (
                          <button 
                            onClick={() => {
                              setSelectedDoctor(doc);
                              setPhase("scheduling");
                            }}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
                          >
                            Get Appointment
                          </button>
                        ) : (
                          <button disabled className="bg-muted text-muted-foreground px-5 py-2.5 rounded-xl text-sm font-semibold cursor-not-allowed">
                            Unavailable
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={() => setPhase("triage")} className="text-sm text-muted-foreground hover:text-foreground font-medium transition-colors">
                ← Back to symptom check
              </button>
            </motion.div>
          )}

          {phase === "scheduling" && selectedDoctor && (
            <motion.div key="scheduling" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="max-w-3xl mx-auto space-y-8">
              
              <div className="bg-card rounded-3xl p-6 md:p-8 shadow-card border border-border">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border">
                  <button onClick={() => setPhase("select")} className="p-2 -ml-2 rounded-xl hover:bg-muted/80 transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground">
                    <ArrowLeft size={20} />
                  </button>
                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-muted inline-flex shrink-0 shadow-sm border border-border">
                    <img src={selectedDoctor.photo} alt={selectedDoctor.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold">Book with {selectedDoctor.name}</h2>
                    <p className="text-sm text-muted-foreground">{selectedDoctor.specialty} • {selectedDoctor.price}/session</p>
                  </div>
                </div>

                {/* 1. Date Selection */}
                <div className="mb-8">
                  <h3 className="text-sm flex items-center gap-2 font-bold mb-4">
                    <Calendar size={18} className="text-primary" />
                    Select Date
                  </h3>
                  <div className="flex overflow-x-auto gap-3 pb-2 -mx-2 px-2 snap-x no-scrollbar">
                    {dates.map((d, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setSelectedDateIndex(idx); setSelectedSlot(null); }}
                        className={`shrink-0 snap-start flex flex-col items-center justify-center w-16 h-20 rounded-2xl border transition-all ${
                          selectedDateIndex === idx 
                          ? "bg-primary text-primary-foreground border-primary shadow-md" 
                          : "bg-surface-container-low border-transparent hover:border-border text-foreground"
                        }`}
                      >
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedDateIndex === idx ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                          {d.isToday ? "TDY" : d.dayName}
                        </span>
                        <span className="text-xl font-display font-bold mt-1">{d.dayNum}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground font-medium mt-3 ml-1">{dates[selectedDateIndex].fullDate}</p>
                </div>

                {/* 2. Time Slot Selection */}
                <div className="mb-8">
                  <h3 className="text-sm flex items-center gap-2 font-bold mb-4">
                    <Clock size={18} className="text-primary" />
                    Select Time
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {availableSlots.map((slot) => (
                      <button
                        key={slot.time}
                        disabled={slot.reserved}
                        onClick={() => !slot.reserved && setSelectedSlot(slot.time)}
                        className={`py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                          slot.reserved
                          ? "bg-muted text-muted-foreground/50 border-transparent cursor-not-allowed opacity-60 line-through"
                          : selectedSlot === slot.time
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-surface-container-low border-transparent hover:border-border text-foreground"
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Medium Selection */}
                <div className="mb-8">
                  <h3 className="text-sm flex items-center gap-2 font-bold mb-4">
                    <Video size={18} className="text-primary" />
                    Consultation Medium
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {consultMediums.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setSelectedMedium(m.id)}
                        className={`flex flex-col items-center justify-center gap-2 py-4 rounded-xl border transition-all ${
                          selectedMedium === m.id
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-surface-container-low border-transparent hover:border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <m.icon size={24} />
                        <span className="text-sm font-semibold">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <button onClick={() => setPhase("select")} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-2">
                    Cancel
                  </button>
                  <button 
                    disabled={!selectedSlot || !selectedMedium}
                    onClick={() => setPhase("success")}
                    className={`px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 transition-all ${
                      selectedSlot && selectedMedium 
                      ? "bg-primary text-primary-foreground shadow-card hover:bg-primary/90 hover:shadow-elevated"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                    }`}
                  >
                    Confirm Booking
                    <CheckCircle2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {phase === "success" && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto text-center py-12">
              <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} className="text-success" />
              </div>
              <h2 className="font-display text-3xl font-bold mb-3">Booking Confirmed!</h2>
              <p className="text-muted-foreground mb-8">
                Your appointment with <strong className="text-foreground">{selectedDoctor?.name}</strong> is scheduled for <strong className="text-foreground">{dates[selectedDateIndex]?.fullDate} at {selectedSlot}</strong> via <strong className="text-foreground capitalize">{selectedMedium}</strong>.
              </p>
              <div className="bg-card rounded-2xl p-6 border border-border shadow-sm mb-8 text-left space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-border">
                  <span className="text-sm text-muted-foreground">Consultation Fee</span>
                  <span className="font-bold text-primary">{selectedDoctor?.price}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Meeting Link</span>
                  <span className="text-sm font-semibold text-primary/80">Available 10m before</span>
                </div>
              </div>
              <button 
                onClick={() => selectedMedium === "video" ? setPhase("incall") : window.location.href = "/"} 
                className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-bold shadow-card hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                {selectedMedium === "video" ? <><Video size={18} /> Join Video Room Now</> : "Return to Dashboard"}
              </button>
            </motion.div>
          )}
          {phase === "incall" && selectedDoctor && (
            <motion.div key="incall" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="fixed inset-0 z-50 bg-black flex flex-col">
              <img src={selectedDoctor.photo} alt={selectedDoctor.name} className="absolute inset-0 w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/60" />
              
              {/* Header */}
              <div className="relative z-10 p-6 sm:p-8 flex justify-between items-start">
                <div>
                  <h2 className="text-white font-display text-2xl sm:text-3xl font-bold drop-shadow-md">{selectedDoctor.name}</h2>
                  <p className="text-white/80 text-sm flex items-center gap-2 mt-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse outline outline-2 outline-red-500/30" /> 00:14
                  </p>
                </div>
              </div>

              {/* PIP User View */}
              <div className="absolute top-6 right-6 sm:top-8 sm:right-8 w-24 h-36 sm:w-36 sm:h-52 rounded-2xl bg-gray-900 border-2 border-white/20 overflow-hidden shadow-2xl z-20 flex flex-col relative group">
                <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center cursor-pointer transition-all">
                   <VideoOff size={24} className="text-white/80" />
                </div>
                <div className="w-full h-full bg-muted flex items-center justify-center">
                   <User size={40} className="text-muted-foreground opacity-50" />
                </div>
              </div>

              {/* Controls */}
              <div className="mt-auto relative z-10 pb-12 flex justify-center items-center gap-6">
                <button className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all outline outline-1 outline-white/20">
                  <Mic size={24} />
                </button>
                <button onClick={() => window.location.href = "/"} className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 hover:scale-105 transition-all shadow-lg shadow-red-500/30">
                  <PhoneOff size={28} />
                </button>
                <button className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all outline outline-1 outline-white/20">
                  <Video size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};

export default Consult;
