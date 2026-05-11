import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "./Auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import apiFetch from "@/api/apiClient";
import { Loader2 } from "lucide-react";
import PhoneInput from "react-phone-number-input";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await apiFetch("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({ phone: mobileNumber, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid phone number or password.");
      }

      const data = await response.json();
      login(data.token, data.user, rememberMe);
      
      // Route based on role
      if (data.user?.role === "DOCTOR") {
        navigate("/doctor/dashboard");
      } else if (data.user?.role?.includes("BRANCH") || data.user?.role === "CHAIN_ADMIN") {
        navigate("/branch-dashboard");
      } else {
        navigate("/");
      }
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
        <h1 className="text-4xl font-bold mb-3 tracking-tight">Login</h1>
        <p className="text-muted-foreground text-[15px] mb-10">
          Welcome back! Please enter your details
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

          <div className="space-y-2">
            <Label htmlFor="password" className="font-semibold text-sm">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 bg-background border-border/60 focus:border-primary rounded-xl text-base tracking-widest"
              required
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Checkbox
                id="rememberMe"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked === true)}
              />
              <Label htmlFor="rememberMe" className="text-sm font-normal cursor-pointer select-none">
                Remember for 30 days
              </Label>
            </div>
            <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">
              Forgot password
            </Link>
          </div>

          <Button 
            type="submit" 
            disabled={loading}
            className="w-full h-12 text-[15px] font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign in"}
          </Button>
        </form>

        <div className="mt-8 text-center text-[15px] text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-primary hover:underline underline-offset-4">
            Sign up
          </Link>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default Login;
