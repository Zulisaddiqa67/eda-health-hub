
import { useState, useEffect } from "react";
import { Store, Lock, Mail, ChevronRight, HelpCircle, ShieldCheck, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const PharmacyLogin = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid email or password");
      }

      const data = await response.json();
      login(data.token, data.user);
      navigate("/pharmacy-dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-6 font-body">
      <div className="max-w-[1000px] w-full grid grid-cols-1 lg:grid-cols-2 bg-card rounded-[40px] shadow-elevated overflow-hidden border border-border">
        
        {/* Left Side: Illustration & Branding */}
        <div className="bg-primary p-12 hidden lg:flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/3 blur-2xl" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-lg mb-8">
              <Store size={28} strokeWidth={2.5} />
            </div>
            <h1 className="text-4xl font-black italic text-white leading-tight tracking-tighter">
              EDAH PHARMA <br /> 
              <span className="opacity-70">PARTNER PORTAL</span>
            </h1>
            <p className="text-white/80 mt-6 font-medium max-w-sm leading-relaxed">
              Empowering Ivorian pharmacies with high-density inventory management and rapid delivery logistics.
            </p>
          </div>

          <div className="relative z-10 space-y-4">
             <div className="flex items-center gap-3 bg-white/10 p-4 rounded-3xl border border-white/20 backdrop-blur-sm">
                <ShieldCheck className="text-white" size={24} />
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-widest">Secure Access</p>
                  <p className="text-[10px] text-white/70 font-bold">End-to-end encrypted medical data</p>
                </div>
             </div>
             <p className="text-[10px] text-white/50 font-bold uppercase tracking-[0.2em] ml-2">© 2024 EDAH-HEALTH HUB • IVORY COAST</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-2xl font-black italic tracking-tight text-foreground">Welcome Back</h2>
            <p className="text-sm text-muted-foreground mt-2 font-medium">Log in to your pharmacy dashboard to manage orders.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Pharmacy Code or Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-14 bg-muted border-0 rounded-2xl pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="pharmacy@edah.ci"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between px-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Password</label>
                <button type="button" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">Forgot?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-14 bg-muted border-0 rounded-2xl pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-primary text-primary-foreground rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:grayscale disabled:scale-100"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Login to Dashboard
                  <ChevronRight size={18} strokeWidth={3} />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
              <HelpCircle size={14} /> Support Center
            </button>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold text-muted-foreground/40 italic">Partner of EDAH-PHARMA</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PharmacyLogin;
