import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import apiFetch from "@/api/apiClient";
import PhoneInput from "react-phone-number-input";
import { isValidPhoneNumber } from "react-phone-number-input";

const ForgotPassword = () => {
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
      const res = await apiFetch("/api/v1/auth/forgot-password/send-otp", {
        method: "POST",
        body: JSON.stringify({ phone: mobileNumber }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.message || "Failed to send OTP. Please try again.");
      }
      navigate("/forgot-password-otp", {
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
        className="w-full flex flex-col min-h-full"
      >
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-3 tracking-tight">Forgot Password?</h1>
          <p className="text-muted-foreground text-[15px] mb-10 max-w-[280px]">
            Enter your registered mobile number to reset your password
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md font-medium">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="mobile" className="font-semibold text-sm">Mobile Number</Label>
              <PhoneInput
                id="mobile"
                international
                defaultCountry="CM"
                placeholder="Enter your mobile number"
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
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send OTP"}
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
