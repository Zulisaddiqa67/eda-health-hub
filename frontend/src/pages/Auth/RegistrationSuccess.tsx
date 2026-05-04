import React from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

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
        <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8 sm:p-12 max-w-md w-full text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4 leading-tight">
            Account created<br/>successfully!
          </h2>
          <p className="text-muted-foreground text-[15px] mb-8">
            You can now manage all your pharmacies in one place.
          </p>
          
          <Button 
            onClick={() => navigate("/login")}
            className="w-full h-12 text-[15px] font-semibold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
          >
            Go to Login
          </Button>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default RegistrationSuccess;
