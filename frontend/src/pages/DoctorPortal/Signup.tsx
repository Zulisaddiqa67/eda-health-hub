import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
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
  const { isAuthenticated, user } = useAuth();
  const [step, setStep] = useState<'form' | 'otp'>('form');

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === "DOCTOR") {
        navigate("/doctor/dashboard");
      } else if (user?.role?.includes("PHARMACY")) {
        navigate("/pharmacy-dashboard");
      } else {
        navigate("/");
      }
    }
  }, [isAuthenticated, user, navigate]);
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
    <div className="min-h-screen bg-background flex font-body relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      {/* Left Side: Creative Panel */}
      <div className="hidden lg:flex w-5/12 bg-primary p-16 flex-col justify-between relative overflow-hidden z-10 shadow-elevated">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-emerald-700 pointer-events-none" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/4 translate-x-1/4 blur-3xl animate-pulse" />
        
        <div className="relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 shadow-elevated mb-12">
            <Stethoscope size={32} />
          </div>
          <h1 className="text-5xl font-display font-bold text-white leading-[1.1] tracking-tighter max-w-md">
            Empower Your <br />
            Medical Practice <br />
            with <span className="text-emerald-200">EDAH</span>
          </h1>
          <p className="text-emerald-50/80 mt-8 text-lg font-medium max-w-sm leading-relaxed">
            Join the region's fastest growing clinical network and reach patients everywhere.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
           <div className="flex items-center gap-4 bg-white/5 p-6 rounded-[2rem] border border-white/10 backdrop-blur-xl shadow-card group hover:bg-white/10 transition-all cursor-default">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white uppercase tracking-widest leading-none">Practice Security</p>
                <p className="text-xs text-emerald-50/60 font-medium mt-1.5">HIPAA compliant data encryption for all medical records.</p>
              </div>
           </div>
           <p className="text-[10px] text-emerald-100/30 font-bold uppercase tracking-[0.3em] ml-2">© 2024 EDAH-HEALTH HUB • PROFESSIONAL REGISTRY</p>
        </div>
      </div>

      {/* Right Side: Signup Flow */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-8 lg:p-16 relative z-10">
        <Link 
          to="/" 
          className="absolute top-8 left-8 lg:left-16 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronLeft size={16} /> Back to Portal
        </Link>

        <div className="max-w-[460px] w-full animate-in fade-in slide-in-from-right-4 duration-500">
          {step === 'form' ? (
            <div className="space-y-8">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-lg text-[10px] font-bold uppercase tracking-widest border border-primary/20 mb-2">
                  <UserPlus size={12} /> Physician Enrollment
                </div>
                <h2 className="text-4xl font-display font-bold tracking-tight text-foreground">Doctor Application</h2>
                <p className="text-sm text-muted-foreground font-medium">Start your journey as an EDAH certified consultant.</p>
              </div>

              <div className="bg-card rounded-[2.5rem] p-8 lg:p-10 shadow-elevated border border-border">
                <form onSubmit={handleSignup} className="space-y-6">
                  <div className="space-y-2 group">
                    <Label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-muted-foreground group-focus-within:text-primary transition-colors">Full Name</Label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-primary h-full flex items-center pr-3 border-r border-border mt-[1px]">Dr.</div>
                      <Input 
                        required
                        className="h-14 bg-muted/30 border-border rounded-2xl pl-14 font-semibold text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/30"
                        placeholder="Jean-Paul Bakayoko"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 group">
                      <Label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-muted-foreground group-focus-within:text-primary transition-colors">Phone Number</Label>
                      <Input 
                        type="tel"
                        required
                        placeholder="+225 00 00 00 00"
                        className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div className="space-y-2 group">
                      <Label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-muted-foreground group-focus-within:text-primary transition-colors">Email Address</Label>
                      <Input 
                        type="email"
                        required
                        placeholder="email@doctor.ci"
                        className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <Label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-muted-foreground group-focus-within:text-primary transition-colors">Secure Password</Label>
                    <Input 
                      type="password"
                      required
                      placeholder="••••••••"
                      className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl text-xs font-bold uppercase tracking-widest shadow-card transition-all gap-3 overflow-hidden"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    ) : (
                      <>
                        Submit Application
                        <ArrowRight size={18} />
                      </>
                    )}
                  </Button>
                </form>
              </div>

              <p className="text-center text-xs font-bold text-muted-foreground">
                Already registered? <Link to="/doctor/login" className="text-primary hover:underline transition-colors">Sign in to Practice</Link>
              </p>
            </div>
          ) : (
            <div className="space-y-8 animate-in slide-in-from-right-8 duration-500">
              <div className="space-y-3 text-center lg:text-left">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm mb-4 mx-auto lg:mx-0 border border-primary/20">
                  <Smartphone size={24} />
                </div>
                <h2 className="text-4xl font-display font-bold tracking-tight text-foreground">Verify It's You</h2>
                <p className="text-sm text-muted-foreground font-medium">We've sent a code to your phone for verification.</p>
              </div>

              <div className="bg-card rounded-[2.5rem] p-10 shadow-elevated border border-border">
                <div className="space-y-10 text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start">
                    <InputOTP maxLength={4} onComplete={handleVerify}>
                      <InputOTPGroup className="gap-4">
                        <InputOTPSlot index={0} className="w-16 h-16 rounded-2xl bg-muted/30 border border-border text-2xl font-bold text-primary focus:bg-card focus:border-primary transition-all text-foreground" />
                        <InputOTPSlot index={1} className="w-16 h-16 rounded-2xl bg-muted/30 border border-border text-2xl font-bold text-primary focus:bg-card focus:border-primary transition-all text-foreground" />
                        <InputOTPSlot index={2} className="w-16 h-16 rounded-2xl bg-muted/30 border border-border text-2xl font-bold text-primary focus:bg-card focus:border-primary transition-all text-foreground" />
                        <InputOTPSlot index={3} className="w-16 h-16 rounded-2xl bg-muted/30 border border-border text-2xl font-bold text-primary focus:bg-card focus:border-primary transition-all text-foreground" />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between px-2 text-muted-foreground">
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                        <Clock size={14} className="text-primary" />
                        00:{timer < 10 ? `0${timer}` : timer}
                      </div>
                      <button 
                        disabled={timer > 0}
                        className={cn(
                          "text-[10px] font-bold uppercase tracking-widest transition-colors",
                          timer > 0 ? "text-muted-foreground/40" : "text-primary hover:underline"
                        )}
                      >
                        Resend OTP
                      </button>
                    </div>

                    <Button 
                      onClick={handleVerify}
                      disabled={isLoading}
                      className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl text-xs font-bold uppercase tracking-widest shadow-card transition-all gap-3"
                    >
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      ) : (
                        <>
                          Verify & Continue
                          <ArrowRight size={18} />
                        </>
                      )}
                    </Button>
                    
                    <button 
                      onClick={() => setStep('form')}
                      className="w-full text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 hover:text-primary transition-colors"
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
