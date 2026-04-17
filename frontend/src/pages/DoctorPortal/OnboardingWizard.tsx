import { useState, useEffect } from "react";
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

  // Load progress from localStorage
  useEffect(() => {
    const savedStep = localStorage.getItem('doctor_onboarding_step');
    const savedCerts = localStorage.getItem('doctor_onboarding_certs');
    if (savedStep) setCurrentStep(savedStep as Step);
    if (savedCerts) setCertifications(JSON.parse(savedCerts));
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('doctor_onboarding_step', currentStep);
    localStorage.setItem('doctor_onboarding_certs', JSON.stringify(certifications));
  }, [currentStep, certifications]);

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
    else if (currentStep === 'teleconsultation') {
      localStorage.removeItem('doctor_onboarding_step');
      localStorage.removeItem('doctor_onboarding_certs');
      navigate("/doctor/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep === 'education') setCurrentStep('profile');
    else if (currentStep === 'documents') setCurrentStep('education');
    else if (currentStep === 'teleconsultation') setCurrentStep('documents');
  };

  return (
    <div className="min-h-screen bg-background font-body p-6 lg:p-12 flex flex-col items-center relative overflow-hidden">
      {/* Premium Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      {currentStep !== 'pending' && (
        <div className="w-full max-w-4xl mb-12 relative z-10">
          <div className="flex items-center justify-between bg-card p-6 rounded-[2.5rem] shadow-card border border-border">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = steps.findIndex(s => s.id === currentStep) > idx;

              return (
                <div key={step.id} className="flex flex-col items-center gap-2 group">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border relative",
                    isActive ? "bg-primary text-primary-foreground shadow-card border-primary scale-110" : 
                    isCompleted ? "bg-success/10 text-success border-success/20" : "bg-muted text-muted-foreground border-border"
                  )}>
                    {isCompleted ? <CheckCircle2 size={24} /> : <Icon size={24} />}
                    {isActive && <div className="absolute -inset-1 bg-primary/20 rounded-2xl animate-pulse -z-10" />}
                  </div>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest transition-colors",
                    isActive ? "text-primary" : isCompleted ? "text-success" : "text-muted-foreground"
                  )}>{step.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl bg-card rounded-[3rem] p-8 lg:p-12 shadow-elevated relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700 overflow-hidden border border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-transparent pointer-events-none" />
        
        {currentStep === 'profile' && (
          <div className="space-y-8 relative z-10 text-left">
            <div className="space-y-3">
              <h1 className="text-4xl font-display font-bold tracking-tight text-foreground uppercase">Doctor Profile</h1>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest border border-primary/20">Section 01/04</span>
                <div className="h-px flex-1 bg-border" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2 group">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-focus-within:text-primary ml-1 Transition-colors">Medical Specialization</Label>
                <Select>
                  <SelectTrigger className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:ring-2 focus:ring-primary/20 transition-all">
                    <SelectValue placeholder="Search Specialization..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-border shadow-elevated">
                    {specializations.map(s => <SelectItem key={s} value={s.toLowerCase()}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2 group">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-focus-within:text-primary ml-1 transition-colors">Experience (Years)</Label>
                  <Input type="number" className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:ring-2 focus:ring-primary/20 transition-all" placeholder="e.g. 10" />
                </div>
                <div className="space-y-2 group">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-focus-within:text-primary ml-1 transition-colors">City</Label>
                  <Select>
                    <SelectTrigger className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:ring-2 focus:ring-primary/20 transition-all">
                      <SelectValue placeholder="Select City" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-border shadow-elevated">
                      {cities.map(c => <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2 group">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-focus-within:text-primary ml-1 transition-colors">Clinic / Hospital Name</Label>
                <Input className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Abidjan Heart Center" />
              </div>

              <Button onClick={handleNext} className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl text-xs font-bold uppercase tracking-widest shadow-card transition-all gap-3 mt-4">
                Save & Continue <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'education' && (
          <div className="space-y-8 relative z-10 text-left">
            <div className="space-y-3 flex justify-between items-end gap-4">
              <div className="flex-1">
                <h2 className="text-4xl font-display font-bold tracking-tight text-foreground uppercase">Education</h2>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest border border-primary/20 shrink-0">Section 02/04</span>
                  <div className="h-px flex-1 bg-border" />
                </div>
              </div>
              <Button 
                onClick={addCertification}
                variant="outline" 
                className="rounded-2xl border-border hover:border-primary hover:bg-primary/5 hover:text-primary gap-2 font-bold uppercase text-[10px] tracking-widest transition-all h-11 px-4 mb-1 shadow-card active:scale-95"
              >
                <Plus size={14} /> Add Degree
              </Button>
            </div>

            <div className="space-y-6 max-h-[450px] overflow-y-auto pr-3 custom-scrollbar">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-8 bg-muted/50 border border-border rounded-[2.5rem] space-y-5 relative group animate-in slide-in-from-right-4 duration-500 shadow-card hover:shadow-elevated transition-all">
                  {certifications.length > 1 && (
                    <button 
                      onClick={() => removeCertification(cert.id)}
                      className="absolute top-6 right-6 text-muted-foreground hover:text-destructive transition-all hover:scale-110"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Degree</Label>
                      <Select>
                        <SelectTrigger className="bg-card border-border rounded-xl font-semibold text-sm h-12">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent className="rounded-xl shadow-elevated">
                          {degrees.map(d => <SelectItem key={d} value={d.toLowerCase()}>{d}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Graduation Year</Label>
                      <Input className="bg-card border-border rounded-xl font-semibold text-sm h-12" placeholder="2015" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Institute / University Name</Label>
                    <Input className="bg-card border-border rounded-xl font-semibold text-sm h-12" placeholder="Université Félix Houphouët-Boigny" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="ghost" onClick={handleBack} className="flex-1 h-14 rounded-2xl font-bold uppercase tracking-widest text-xs gap-2 hover:bg-muted transition-colors">
                <ChevronLeft size={18} /> Back
              </Button>
              <Button onClick={handleNext} className="flex-[2] h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl text-xs font-bold uppercase tracking-widest shadow-card transition-all gap-3 overflow-hidden">
                Save & Continue <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'documents' && (
          <div className="space-y-8 relative z-10 text-left">
            <div className="space-y-3 text-center">
              <h2 className="text-4xl font-display font-bold tracking-tight text-foreground uppercase leading-none">Verification</h2>
              <div className="flex items-center gap-3">
                 <div className="h-px flex-1 bg-border" />
                 <span className="text-[10px] font-bold text-primary px-4 py-1.5 bg-primary/10 rounded-full uppercase tracking-widest border border-primary/20">Section 03/04 • Security Protocol</span>
                 <div className="h-px flex-1 bg-border" />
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
                  <div className="h-44 border-2 border-dashed border-border bg-muted/30 rounded-[2rem] flex flex-col items-center justify-center p-6 text-center group-hover:bg-primary/5 group-hover:border-primary/40 transition-all shadow-card hover:shadow-elevated active:scale-95">
                    <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center mb-3 text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all shadow-card">
                       <UploadCloud size={28} />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-foreground leading-none">{doc.label}</p>
                    <p className="text-[9px] font-medium text-muted-foreground mt-1.5 uppercase tracking-tighter">{doc.sub}</p>
                  </div>
                  <input type="file" className="hidden" />
                </label>
              ))}
            </div>

            <div className="flex gap-4 pt-4 border-t border-border">
              <Button variant="ghost" onClick={handleBack} className="flex-1 h-14 rounded-2xl font-bold uppercase tracking-widest text-xs gap-2 hover:bg-muted transition-colors">
                <ChevronLeft size={18} /> Back
              </Button>
              <Button onClick={handleNext} className="flex-[2] h-14 bg-foreground hover:bg-primary text-background hover:text-primary-foreground rounded-2xl text-xs font-bold uppercase tracking-widest shadow-elevated transition-all gap-3 overflow-hidden">
                Submit for Physician Review <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 'pending' && (
          <div className="text-center space-y-10 animate-in zoom-in-95 duration-700 py-12 relative z-10">
            <div className="w-36 h-36 rounded-[3rem] bg-primary/5 flex items-center justify-center mx-auto relative shadow-elevated border border-primary/10">
              <div className="absolute -inset-4 rounded-[4rem] border-4 border-primary/20 animate-ping opacity-20" />
              <div className="absolute -inset-8 rounded-[5rem] border-2 border-primary/10 animate-pulse opacity-20" />
              <Clock className="text-primary" size={72} />
            </div>
            
            <div className="space-y-5 max-w-sm mx-auto">
              <h2 className="text-4xl font-display font-bold tracking-tight text-foreground uppercase leading-[0.9]">Profile Under Review</h2>
              <p className="text-xs font-bold text-muted-foreground leading-relaxed uppercase tracking-widest">
                Your application has been received by the <span className="text-primary font-bold border-b border-primary/30">Clinical Board</span>. 
              </p>
              <div className="bg-primary/5 p-5 rounded-3xl border border-primary/10 space-y-2 shadow-card">
                 <p className="text-[10px] text-foreground font-bold leading-relaxed uppercase tracking-widest">
                   Strict verification takes <span className="text-primary underline font-bold">24-48 hours</span>. You will receive an notification once access is granted.
                 </p>
              </div>
            </div>

            <div className="pt-4">
               <button 
                onClick={() => setCurrentStep('teleconsultation')} 
                className="group flex flex-col items-center gap-3 mx-auto"
               >
                 <div className="px-8 h-12 rounded-2xl bg-card border border-border text-muted-foreground font-bold uppercase text-[10px] tracking-widest transition-all group-hover:border-primary group-hover:text-primary flex items-center gap-3 shadow-card active:scale-95">
                   Board Approval Simulation <ArrowRight size={14} />
                 </div>
               </button>
            </div>
          </div>
        )}

        {currentStep === 'teleconsultation' && (
          <div className="space-y-8 relative z-10 text-left">
            <div className="space-y-3">
              <h2 className="text-4xl font-display font-bold tracking-tight text-foreground uppercase">Service Config</h2>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest border border-primary/20">Final Section 04/04 • Rates</span>
                <div className="h-px flex-1 bg-border" />
              </div>
            </div>

            <div className="space-y-5">
              {[
                { type: "Video Consultation", icon: Video, color: "bg-success/10 text-success border-success/20", toggle: true },
                { type: "Audio Calls", icon: Mic, color: "bg-primary/10 text-primary border-primary/20", toggle: true },
                { type: "Chat Consultations", icon: MessagesSquare, color: "bg-info/10 text-info border-info/20", toggle: false }
              ].map((item, i) => (
                <div key={i} className="bg-muted/30 border border-border rounded-[2.5rem] p-6 flex items-center justify-between group transition-all shadow-card hover:shadow-elevated active:scale-[0.98]">
                  <div className="flex items-center gap-5">
                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shadow-card border", item.color)}>
                      <item.icon size={28} />
                    </div>
                    <div>
                       <p className="text-sm font-bold text-foreground uppercase tracking-tight">{item.type}</p>
                       <div className="flex items-center gap-3 mt-1.5 p-2 bg-card/60 rounded-xl border border-border shadow-card">
                          <Label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Session Rate</Label>
                          <div className="flex items-center gap-2">
                             <Input className="h-5 w-24 bg-transparent border-0 border-b border-border text-[11px] font-bold p-0 text-primary focus:ring-0 focus:border-primary" placeholder="10,000" />
                             <span className="text-[8px] font-bold text-muted-foreground/40">FCFA</span>
                          </div>
                       </div>
                    </div>
                  </div>
                  <Switch defaultChecked={item.toggle} className="data-[state=checked]:bg-primary h-7 w-12" />
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Button onClick={() => handleNext()} className="w-full h-16 bg-primary hover:bg-primary/90 text-primary-foreground rounded-[2rem] text-sm font-bold uppercase tracking-widest shadow-elevated transition-all gap-4 overflow-hidden">
                Complete Setup & Launch Dashboard <ChevronRight size={20} />
              </Button>
            </div>
          </div>
        )}
      </div>

      <p className="mt-12 text-[10px] font-bold uppercase text-muted-foreground tracking-[0.4em] relative z-10 opacity-60">Professional Physician Onboarding Platform</p>
    </div>
  );
};

export default OnboardingWizard;
