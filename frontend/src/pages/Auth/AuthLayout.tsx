import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  showBackButton?: boolean;
  onBack?: () => void;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, showBackButton, onBack }) => {
  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col p-8 sm:p-12 md:p-16 lg:p-24 relative z-10">
        {/* Logo */}
        <div className="mb-16 flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">+</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight tracking-tight text-foreground">EDAH-PHARMA</span>
            <span className="text-[0.6rem] text-muted-foreground uppercase tracking-wider font-medium">Votre santé, livrée chez vous</span>
          </div>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex flex-col justify-center max-w-md w-full mx-auto">
          {showBackButton && (
            <button 
              onClick={onBack}
              className="absolute top-8 left-8 sm:top-12 sm:left-12 lg:hidden w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          {children}
        </div>
      </div>

      {/* Right Image Section */}
      <div className="hidden lg:flex w-1/2 relative p-4 pl-0 bg-background">
        <div className="w-full h-full relative overflow-hidden rounded-[2.5rem] shadow-2xl">
          <img 
            src="/auth_secure_access.png" 
            alt="Secure Access Biometric" 
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-16 left-16 right-16 flex justify-between items-end">
            <h2 className="text-white text-4xl font-medium max-w-md leading-tight text-glow">
              Secure access to process sales, payments, and customer transactions.
            </h2>
            
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
