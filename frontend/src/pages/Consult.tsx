import { useState } from "react";
import { Stethoscope, MessageCircle, Phone, Video, Send, Bot, User, Clock, Star, Shield, ChevronRight, ArrowRight, CheckCircle2, Thermometer, Activity, HeartPulse } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";

type Phase = "triage" | "select";

interface TriageMessage {
  from: "bot" | "user";
  text: string;
}

const triageQuestions = [
  "Hello! 👋 I'm your EDAH health assistant. What symptoms are you experiencing?",
  "How long have you been feeling this way?",
  "Do you have a fever? If so, what's your temperature?",
  "Are you currently taking any medication?",
  "Thank you. Based on your symptoms, I recommend consulting with a General Practitioner. Let me connect you with available doctors.",
];

const doctors = [
  { name: "Dr. Aminata Konaté", specialty: "General Practitioner", rating: 4.9, reviews: 312, experience: "12 years", price: "5,000 FCFA", available: true, languages: ["French", "English"], photo: "AK" },
  { name: "Dr. Ibrahim Cissé", specialty: "General Practitioner", rating: 4.7, reviews: 198, experience: "8 years", price: "4,500 FCFA", available: true, languages: ["French"], photo: "IC" },
  { name: "Dr. Marie Touré", specialty: "Internal Medicine", rating: 4.8, reviews: 256, experience: "15 years", price: "7,500 FCFA", available: false, languages: ["French", "English"], photo: "MT" },
  { name: "Dr. Ousmane Diallo", specialty: "General Practitioner", rating: 4.6, reviews: 143, experience: "6 years", price: "4,000 FCFA", available: true, languages: ["French", "Dioula"], photo: "OD" },
];

const consultTypes = [
  { type: "chat", icon: MessageCircle, label: "Chat", desc: "Text-based consultation", price: "Free", duration: "~20 min" },
  { type: "voice", icon: Phone, label: "Voice Call", desc: "Audio consultation", price: "+1,000 FCFA", duration: "~15 min" },
  { type: "video", icon: Video, label: "Video Call", desc: "Face-to-face consultation", price: "+2,500 FCFA", duration: "~20 min" },
];

const Consult = () => {
  const [phase, setPhase] = useState<Phase>("triage");
  const [messages, setMessages] = useState<TriageMessage[]>([{ from: "bot", text: triageQuestions[0] }]);
  const [input, setInput] = useState("");
  const [questionIdx, setQuestionIdx] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [selectedConsultType, setSelectedConsultType] = useState<string | null>(null);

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

  return (
    <AppLayout title="Consultation" subtitle="Talk to a verified healthcare professional">
      <div className="max-w-6xl">
        {/* Phase Indicator */}
        <div className="flex items-center gap-3 mb-6">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${phase === "triage" ? "bg-primary text-primary-foreground" : "bg-success/10 text-success"}`}>
            {phase === "select" ? <CheckCircle2 size={16} /> : <Bot size={16} />}
            1. Symptom Check
          </div>
          <ChevronRight size={16} className="text-muted-foreground" />
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${phase === "select" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            <Stethoscope size={16} />
            2. Choose Doctor
          </div>
        </div>

        <AnimatePresence mode="wait">
          {phase === "triage" ? (
            <motion.div key="triage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -40 }} className="grid grid-cols-3 gap-6">
              {/* Chat */}
              <div className="col-span-2 bg-card rounded-2xl shadow-card border border-border flex flex-col" style={{ height: "520px" }}>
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
                      <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                        msg.from === "user"
                          ? "bg-primary text-primary-foreground rounded-br-md"
                          : "bg-muted text-foreground rounded-bl-md"
                      }`}>
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="p-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                      placeholder="Type your response..."
                      className="flex-1 h-11 px-4 rounded-xl bg-muted border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button onClick={sendMessage} className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Info Sidebar */}
              <div className="col-span-1 space-y-4">
                <div className="bg-card rounded-2xl p-5 shadow-card border border-border">
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Shield size={14} className="text-primary" />
                    How it works
                  </h3>
                  <div className="space-y-3">
                    {[
                      { icon: Bot, text: "Answer a few questions about your symptoms" },
                      { icon: Stethoscope, text: "Get matched with verified doctors" },
                      { icon: MessageCircle, text: "Choose chat, voice, or video call" },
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
              </div>
            </motion.div>
          ) : (
            <motion.div key="select" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              {/* Consult Type Selection */}
              <div className="grid grid-cols-3 gap-4">
                {consultTypes.map((ct) => (
                  <button
                    key={ct.type}
                    onClick={() => setSelectedConsultType(ct.type)}
                    className={`bg-card rounded-2xl p-5 shadow-card border text-left transition-all ${
                      selectedConsultType === ct.type ? "border-primary shadow-elevated" : "border-border hover:shadow-elevated"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${selectedConsultType === ct.type ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}>
                        <ct.icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{ct.label}</p>
                        <p className="text-[10px] text-muted-foreground">{ct.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-primary">{ct.price}</span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock size={10} /> {ct.duration}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Doctor List */}
              <div>
                <h3 className="font-display text-base font-semibold mb-4">Available Doctors</h3>
                <div className="grid grid-cols-2 gap-4">
                  {doctors.map((doc) => (
                    <motion.div
                      key={doc.name}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => setSelectedDoctor(doc.name)}
                      className={`bg-card rounded-2xl p-5 shadow-card border cursor-pointer transition-all ${
                        selectedDoctor === doc.name ? "border-primary shadow-elevated" : "border-border hover:shadow-elevated"
                      } ${!doc.available ? "opacity-60" : ""}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="font-display font-bold text-primary">{doc.photo}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold">{doc.name}</p>
                            {doc.available ? (
                              <span className="w-2 h-2 rounded-full bg-success" />
                            ) : (
                              <span className="text-[9px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">Unavailable</span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">{doc.specialty}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1">
                              <Star size={12} className="text-warning fill-warning" />
                              <span className="text-xs font-semibold">{doc.rating}</span>
                              <span className="text-[10px] text-muted-foreground">({doc.reviews})</span>
                            </div>
                            <span className="text-[10px] text-muted-foreground">{doc.experience}</span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-2">
                            {doc.languages.map((l) => (
                              <span key={l} className="text-[9px] bg-muted text-muted-foreground px-2 py-0.5 rounded-lg">{l}</span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-primary">{doc.price}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">per session</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Book Button */}
              {selectedDoctor && selectedConsultType && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                  <button className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-2xl font-semibold shadow-card hover:shadow-elevated transition-all text-sm">
                    Book Consultation
                    <ArrowRight size={18} />
                  </button>
                </motion.div>
              )}

              <button onClick={() => { setPhase("triage"); setMessages([{ from: "bot", text: triageQuestions[0] }]); setQuestionIdx(1); }} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                ← Back to symptom check
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};

export default Consult;
