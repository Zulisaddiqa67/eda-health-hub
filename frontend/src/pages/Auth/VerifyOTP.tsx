import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";
import apiFetch from "@/api/apiClient";
import { isValidPhoneNumber } from "react-phone-number-input";

const OTP_EXPIRY_SECONDS = 4 * 60; // 4 minutes, matching backend
const RESEND_COOLDOWN_SECONDS = 30; // Resend allowed after 30 seconds

function maskPhone(phone: string): string {
  if (!phone) return "";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 4) return phone;
  const first2 = digits.slice(0, 2);
  const last4 = digits.slice(-4);
  const stars = "*".repeat(Math.max(0, digits.length - 6));
  return first2 + stars + last4;
}

const VerifyOTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const phone: string = location.state?.phone || "";
  const initialPrefix: string = location.state?.letterPrefix || "GTK";

  // 3 letter boxes (pre-filled, read-only) + 4 digit boxes (user input)
  const [letters] = useState<string[]>(initialPrefix.split("").slice(0, 3));
  const [digits, setDigits] = useState<string[]>(["", "", "", ""]);

  const [expiryLeft, setExpiryLeft] = useState(OTP_EXPIRY_SECONDS);
  const [resendLeft, setResendLeft] = useState(RESEND_COOLDOWN_SECONDS);
  const [expired, setExpired] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");

  const digitRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer
  useEffect(() => {
    const t = setTimeout(() => {
      setExpiryLeft(prev => {
        const next = Math.max(0, prev - 1);
        if (next === 0) {
          setExpired(true);
        }
        return next;
      });

      setResendLeft(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearTimeout(t);
  }, [expiryLeft, resendLeft]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleDigitChange = (index: number, value: string) => {
    // Only allow single digit 0-9
    const cleaned = value.replace(/\D/g, "").slice(-1);
    const updated = [...digits];
    updated[index] = cleaned;
    setDigits(updated);
    setError("");

    if (cleaned && index < 3) {
      digitRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all 4 digits are filled
    if (index === 3 && cleaned) {
      const full = [...updated];
      if (full.every(d => d !== "")) {
        handleVerify(full.join(""));
      }
    }
  };

  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      digitRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (code?: string) => {
    const enteredDigits = code ?? digits.join("");
    if (enteredDigits.length < 4) {
      setError("Please enter all 4 digits.");
      return;
    }
    setVerifying(true);
    setError("");
    try {
      const res = await apiFetch("/api/v1/auth/otp/verify", {
        method: "POST",
        body: JSON.stringify({ phone, digits: enteredDigits }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Invalid OTP.");
      }
      navigate("/setup-password", { state: { phone } });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!isValidPhoneNumber(phone || "")) {
      setError("Invalid phone number. Please go back and re-enter your number.");
      return;
    }
    setResending(true);
    setError("");
    try {
      const res = await apiFetch("/api/v1/auth/otp/send", {
        method: "POST",
        body: JSON.stringify({ phone }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Failed to resend OTP.");
      }
      // Reset timer & digit boxes
      setDigits(["", "", "", ""]);
      setExpiryLeft(OTP_EXPIRY_SECONDS);
      setResendLeft(RESEND_COOLDOWN_SECONDS);
      setExpired(false);
      digitRefs.current[0]?.focus();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout showBackButton onBack={() => navigate(-1)}>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full"
      >
        <h1 className="text-4xl font-bold mb-3 tracking-tight">Verification Code</h1>
        <p className="text-muted-foreground text-[15px] mb-10">
          Please enter the code received on your mobile<br />
          <span className="font-semibold text-foreground">{maskPhone(phone)}</span>
        </p>

        {/* OTP Boxes: 3 letter (pre-filled) + 4 digit (user input) */}
        <div className="flex gap-2 sm:gap-3 mb-8">
          {/* Letter boxes — pre-filled, read-only */}
          {letters.map((letter, i) => (
            <div
              key={`letter-${i}`}
              className="w-12 h-14 sm:w-14 sm:h-16 flex items-center justify-center rounded-xl border border-border bg-muted text-foreground text-xl font-bold select-none"
            >
              {letter}
            </div>
          ))}

          {/* Digit boxes — user types these */}
          {digits.map((digit, i) => (
            <input
              key={`digit-${i}`}
              ref={el => { digitRefs.current[i] = el; }}
              id={`digit-${i}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleDigitChange(i, e.target.value)}
              onKeyDown={e => handleDigitKeyDown(i, e)}
              disabled={expired || verifying}
              className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-xl font-bold rounded-xl border bg-background outline-none transition-all
                ${digit ? "border-primary text-primary ring-2 ring-primary/20" : "border-border text-foreground"}
                focus:border-primary focus:ring-2 focus:ring-primary/20
                disabled:opacity-50 disabled:cursor-not-allowed`}
            />
          ))}
        </div>

        {error && (
          <p className="text-destructive text-sm font-medium mb-4">{error}</p>
        )}

        {/* Timer / Resend */}
        <div className="text-center text-sm text-muted-foreground font-medium mb-8">
          {expired ? (
            <span className="text-destructive font-semibold">Code expired.</span>
          ) : resendLeft > 0 ? (
            <>Time remaining to resend code{" "}
              <span className="text-primary font-semibold">{formatTime(resendLeft)}</span>
            </>
          ) : (
            <span className="text-primary font-semibold">You can resend code now.</span>
          )}
        </div>

        {/* Resend / Back */}
        <div className="flex items-center justify-center gap-6 mt-2">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to log in
          </button>
          <button
            onClick={handleResend}
            disabled={resending || resendLeft > 0}
            className="text-sm font-semibold text-primary hover:underline underline-offset-4 transition-colors disabled:opacity-50 disabled:no-underline"
          >
            {resending ? "Resending…" : "Resend code"}
          </button>

          {expired && (
            <button
              onClick={() => navigate("/register")}
              className="text-sm font-semibold text-destructive hover:underline underline-offset-4 transition-colors"
            >
              Restart signup
            </button>
          )}
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default VerifyOTP;

