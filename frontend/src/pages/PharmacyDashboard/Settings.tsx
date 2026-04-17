import { useState } from "react";
import { 
  Building2, 
  Lock, 
  Settings as SettingsIcon, 
  Bell, 
  Globe, 
  ShieldCheck,
  Save,
  Camera,
  ChevronRight,
  Shield,
  Smartphone,
  Languages,
  Clock,
  MapPin,
  Truck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const Settings = () => {
  const [activeTab, setActiveTab] = useState<'business' | 'security' | 'delivery'>('business');

  const tabs = [
    { id: 'business', label: 'Pharmacy Profile', icon: Building2, description: 'Store details and licensing' },
    { id: 'security', label: 'Security & Access', icon: Lock, description: 'Encryption and permissions' },
    { id: 'delivery', label: 'Logistic Config', icon: Truck, description: 'Delivery zones and methods' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Operational Configuration</h2>
          <p className="text-sm text-muted-foreground font-medium">Manage your pharmacy's digital footprint and logistics protocol</p>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground bg-muted/50 px-4 py-2 rounded-xl border border-border/50">
            <Shield size={14} className="text-primary" />
            System Status: Nominal
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="w-full lg:w-80 space-y-2 shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "w-full group flex flex-col p-5 rounded-[24px] transition-all duration-300 border text-left relative overflow-hidden",
                  isActive 
                    ? "bg-primary border-primary shadow-lg shadow-primary/20 text-white" 
                    : "bg-card border-border hover:border-primary/30 text-muted-foreground hover:text-foreground hover:shadow-md"
                )}
              >
                <div className="flex items-center gap-3 mb-1">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-colors", isActive ? "bg-white/20" : "bg-primary/5 group-hover:bg-primary/10")}>
                        <Icon size={20} className={isActive ? "text-white" : "text-primary"} />
                    </div>
                    <span className="text-[15px] font-bold tracking-tight">{tab.label}</span>
                    {isActive && (
                        <motion.div layoutId="setting-active" className="ml-auto">
                            <ChevronRight size={16} />
                        </motion.div>
                    )}
                </div>
                <p className={cn("text-[11px] font-medium ml-13 leading-tight opacity-70", isActive ? "text-white/80" : "text-muted-foreground")}>
                    {tab.description}
                </p>
                {isActive && (
                    <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/5 rounded-full blur-2xl" />
                )}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 w-full bg-card border border-border rounded-[32px] shadow-sm relative overflow-hidden min-h-[600px]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="p-8 lg:p-12">
            <AnimatePresence mode="wait">
              {activeTab === 'business' && (
                <motion.div 
                  key="business"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="flex flex-col md:flex-row items-center gap-10 pb-10 border-b border-border/50">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-[32px] bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary shadow-sm overflow-hidden transition-transform duration-500 hover:scale-105">
                        <Building2 size={48} />
                      </div>
                      <button className="absolute -bottom-2 -right-2 w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl border-4 border-card hover:scale-110 active:scale-95 transition-all">
                        <Camera size={20} />
                      </button>
                    </div>
                    <div className="space-y-3 text-center md:text-left">
                      <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
                        <h3 className="text-3xl font-bold text-foreground tracking-tight">Pharmacie du Plateau</h3>
                        <Badge variant="secondary" className="bg-primary/10 text-primary font-bold px-3 py-1 rounded-lg border-none uppercase tracking-widest text-[10px]">
                            Verified Partner
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                        <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-2">
                            <Shield size={14} className="text-primary" /> License: PH-2024-0012
                        </span>
                        <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-2">
                            <MapPin size={14} /> Abidjan, CI
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Trade Title</Label>
                      <input 
                        defaultValue="Pharmacie du Plateau" 
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Support Endpoint (Email)</Label>
                      <input 
                        defaultValue="contact@plateau-pharma.ci" 
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Operational Zone</Label>
                      <input 
                        defaultValue="Commune du Plateau, Abidjan" 
                        className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1">Business Classification</Label>
                       <Select defaultValue="retail">
                        <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold shadow-none focus:ring-4 focus:ring-primary/5">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="rounded-2xl shadow-elevated border-border p-2">
                          <SelectItem value="retail" className="rounded-xl font-bold py-3">Retail Pharmacy</SelectItem>
                          <SelectItem value="wholesale" className="rounded-xl font-bold py-3">Wholesale Distributor</SelectItem>
                          <SelectItem value="compounding" className="rounded-xl font-bold py-3">Compounding Center</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-border flex justify-end">
                    <Button className="h-14 px-10 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-2xl transition-all gap-3 hover:scale-[1.02] active:scale-95">
                      <Save size={18} /> Sync Business Matrix
                    </Button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'security' && (
                <motion.div 
                  key="security"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="space-y-8">
                    <div className="flex items-start gap-6 p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-[28px] relative overflow-hidden group">
                      <div className="w-14 h-14 rounded-2xl bg-white dark:bg-card flex items-center justify-center text-emerald-500 shadow-sm shrink-0 border border-emerald-500/10">
                        <ShieldCheck size={28} />
                      </div>
                       <div className="space-y-1">
                         <p className="text-lg font-bold text-foreground">Operational Guard Active</p>
                         <p className="text-sm text-muted-foreground font-medium leading-relaxed">Your pharmacy account is monitored for compliance and secure data transmission protocols.</p>
                       </div>
                       <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
                    </div>

                    <div className="space-y-8 pt-4">
                      <div className="flex items-center gap-3">
                           <div className="w-1.5 h-5 bg-primary rounded-full transition-all" />
                           <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Access Credential Rotation</h4>
                      </div>
                      <div className="grid grid-cols-1 gap-8">
                        <div className="space-y-3">
                          <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Master Access Key</Label>
                          <input 
                            type="password" 
                            placeholder="••••••••••••" 
                            className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <div className="space-y-3">
                            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-1">New Rotation Key</Label>
                            <input 
                              type="password" 
                              placeholder="Complexity Level: High" 
                              className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                            />
                          </div>
                          <div className="space-y-3">
                            <Label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Confirm Rotation Key</Label>
                            <input 
                              type="password" 
                              placeholder="Confirm encryption key" 
                              className="h-14 w-full px-5 bg-muted/30 border border-border rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary/40 outline-none transition-all focus:bg-card" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-border flex justify-end">
                    <Button variant="outline" className="h-14 px-10 rounded-2xl font-bold uppercase text-[11px] tracking-widest gap-3 border-border hover:bg-primary hover:text-white transition-all shadow-sm">
                      Initialize Key Rotation
                    </Button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'delivery' && (
                <motion.div 
                  key="delivery"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div className="space-y-10">
                     <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-5 bg-primary rounded-full" />
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Logistic Parameters</h4>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { label: "Express Delivery Path", sub: "Same-day delivery within 5km radius", default: true, icon: Truck },
                            { label: "Inventory Threshold Alerts", sub: "Automated stock-out prevention triggers", default: true, icon: Bell },
                            { label: "Mobile Logistics App", sub: "Courier tracking and fulfillment sync", default: false, icon: Smartphone }
                          ].map((pref, i) => (
                            <div key={i} className="flex items-center justify-between p-6 bg-muted/20 border border-border rounded-[24px] group hover:border-primary/20 transition-all hover:bg-muted/30">
                              <div className="flex items-center gap-5">
                                <div className="w-10 h-10 rounded-xl bg-card border border-border/50 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                                     <pref.icon size={20} />
                                </div>
                                <div className="space-y-0.5">
                                  <p className="text-[15px] font-bold text-foreground">{pref.label}</p>
                                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">{pref.sub}</p>
                                </div>
                              </div>
                              <Switch defaultChecked={pref.default} className="data-[state=checked]:bg-primary" />
                            </div>
                          ))}
                        </div>
                     </div>

                     <div className="space-y-6 pt-10 border-t border-border/50">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-5 bg-primary rounded-full" />
                            <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground leading-none">Operational Localization</h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-3">
                            <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1 flex items-center gap-2">
                                <Languages size={14} className="text-primary" /> System Interface
                            </Label>
                            <Select defaultValue="fr">
                              <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold shadow-none">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-2xl shadow-elevated border-border p-2">
                                <SelectItem value="en" className="rounded-xl font-bold py-3 px-4">English (Standard)</SelectItem>
                                <SelectItem value="fr" className="rounded-xl font-bold py-3 px-4">Français (Régional)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-3">
                            <Label className="text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground ml-1 flex items-center gap-2">
                                <Clock size={14} className="text-primary" /> Temporal Sync
                            </Label>
                            <Select defaultValue="utc0">
                              <SelectTrigger className="h-14 bg-muted/30 border border-border rounded-2xl text-sm font-bold shadow-none">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="rounded-2xl shadow-elevated border-border p-2">
                                <SelectItem value="utc0" className="rounded-xl font-bold py-3 px-4 text-xs">UTC +0 (Greenwich Standard)</SelectItem>
                                <SelectItem value="utc1" className="rounded-xl font-bold py-3 px-4 text-xs">UTC +1 (West Africa Parallel)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                     </div>
                  </div>

                  <div className="pt-8 border-t border-border flex justify-end">
                    <Button className="h-14 px-10 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:shadow-2xl transition-all gap-3 hover:scale-[1.02] active:scale-95">
                      Confirm Operational Changes
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
