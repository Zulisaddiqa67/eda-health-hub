import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import apiFetch from "@/api/apiClient";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || "";
  
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const hasLength = password.length >= 8;
  const hasNumberOrSymbol = /[0-9!@#$%^&*(),.?":{}|<>]/.test(password);
  const noNameOrBirthdate = password.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    setLoading(true);
    setError("");

    try {
      const res = await apiFetch("/api/v1/auth/forgot-password/reset", {
        method: "POST",
        body: JSON.stringify({ phone, newPassword: password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Failed to reset password. Please try again.");
      }
      navigate("/reset-success");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full flex flex-col min-h-full"
      >
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-3 tracking-tight">Setup Password</h1>
          <p className="text-muted-foreground text-[15px] mb-8">
            Please set your password to access your<br/>account
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md font-medium">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="password" className="font-semibold text-sm">Password*</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 bg-background border-border/60 focus:border-primary rounded-xl"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="font-semibold text-sm">Confirm Password*</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-12 bg-background border-border/60 focus:border-primary rounded-xl"
                required
              />
            </div>

            <div className="space-y-2 py-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className={`w-4 h-4 ${password.length > 0 ? "text-primary" : "text-muted-foreground/30"}`} />
                <span className={password.length > 0 ? "text-foreground" : ""}>Password Strength : {hasLength && hasNumberOrSymbol ? 'Strong' : 'Weak'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className={`w-4 h-4 ${noNameOrBirthdate ? "text-primary" : "text-muted-foreground/30"}`} />
                <span className={noNameOrBirthdate ? "text-foreground" : ""}>Cannot contain your name or birthdate</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className={`w-4 h-4 ${hasLength ? "text-primary" : "text-muted-foreground/30"}`} />
                <span className={hasLength ? "text-foreground" : ""}>At least 8 characters</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className={`w-4 h-4 ${hasNumberOrSymbol ? "text-primary" : "text-muted-foreground/30"}`} />
                <span className={hasNumberOrSymbol ? "text-foreground" : ""}>Contains a number or symbol</span>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={loading || !hasLength || !hasNumberOrSymbol}
              className="w-full h-12 text-[15px] font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Reset Password"}
            </Button>
          </form>
        </div>

        <div className="mt-12 text-xs text-muted-foreground/60 font-medium pb-4">
          © Edah-Pharma 2026
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default ResetPassword;
