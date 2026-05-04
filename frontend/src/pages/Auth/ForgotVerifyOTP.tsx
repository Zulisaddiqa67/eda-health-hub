import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

const ForgotVerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || "";
  
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(90);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      const nextInput = document.getElementById(`forgot-otp-${index + 1}`);
      nextInput?.focus();
    }

    if (index === 5 && value && newCode.every(c => c !== "")) {
      setTimeout(() => navigate("/reset-password", { state: { phone } }), 500);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = document.getElementById(`forgot-otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full flex flex-col min-h-full"
      >
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-muted/30 rounded-3xl p-8 sm:p-10 border border-border shadow-sm">
            <h1 className="text-3xl font-bold mb-3">Verification Code</h1>
            <p className="text-muted-foreground text-sm mb-8">
              Please enter the code received on your mobile<br/>
              <span className="font-medium text-foreground">05xxxxxx6631</span>
            </p>

            <div className="flex gap-2 sm:gap-3 mb-8 justify-center">
              {code.map((digit, index) => (
                <Input
                  key={index}
                  id={`forgot-otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-10 h-12 sm:w-14 sm:h-14 text-center text-xl font-medium bg-background border-border/60 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl"
                  maxLength={1}
                />
              ))}
            </div>

            <div className="text-center text-sm text-muted-foreground font-medium mb-6">
              Time remaining to resend code <span className="text-primary">{formatTime(timeLeft)}</span>
            </div>

            <div className="flex justify-center">
              <button 
                onClick={() => navigate(-1)} 
                className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-xs text-muted-foreground/60 font-medium pb-4">
          © Edah-Pharma 2026
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default ForgotVerifyOTP;
