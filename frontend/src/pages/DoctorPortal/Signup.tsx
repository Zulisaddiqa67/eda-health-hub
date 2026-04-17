import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Stethoscope, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  UserPlus, 
  ChevronLeft,
  Smartphone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { cn } from "@/lib/utils";

const DoctorSignup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(59);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1500);
  };

  const handleVerify = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate("/doctor/onboarding");
    }, 1500);
  };

  return (
    <div className="doctor-portal min-h-screen bg-[#0a0c14] flex font-body relative overflow-hidden">
      {/* Immersive Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Left Side: Illustration & Branding */}
      <div className="hidden lg:flex w-5/12 bg-indigo-600 p-16 flex-col justify-between relative overflow-hidden z-10 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-indigo-900 pointer-events-none" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/4 translate-x-1/4 blur-3xl" />
        
        <div className="relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 shadow-2xl mb-12 glow-primary">
            <Stethoscope size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-5xl font-black text-white leading-[1.1] tracking-tighter max-w-md uppercase italic text-glow">
            Empower Your <br />
            Medical Practice <br />
            with <span className="text-indigo-200">EDAH-PHARMA</span>
          </h1>
          <p className="text-indigo-100/70 mt-8 text-lg font-bold max-w-sm leading-relaxed italic">
            Join thousands of health professionals providing high-quality teleconsultations across the region.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
           <div className="flex items-center gap-4 bg-white/5 p-6 rounded-[2rem] border border-white/10 backdrop-blur-xl shadow-2xl group hover:bg-white/10 transition-all cursor-default">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-white shrink-0">
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="text-[10px] font-black text-white uppercase tracking-widest leading-none">Board Certified Security</p>
                <p className="text-xs text-white/50 font-bold mt-1.5 italic">HIPAA compliant data encryption for all consultations.</p>
              </div>
           </div>
           <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.3em] ml-2 italic">© 2024 EDAH-HEALTH HUB • PROFESSIONAL REGISTRY</p>
        </div>
      </div>

      {/* Right Side: Onboarding Wizard */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-8 lg:p-16 relative z-10">
        <Link 
          to="/" 
          className="absolute top-8 left-8 lg:left-16 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={16} strokeWidth={3} /> Back to Portal
        </Link>

        <div className="max-w-[460px] w-full animate-in fade-in slide-in-from-right-4 duration-500">
          {step === 'form' ? (
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20 mb-2 glow-primary">
                  <UserPlus size={12} strokeWidth={3} /> Physician Enrollment
                </div>
                <h2 className="text-4xl font-black italic tracking-tight text-white uppercase text-glow">Doctor Application</h2>
                <p className="text-sm text-slate-400 font-bold italic">Start your journey as an EDAH certified consultant.</p>
              </div>

              <div className="glass-dark rounded-[2.5rem] p-8 lg:p-10 depth-3 relative border-white/5">
                <form onSubmit={handleSignup} className="space-y-6">
                  <div className="space-y-2 group">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-500 group-focus-within:text-primary transition-colors italic">Full Name (Prefix Fixed)</Label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-black italic text-primary h-full flex items-center pr-3 border-r border-white/10 mt-[1px]">Dr.</div>
                      <Input 
                        required
                        className="h-14 bg-white/5 border border-white/10 rounded-2xl pl-14 font-bold text-sm text-white focus:bg-white/10 focus:border-primary/50 outline-none transition-all placeholder:italic placeholder:text-slate-600"
                        placeholder="e.g. Jean-Paul Bakayoko"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 group">
                      <Label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-500 group-focus-within:text-primary transition-colors italic">Phone Number</Label>
                      <Input 
                        type="tel"
                        required
                        placeholder="+225 00 00 00 00"
                        className="h-14 bg-white/5 border border-white/10 rounded-2xl px-5 font-bold text-sm text-white focus:bg-white/10 focus:border-primary/50 outline-none placeholder:text-slate-600"
                      />
                    </div>
                    <div className="space-y-2 group">
                      <Label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-500 group-focus-within:text-primary transition-colors italic">Email Address</Label>
                      <Input 
                        type="email"
                        required
                        placeholder="email@doctor.ci"
                        className="h-14 bg-white/5 border border-white/10 rounded-2xl px-5 font-bold text-sm text-white focus:bg-white/10 focus:border-primary/50 outline-none placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <Label className="text-[10px] font-black uppercase tracking-widest ml-1 text-slate-500 group-focus-within:text-primary transition-colors italic">Secure Password</Label>
                    <Input 
                      type="password"
                      required
                      placeholder="••••••••"
                      className="h-14 bg-white/5 border border-white/10 rounded-2xl px-5 font-bold text-sm text-white focus:bg-white/10 focus:border-primary/50 outline-none placeholder:text-slate-600"
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-14 bg-primary hover:bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest glow-primary transition-all gap-3 hov-scale"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Submit Application
                        <ArrowRight size={18} strokeWidth={3} />
                      </>
                    )}
                  </Button>
                </form>
              </div>

              <p className="text-center text-xs font-bold text-slate-500">
                Already registered? <Link to="/doctor/login" className="text-primary hover:underline transition-colors">Sign in to Practice</Link>
              </p>
            </div>
          ) : (
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
              <div className="space-y-3 text-center lg:text-left">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-primary shadow-sm mb-4 mx-auto lg:mx-0 border border-primary/20 glow-primary">
                  <Smartphone size={24} />
                </div>
                <h2 className="text-4xl font-black italic tracking-tight text-white uppercase text-glow">Verify It's You</h2>
                <p className="text-sm text-slate-400 font-bold italic">We've sent a 4-digit verification code to your phone number.</p>
              </div>

              <div className="glass-dark rounded-[2.5rem] p-10 depth-3 border-white/5 relative overflow-hidden">
                <div className="space-y-10 relative z-10 text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start">
                    <InputOTP maxLength={4} onComplete={handleVerify}>
                      <InputOTPGroup className="gap-4">
                        <InputOTPSlot index={0} className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-2xl font-black text-primary focus:bg-white/10 focus:border-primary/50 text-white" />
                        <InputOTPSlot index={1} className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-2xl font-black text-primary focus:bg-white/10 focus:border-primary/50 text-white" />
                        <InputOTPSlot index={2} className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-2xl font-black text-primary focus:bg-white/10 focus:border-primary/50 text-white" />
                        <InputOTPSlot index={3} className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 text-2xl font-black text-primary focus:bg-white/10 focus:border-primary/50 text-white" />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-2 text-slate-400">
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                        <Clock size={14} className="text-primary" />
                        00:{timer < 10 ? `0${timer}` : timer}
                      </div>
                      <button 
                        disabled={timer > 0}
                        className={cn(
                          "text-[10px] font-black uppercase tracking-widest transition-colors",
                          timer > 0 ? "text-slate-600" : "text-primary hover:underline"
                        )}
                      >
                        Resend OTP
                      </button>
                    </div>

                    <Button 
                      onClick={handleVerify}
                      disabled={isLoading}
                      className="w-full h-14 bg-primary hover:bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest glow-primary transition-all gap-3 hov-scale"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          Verify & Continue
                          <ArrowRight size={18} strokeWidth={3} />
                        </>
                      )}
                    </Button>
                    
                    <button 
                      onClick={() => setStep('form')}
                      className="w-full text-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors italic"
                    >
                      Change Phone Number
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorSignup;
