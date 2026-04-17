import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Stethoscope, 
  ArrowRight, 
  Lock,
  ChevronLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DoctorLogin = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate("/doctor/dashboard");
    }, 1500);
  };

  return (
    <div className="doctor-portal min-h-screen bg-[#0a0c14] flex items-center justify-center p-6 lg:p-12 font-body relative overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors z-10"
      >
        <ChevronLeft size={16} strokeWidth={3} /> Back to Portal
      </Link>

      <div className="w-full max-w-[420px] space-y-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center text-white glow-primary mx-auto mb-6 transform -rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
            <Stethoscope size={36} strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-black italic tracking-tight text-white uppercase text-glow">Physician Login</h1>
          <p className="text-sm font-bold text-slate-400">Access your practice & patient consultations.</p>
        </div>

        <div className="glass-dark rounded-[2.5rem] p-10 depth-3 relative border-white/5 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none" />
          <form onSubmit={handleLogin} className="space-y-6 relative z-10">
            <div className="space-y-2 group text-left">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] ml-1 text-slate-500 group-focus-within:text-primary transition-colors italic">Phone Number / Email</Label>
              <Input 
                required
                className="h-14 bg-white/5 border border-white/10 rounded-2xl px-5 font-bold text-sm text-white focus:bg-white/10 focus:border-primary/50 outline-none transition-all placeholder:text-slate-600"
                placeholder="doctor@edahpharma.ci"
              />
            </div>

            <div className="space-y-2 group text-left">
              <div className="flex items-center justify-between ml-1">
                 <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 group-focus-within:text-primary transition-colors italic">Practice Password</Label>
                 <button type="button" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">Forgot?</button>
              </div>
              <div className="relative">
                <Input 
                  type="password"
                  required
                  className="h-14 bg-white/5 border border-white/10 rounded-2xl px-5 font-bold text-sm text-white focus:bg-white/10 focus:border-primary/50 outline-none transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                />
                <Lock className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              </div>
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
                  Connect to Dashboard
                  <ArrowRight size={18} strokeWidth={3} />
                </>
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs font-bold text-slate-500">
          Not registered? <Link to="/doctor/signup" className="text-primary hover:underline transition-colors">Apply as a Doctor</Link>
        </p>

        <div className="pt-8 flex items-center justify-center gap-6 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           <p className="text-[10px] font-black uppercase tracking-[0.3em] italic text-slate-400">Authorized Medical Professionals Only</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;
