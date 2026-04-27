import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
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
  const { isAuthenticated, user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate("/doctor/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 lg:p-12 font-body relative overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]" />
      </div>

      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors z-10"
      >
        <ChevronLeft size={16} /> Back to Portal
      </Link>

      <div className="w-full max-w-[420px] space-y-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center text-primary-foreground shadow-card mx-auto mb-6">
            <Stethoscope size={36} />
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-foreground">Physician Login</h1>
          <p className="text-sm text-muted-foreground font-medium">Access your practice & patient consultations.</p>
        </div>

        <div className="bg-card rounded-[2rem] p-8 lg:p-10 shadow-elevated border border-border relative overflow-hidden">
          <form onSubmit={handleLogin} className="space-y-6 relative z-10">
            <div className="space-y-2 group text-left">
              <Label className="text-[10px] font-bold uppercase tracking-widest ml-1 text-muted-foreground group-focus-within:text-primary transition-colors">Phone Number / Email</Label>
              <Input 
                required
                className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
                placeholder="doctor@edahpharma.ci"
              />
            </div>

            <div className="space-y-2 group text-left">
              <div className="flex items-center justify-between ml-1">
                 <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-focus-within:text-primary transition-colors">Practice Password</Label>
                 <button type="button" className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline">Forgot?</button>
              </div>
              <div className="relative">
                <Input 
                  type="password"
                  required
                  className="h-14 bg-muted/30 border-border rounded-2xl px-5 font-semibold text-sm focus:bg-card focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
                  placeholder="••••••••"
                />
                <Lock className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground/60" size={18} />
              </div>
            </div>

            <Button 
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl text-xs font-bold uppercase tracking-widest transition-all gap-3 shadow-card"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                <>
                  Connect to Dashboard
                  <ArrowRight size={18} />
                </>
              )}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs font-bold text-muted-foreground">
          Not registered? <Link to="/doctor/signup" className="text-primary hover:underline transition-colors">Apply as a Doctor</Link>
        </p>

        <div className="pt-8 flex items-center justify-center gap-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Authorized Medical Professionals Only</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;
