import React from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const RegistrationSuccess = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full flex justify-center"
      >
        <div className="bg-white border border-border/40 rounded-2xl p-10 max-w-sm w-full text-center shadow-sm">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="w-14 h-14 text-primary" strokeWidth={1.5} />
          </div>
          <h2 className="text-xl font-bold text-primary mb-3 leading-snug">
            Account created<br />successfully!
          </h2>
          <p className="text-muted-foreground text-sm mb-8">
            You can now manage all your pharmacies in one place.
          </p>

          <Button
            onClick={() => navigate("/login")}
            className="w-full h-11 text-[15px] font-semibold rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Goto Login
          </Button>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default RegistrationSuccess;
