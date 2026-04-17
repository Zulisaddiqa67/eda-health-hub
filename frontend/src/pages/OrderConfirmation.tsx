import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { Check, Package, MapPin, CreditCard, Clock, ArrowRight, Home } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  // Use data from navigation state or fallback to defaults
  const orderDetails = location.state || {
    orderNumber: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
    paymentMethod: "Cash on Delivery",
    address: "Cocody Angré, Abidjan",
    eta: "45-60 minutes"
  };

  return (
    <AppLayout title="Order Confirmed" subtitle="Fulfillment processing initiated">
      <div className="max-w-2xl mx-auto py-8">
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              delay: 0.2 
            }}
            className="w-24 h-24 bg-success flex items-center justify-center rounded-full mx-auto mb-6 shadow-lg shadow-success/20"
          >
            <motion.div
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Check size={48} className="text-white" strokeWidth={3} />
            </motion.div>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-display font-bold text-foreground mb-2"
          >
            Order Successfully Placed!
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground font-medium"
          >
            We've notified the pharmacies and a delivery agent is being assigned.
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-3xl border border-border shadow-soft overflow-hidden mb-8"
        >
          <div className="p-6 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-muted-foreground uppercase tracking-widest">Order Receipt</span>
              <span className="text-sm font-bold text-primary">#{orderDetails.orderNumber}</span>
            </div>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <CreditCard size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider mb-0.5">Payment Method</p>
                <p className="text-sm font-bold">{orderDetails.paymentMethod}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider mb-0.5">Delivery Address</p>
                <p className="text-sm font-bold">{orderDetails.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider mb-0.5">Estimated Arrival</p>
                <p className="text-sm font-bold">{orderDetails.eta}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button 
            onClick={() => navigate("/orders")}
            variant="default" 
            size="lg" 
            className="flex-1 h-14 rounded-2xl font-bold gap-2 shadow-lg shadow-primary/20"
          >
            <Package size={20} />
            Track My Order
          </Button>
          <Button 
            onClick={() => navigate("/")}
            variant="outline" 
            size="lg" 
            className="flex-1 h-14 rounded-2xl font-bold gap-2"
          >
            <Home size={20} />
            Back to Home
          </Button>
        </motion.div>
        
        <p className="text-center text-[11px] text-muted-foreground mt-8">
          A copy of your receipt has been sent to your registered email.
        </p>
      </div>
    </AppLayout>
  );
};

export default OrderConfirmation;
