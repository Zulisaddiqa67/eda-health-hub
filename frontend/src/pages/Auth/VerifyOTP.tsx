import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

const VerifyOTP = () => {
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

    // Auto focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    // If fully filled, auto navigate to setup password
    if (index === 5 && value && newCode.every(c => c !== "")) {
      setTimeout(() => navigate("/setup-password", { state: { phone } }), 500);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <AuthLayout showBackButton onBack={() => navigate(-1)}>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-muted/30 rounded-3xl p-8 sm:p-10 border border-border shadow-sm"
      >
        <h1 className="text-3xl font-bold mb-3">Verification Code</h1>
        <p className="text-muted-foreground text-sm mb-8">
          Please enter the code received on your mobile<br/>
          <span className="font-medium text-foreground">05xxxxxx6631</span>
        </p>

        <div className="flex gap-2 sm:gap-3 mb-8 justify-center">
          {code.map((digit, index) => (
            <Input
              key={index}
              id={`otp-${index}`}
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

        <div className="text-center text-sm text-muted-foreground font-medium">
          Time remaining to resend code <span className="text-primary">{formatTime(timeLeft)}</span>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default VerifyOTP;
