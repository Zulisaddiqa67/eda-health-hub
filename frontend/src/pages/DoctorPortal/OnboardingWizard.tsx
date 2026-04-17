import { useState } from "react";
import { 
  User, 
  GraduationCap, 
  FileUp, 
  Settings, 
  CheckCircle2, 
  Plus, 
  Trash2,
  ChevronRight,
  ChevronLeft,
  Camera,
  UploadCloud,
  Check,
  Video,
  MessagesSquare,
  Mic,
  Clock,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { specializations, degrees, cities } from "@/lib/doctorData";
import { useNavigate } from "react-router-dom";

type Step = 'profile' | 'education' | 'documents' | 'pending' | 'teleconsultation';

const OnboardingWizard = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>('profile');
  const [certifications, setCertifications] = useState([{ id: 1, degree: "", institute: "", year: "" }]);

  const addCertification = () => {
    setCertifications([...certifications, { id: Date.now(), degree: "", institute: "", year: "" }]);
  };

  const removeCertification = (id: number) => {
    if (certifications.length > 1) {
      setCertifications(certifications.filter(c => c.id !== id));
    }
  };

  const steps = [
    { id: 'profile', label: 'Basic Profile', icon: User },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'documents', label: 'Verification', icon: FileUp },
    { id: 'teleconsultation', label: 'Settings', icon: Settings },
  ];

  const handleNext = () => {
    if (currentStep === 'profile') setCurrentStep('education');
    else if (currentStep === 'education') setCurrentStep('documents');
    else if (currentStep === 'documents') setCurrentStep('pending');
    else if (currentStep === 'teleconsultation') navigate("/doctor/dashboard");
  };

  const handleBack = () => {
    if (currentStep === 'education') setCurrentStep('profile');
    else if (currentStep === 'documents') setCurrentStep('education');
    else if (currentStep === 'teleconsultation') setCurrentStep('documents');
  };

  return (
    <div className="doctor-portal min-h-screen bg-slate-50 font-body p-6 lg:p-12 flex flex-col items-center relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      {currentStep !== 'pending' && (
        <div className="w-full max-w-4xl mb-12 relative z-10">
          <div className="flex items-center justify-between bg-white/50 backdrop-blur-xl p-6 rounded-[2.5rem] depth-1 border border-white/40">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = steps.findIndex(s => s.id === currentStep) > idx;

              return (
                <div key={step.id} className="flex flex-col items-center gap-2 group">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border relative",
                    isActive ? "bg-primary text-white glow-primary border-primary scale-110" : 
                    isCompleted ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-white text-slate-400 border-slate-200"
                  )}>
                    {isCompleted ? <CheckCircle2 size={24} strokeWidth={2.5} /> : <Icon size={24} />}
                    {isActive && <div className="absolute -inset-1 bg-primary/20 rounded-2xl animate-pulse -z-10" />}
                  </div>
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest transition-colors",
                    isActive ? "text-primary" : isCompleted ? "text-emerald-600" : "text-slate-400"
                  )}>{step.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl glass rounded-[3rem] p-8 lg:p-12 depth-3 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700 overflow-hidden border-white/60">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.03] to-transparent pointer-events-none" />
        
        {currentStep === 'profile' && (
          <div className="space-y-8 relative z-10">
            <div className="space-y-3">
              <h2 className="text-4xl font-black italic tracking-tight text-slate-900 uppercase">Doctor Profile</h2>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest">Section 01/04</span>
                <div className="h-px flex-1 bg-slate-200/60" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2 group">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-primary italic ml-1">Medical Specialization</Label>
                <Select>
                  <SelectTrigger className="h-14 bg-white/50 border-slate-200 rounded-2xl px-5 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all shadow-sm">
                    <SelectValue placeholder="Search Specialization..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-slate-200 shadow-elevated">
                    {specializations.map(s => <SelectItem key={s} value={s.toLowerCase()}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-primary italic ml-1">Experience (Years)</Label>
                  <Input type="number" className="h-14 bg-white/50 border-slate-200 rounded-2xl px-5 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all shadow-sm" placeholder="e.g. 10" />
                </div>
                <div className="space-y-2 group">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-primary italic ml-1">City</Label>
                  <Select>
                    <SelectTrigger className="h-14 bg-white/50 border-slate-200 rounded-2xl px-5 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all shadow-sm">
                      <SelectValue placeholder="Select City" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-slate-200 shadow-elevated">
                      {cities.map(c => <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2 group">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-focus-within:text-primary italic ml-1">Clinic / Hospital Name</Label>
                <Input className="h-14 bg-white/50 border-slate-200 rounded-2xl px-5 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all shadow-sm" placeholder="Abidjan Heart Center" />
              </div>

              <Button onClick={handleNext} className="w-full h-14 bg-primary hover:bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest glow-primary transition-all gap-3 hov-scale mt-4">
                Save & Continue <ChevronRight size={18} strokeWidth={3} />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'education' && (
          <div className="space-y-8 relative z-10">
            <div className="space-y-3 flex justify-between items-end gap-4">
              <div className="flex-1">
                <h2 className="text-4xl font-black italic tracking-tight text-slate-900 uppercase">Education</h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] font-black text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest shrink-0">Section 02/04</span>
                  <div className="h-px flex-1 bg-slate-200/60" />
                </div>
              </div>
              <Button 
                onClick={addCertification}
                variant="outline" 
                className="rounded-2xl border-2 border-slate-200 hover:border-primary hover:text-primary gap-2 font-black uppercase text-[10px] tracking-widest transition-all h-11 px-4 mb-1 shadow-sm active:scale-95"
              >
                <Plus size={14} strokeWidth={3} /> Add Degree
              </Button>
            </div>

            <div className="space-y-6 max-h-[450px] overflow-y-auto pr-3 custom-scrollbar">
              {certifications.map((cert, index) => (
                <div key={cert.id} className="p-8 bg-white/50 border border-white/60 rounded-[2.5rem] space-y-5 relative group animate-in slide-in-from-right-4 duration-500 depth-1 hover:depth-2 transition-all">
                  {certifications.length > 1 && (
                    <button 
                      onClick={() => removeCertification(cert.id)}
                      className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-all hover:scale-110"
                    >
                      <Trash2 size={18} strokeWidth={2.5} />
                    </button>
                  )}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic ml-1">Degree</Label>
                      <Select>
                        <SelectTrigger className="bg-white border-slate-200 rounded-xl font-bold text-sm h-12 shadow-sm">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl shadow-elevated">
                          {degrees.map(d => <SelectItem key={d} value={d.toLowerCase()}>{d}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic ml-1">Graduation Year</Label>
                      <Input className="bg-white border-slate-200 rounded-xl font-bold text-sm h-12 shadow-sm" placeholder="2015" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic ml-1">Institute / University Name</Label>
                    <Input className="bg-white border-slate-200 rounded-xl font-bold text-sm h-12 shadow-sm" placeholder="Université Félix Houphouët-Boigny" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="ghost" onClick={handleBack} className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest text-xs gap-2 hover:bg-white/50">
                <ChevronLeft size={18} strokeWidth={3} /> Back
              </Button>
              <Button onClick={handleNext} className="flex-[2] h-14 bg-primary hover:bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest glow-primary transition-all gap-3 hov-scale">
                Save & Continue <ChevronRight size={18} strokeWidth={3} />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'documents' && (
          <div className="space-y-8 relative z-10">
            <div className="space-y-3 text-center">
              <h2 className="text-4xl font-black italic tracking-tight text-slate-900 uppercase leading-none">Verification</h2>
              <div className="flex items-center gap-3">
                 <div className="h-px flex-1 bg-slate-200/60" />
                 <span className="text-[10px] font-black text-primary px-4 py-1.5 bg-primary/10 rounded-full uppercase tracking-widest border border-primary/20">Section 03/04 • Security Protocol</span>
                 <div className="h-px flex-1 bg-slate-200/60" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              {[
                { label: "PMC Certificate", icon: CheckCircle2, sub: "Medical License" },
                { label: "Identity Card", icon: User, sub: "Front & Back" },
                { label: "Degree Certificates", icon: GraduationCap, sub: "Highest Qualification" },
                { label: "Profile Photo", icon: Camera, sub: "Professional Portrait" }
              ].map((doc, i) => (
                <label key={i} className="group cursor-pointer">
                  <div className="h-44 border-2 border-dashed border-slate-200 bg-white/50 rounded-[2rem] flex flex-col items-center justify-center p-6 text-center group-hover:bg-primary/5 group-hover:border-primary/40 transition-all depth-1 hover:depth-2 active:scale-95">
                    <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-3 text-slate-400 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                       <UploadCloud size={28} strokeWidth={2.5} />
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-widest text-slate-900 leading-none">{doc.label}</p>
                    <p className="text-[9px] font-bold text-slate-400 italic mt-1.5 uppercase tracking-tighter">{doc.sub}</p>
                  </div>
                  <input type="file" className="hidden" />
                </label>
              ))}
            </div>

            <div className="flex gap-4 pt-4 border-t border-slate-100">
              <Button variant="ghost" onClick={handleBack} className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest text-xs gap-2 hover:bg-white/50">
                <ChevronLeft size={18} strokeWidth={3} /> Back
              </Button>
              <Button onClick={handleNext} className="flex-[2] h-14 bg-slate-900 hover:bg-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl transition-all gap-3 hov-scale">
                Submit for Physician Review <ChevronRight size={18} strokeWidth={3} />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'pending' && (
          <div className="text-center space-y-10 animate-in zoom-in-95 duration-700 py-12 relative z-10">
            <div className="w-36 h-36 rounded-[3rem] bg-indigo-50/50 flex items-center justify-center mx-auto relative depth-2 border border-white/60">
              <div className="absolute -inset-4 rounded-[4rem] border-4 border-primary/20 animate-ping opacity-20" />
              <div className="absolute -inset-8 rounded-[5rem] border-2 border-primary/10 animate-pulse opacity-20" />
              <Clock className="text-primary" size={72} strokeWidth={1.5} />
            </div>
            
            <div className="space-y-5 max-w-sm mx-auto">
              <h2 className="text-4xl font-black italic tracking-tight text-slate-900 uppercase leading-[0.9]">Profile Under Review</h2>
              <p className="text-xs font-bold text-slate-500 leading-relaxed uppercase italic tracking-widest">
                Your application has been received by the <span className="text-primary font-black border-b border-primary/30">Clinical Board</span>. 
              </p>
              <div className="bg-indigo-50/40 p-5 rounded-3xl border border-indigo-100/50 space-y-2">
                 <p className="text-[10px] text-indigo-900 font-bold leading-relaxed uppercase tracking-tighter">
                   Strict verification takes <span className="text-primary underline font-black">24-48 hours</span>. You will receive an SMS and Email notification once your dashboard access is granted.
                 </p>
              </div>
            </div>

            <div className="pt-4">
               <button 
                onClick={() => setCurrentStep('teleconsultation')} 
                className="group flex flex-col items-center gap-3 mx-auto"
               >
                 <div className="px-8 h-12 rounded-2xl bg-white border border-slate-200 text-slate-400 font-black uppercase text-[10px] tracking-widest transition-all group-hover:border-primary group-hover:text-primary flex items-center gap-3 shadow-sm active:scale-95">
                   Board Approval Simulation <ArrowRight size={14} />
                 </div>
               </button>
            </div>
          </div>
        )}

        {currentStep === 'teleconsultation' && (
          <div className="space-y-8 relative z-10">
            <div className="space-y-3">
              <h2 className="text-4xl font-black italic tracking-tight text-slate-900 uppercase">Service Config</h2>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest">Final Section 04/04 • Rates</span>
                <div className="h-px flex-1 bg-slate-200/60" />
              </div>
            </div>

            <div className="space-y-5">
              {[
                { type: "Video Consultation", icon: Video, color: "bg-indigo-50 text-indigo-600 border-indigo-100", toggle: true },
                { type: "Audio Calls", icon: Mic, color: "bg-violet-50 text-violet-600 border-violet-100", toggle: true },
                { type: "Chat Consultations", icon: MessagesSquare, color: "bg-blue-50 text-blue-600 border-blue-100", toggle: false }
              ].map((item, i) => (
                <div key={i} className="bg-white/50 border border-white/60 rounded-[2.5rem] p-6 flex items-center justify-between group transition-all depth-1 hover:depth-2 active:scale-[0.98]">
                  <div className="flex items-center gap-5">
                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border", item.color)}>
                      <item.icon size={28} strokeWidth={2.5} />
                    </div>
                    <div>
                       <p className="text-sm font-black text-slate-900 uppercase italic tracking-tight">{item.type}</p>
                       <div className="flex items-center gap-3 mt-1.5 p-2 bg-white/40 rounded-xl border border-white/40 shadow-sm">
                          <Label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Session Rate</Label>
                          <div className="flex items-center gap-2">
                             <Input className="h-5 w-24 bg-transparent border-0 border-b border-slate-200 text-[11px] font-black p-0 text-primary focus:ring-0 focus:border-primary" placeholder="10,000" />
                             <span className="text-[8px] font-black text-slate-400 opacity-50">FCFA</span>
                          </div>
                       </div>
                    </div>
                  </div>
                  <Switch defaultChecked={item.toggle} className="data-[state=checked]:bg-primary h-7 w-12" />
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Button onClick={() => navigate("/doctor/dashboard")} className="w-full h-16 bg-primary hover:bg-indigo-600 text-white rounded-[2rem] text-sm font-black uppercase tracking-widest glow-primary transition-all gap-4 hov-scale">
                Complete Setup & Launch Dashboard <ChevronRight size={20} strokeWidth={4} />
              </Button>
            </div>
          </div>
        )}
      </div>

      <p className="mt-12 text-[10px] font-black italic uppercase text-slate-400 tracking-[0.4em] relative z-10 opacity-40">Sectioned Physician Onboarding Platform</p>
    </div>
  );
};

export default OnboardingWizard;
