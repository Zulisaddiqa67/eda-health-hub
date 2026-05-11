import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./Auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Loader2 } from "lucide-react";
import apiFetch from "@/api/apiClient";
import PhoneInput from "react-phone-number-input";
import { isValidPhoneNumber } from "react-phone-number-input";

const Register = () => {
  const navigate = useNavigate();
  const [mobileNumber, setMobileNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidPhoneNumber(mobileNumber || "")) {
      setError("Please enter a valid phone number.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      // Register with phone → stores OTP in user_otp, returns letter prefix.
      // No user record is created yet.
      const response = await apiFetch("/api/v1/auth/register/phone", {
        method: "POST",
        body: JSON.stringify({ phone: mobileNumber }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.message || "Registration failed. Please try again.");
      }

      const data = await response.json();

      navigate("/verify-otp", {
        state: { phone: mobileNumber, letterPrefix: data.letterPrefix },
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
        <p className="text-muted-foreground text-[15px] mb-10">
          Create your account by entering your details below.
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md font-medium">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="mobile" className="font-semibold text-sm">Mobile Number*</Label>
            <PhoneInput
              id="mobile"
              international
              defaultCountry="CM"
              placeholder="Enter mobile number"
              value={mobileNumber || undefined}
              onChange={(value) => setMobileNumber(value || "")}
              required
            />
          </div>

          <Button 
            type="submit"
            disabled={loading || !isValidPhoneNumber(mobileNumber || "")}
            className="w-full h-12 text-[15px] font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Continue"}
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
