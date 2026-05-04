import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./Auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [mobileNumber, setMobileNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending OTP, then navigate to OTP screen
    setTimeout(() => {
      navigate("/verify-otp", { state: { phone: mobileNumber } });
    }, 500);
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full"
      >
        <h1 className="text-4xl font-bold mb-10 tracking-tight">Sign up</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="mobile" className="font-semibold text-sm">Mobile Number*</Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="Enter mobile number"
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
            Continue
          </Button>
        </form>

        <div className="mt-8 text-center text-[15px] text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline underline-offset-4">
            Log in
          </Link>
        </div>

        <div className="mt-12">
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex gap-3 items-start">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-primary/80 font-medium leading-relaxed">
              Your data is encrypted and protected with enterprise-grade security standards
            </p>
          </div>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default Register;
