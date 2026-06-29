import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const Unauthorized = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleReturnHome = () => {
    if (user?.role?.includes("BRANCH") || user?.role === "CHAIN_ADMIN") {
      navigate("/branch-dashboard", { replace: true });
    } else if (user?.role === "DOCTOR") {
      navigate("/doctor/dashboard", { replace: true });
    } else if (user?.role?.includes("RIDER") || user?.role?.includes("DRIVER")) {
      navigate("/rider", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c14] flex items-center justify-center p-8 font-body">
      <div className="max-w-md w-full glass-dark rounded-[2.5rem] p-10 text-center border-white/5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50" />
        
        <div className="w-20 h-20 rounded-[2rem] bg-red-500/10 flex items-center justify-center text-red-500 mx-auto mb-8 animate-pulse">
          <ShieldAlert size={48} />
        </div>

        <h1 className="text-3xl font-black text-white italic uppercase tracking-tight mb-4 text-glow">
          Access Denied
        </h1>
        
        <p className="text-slate-400 font-bold mb-8 italic">
          You don't have the required permissions to access this portal. Please contact your administrator if you believe this is an error.
        </p>

        <div className="space-y-4">
          <Button 
            onClick={handleReturnHome}
            className="w-full h-14 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-xs font-black uppercase tracking-widest border border-white/10 transition-all gap-3"
          >
            <ArrowLeft size={18} />
            Return Home
          </Button>

          <Link 
            to="/login" 
            className="block text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:underline italic"
          >
            Switch Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
