import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [mobileNumber, setMobileNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call to send OTP
    setTimeout(() => {
      navigate("/forgot-password-otp", { state: { phone: mobileNumber } });
    }, 500);
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full flex flex-col min-h-full"
      >
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-3 tracking-tight">Forgot Password?</h1>
          <p className="text-muted-foreground text-[15px] mb-10 max-w-[280px]">
            Enter your registered mobile number to reset your password
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="mobile" className="font-semibold text-sm">Mobile Number</Label>
              <Input
                id="mobile"
                type="tel"
                placeholder="Enter your mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="h-12 bg-background border-border/60 focus:border-primary rounded-xl text-base"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-[15px] font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
            >
              Send OTP
            </Button>
          </form>

          <div className="mt-8 text-center text-[15px] text-muted-foreground">
            Remember your password?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline underline-offset-4">
              Sign in
            </Link>
          </div>
        </div>

        <div className="mt-12 text-xs text-muted-foreground/60 font-medium pb-4">
          © Edah-Pharma 2026
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default ForgotPassword;
