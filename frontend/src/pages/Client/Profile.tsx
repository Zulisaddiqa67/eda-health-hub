import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, MapPin, CreditCard, FileText, Bell, Shield, ChevronRight, Pencil, Plus, LogOut, Heart, Clock, Star } from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import BottomNav from "../../components/BottomNav";

const addresses = [
  { label: "Home", address: "Cocody Angré, Star 8, Abidjan", isDefault: true },
  { label: "Office", address: "Plateau, Rue 12, Immeuble Alpha", isDefault: false },
];

const paymentMethods = [
  { type: "Wave", last4: "••• 4521", isDefault: true },
  { type: "Orange Money", last4: "••• 8734", isDefault: false },
  { type: "Cash on Delivery", last4: "", isDefault: false },
];

const recentActivity = [
  { action: "Order delivered", detail: "Pharmacie Centrale • 3 items", time: "2 hours ago", icon: FileText },
  { action: "Consultation completed", detail: "Dr. Aminata Konaté • Video", time: "Yesterday", icon: Heart },
  { action: "Prescription uploaded", detail: "Amoxicilline 1g • Verified", time: "Mar 25", icon: Shield },
];

const menuItems = [
  { icon: Bell, label: "Notifications", desc: "Manage your alerts" },
  { icon: Heart, label: "Saved Branches", desc: "5 branches saved" },
  { icon: FileText, label: "My Prescriptions", desc: "3 active prescriptions" },
  { icon: Shield, label: "Privacy & Security", desc: "Password, 2FA settings" },
  { icon: Star, label: "Rate EDAH-PHARMA", desc: "Help us improve" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.3 } }),
};

const Profile = () => {
  const navigate = useNavigate();
  const [navTab] = useState("profile");

  return (
    <div className="relative flex flex-col bg-white" style={{ height: "844px", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <AppLayout title="Profile" subtitle="Manage your account and preferences">
          <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp} className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-start gap-5">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <User size={32} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-xl font-bold">Amara Koné</h2>
                    <button className="p-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                      <Pencil size={14} className="text-muted-foreground" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">amara.kone@email.com</p>
                  <p className="text-sm text-muted-foreground">+225 07 00 11 22</p>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-[10px] font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">Verified Patient</span>
                    <span className="text-[10px] font-semibold bg-success/10 text-success px-3 py-1 rounded-full">Active since Jan 2024</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Addresses */}
            <motion.div initial="hidden" animate="visible" custom={1} variants={fadeUp} className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base font-semibold flex items-center gap-2">
                  <MapPin size={16} className="text-primary" />
                  Delivery Addresses
                </h3>
                <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors">
                  <Plus size={14} /> Add new
                </button>
              </div>
              <div className="space-y-3">
                {addresses.map((a) => (
                  <div key={a.label} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold">{a.label}</p>
                        {a.isDefault && <span className="text-[9px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">Default</span>}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{a.address}</p>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                      <Pencil size={14} className="text-muted-foreground" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Payment Methods */}
            <motion.div initial="hidden" animate="visible" custom={2} variants={fadeUp} className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base font-semibold flex items-center gap-2">
                  <CreditCard size={16} className="text-primary" />
                  Payment Methods
                </h3>
                <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors">
                  <Plus size={14} /> Add new
                </button>
              </div>
              <div className="space-y-3">
                {paymentMethods.map((pm) => (
                  <div key={pm.type} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <CreditCard size={16} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold">{pm.type}</p>
                        {pm.isDefault && <span className="text-[9px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">Default</span>}
                      </div>
                      {pm.last4 && <p className="text-xs text-muted-foreground mt-0.5">{pm.last4}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="col-span-1 space-y-6">
            {/* Menu */}
            <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp} className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
              {menuItems.map((item, i) => (
                <button key={item.label} className={`w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-muted transition-colors ${i < menuItems.length - 1 ? "border-b border-border" : ""}`}>
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon size={16} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </button>
              ))}
            </motion.div>

            {/* Recent Activity */}
            <motion.div initial="hidden" animate="visible" custom={4} variants={fadeUp} className="bg-card rounded-2xl p-5 shadow-card border border-border">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Clock size={14} className="text-primary" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5">
                      <a.icon size={14} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs font-medium">{a.action}</p>
                      <p className="text-[10px] text-muted-foreground">{a.detail}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Logout */}
            <motion.div initial="hidden" animate="visible" custom={5} variants={fadeUp}>
              <button className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-destructive bg-destructive/10 py-3 rounded-2xl hover:bg-destructive/20 transition-colors">
                <LogOut size={16} />
                Sign Out
              </button>
            </motion.div>
          </div>
        </div>
      </div>
        </AppLayout>
      </div>

      <BottomNav 
        activeTab={navTab} 
        onChange={(t) => {
          if (t === "home") return navigate("/");
          if (t === "health") return navigate("/health");
          if (t === "cart") return navigate("/cart");
          if (t === "orders") return navigate("/orders");
          if (t === "profile") return navigate("/profile");
        }}
        bgColor="white"
        fixed={false}
      />
    </div>
  );
};

export default Profile;
