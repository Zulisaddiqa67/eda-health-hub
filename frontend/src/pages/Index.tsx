import { MapPin, Building2, Pill, Stethoscope, Clock, Star, AlertTriangle, Shield, ArrowRight, TrendingUp, Package, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";

interface Pharmacy {
  id: number;
  email: string;
  name?: string;
  address?: string;
  distance?: string;
  rating?: number;
  isOpen?: boolean;
  hours?: string;
}

const actionCards = [
  { icon: Building2, title: "Find Pharmacy", subtitle: "Locate nearby pharmacies", color: "bg-primary text-primary-foreground", path: "/pharmacies" },
  { icon: Pill, title: "Order Medicine", subtitle: "Get delivered in 30 min", color: "bg-accent text-accent-foreground", path: "/pharmacies" },
  { icon: Stethoscope, title: "Talk to Doctor", subtitle: "Verified professionals", color: "bg-secondary text-secondary-foreground", path: "/consult" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.35, ease: "easeOut" } }),
};

const Index = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const { data: pharmacies = [], isLoading: isLoadingPharmacies } = useQuery<Pharmacy[]>({
    queryKey: ["pharmacies-preview"],
    queryFn: async () => {
      const res = await fetch("/api/v1/users/pharmacies", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch pharmacies");
      const data = await res.json();
      return data.slice(0, 4).map((p: any) => ({
        ...p,
        name: p.email.split("@")[0].charAt(0).toUpperCase() + p.email.split("@")[0].slice(1),
        address: "Rue du Commerce, Plateau",
        distance: (0.5 + Math.random() * 2).toFixed(1) + " km",
        rating: 4.5 + Math.random() * 0.5,
        isOpen: true,
        hours: "24/7"
      }));
    },
    enabled: !!token,
  });

  const { data: orders = [] } = useQuery({
    queryKey: ["orders-count"],
    queryFn: async () => {
      const res = await fetch("/api/v1/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch orders");
      return res.json();
    },
    enabled: !!token,
  });

  const stats = [
    { label: "Orders This Month", value: orders.length.toString(), icon: Package, trend: "+0 from last month" },
    { label: "Active Prescriptions", value: "0", icon: Pill, trend: "No active prescriptions" },
    { label: "Saved Pharmacies", value: pharmacies.length.toString(), icon: Building2, trend: `${pharmacies.length} available now` },
    { label: "Consultations", value: "0", icon: Stethoscope, trend: "Book your first session" },
  ];

  return (
    <AppLayout title={`Welcome back, ${user?.email.split('@')[0]} 👋`} subtitle="How can we help you today?">
      <div className="max-w-6xl space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={s.label} custom={i} initial="hidden" animate="visible" variants={fadeUp} className="bg-card rounded-2xl p-5 shadow-card border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <s.icon size={18} className="text-primary" />
                </div>
                <TrendingUp size={14} className="text-success" />
              </div>
              <p className="text-2xl font-display font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
              <p className="text-[10px] text-primary mt-1">{s.trend}</p>
            </motion.div>
          ))}
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {actionCards.map((card, i) => (
            <motion.button
              key={card.title}
              custom={i + 4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              onClick={() => navigate(card.path)}
              className={`${card.color} rounded-2xl p-6 flex items-center gap-4 shadow-card hover:shadow-elevated transition-all active:scale-[0.98] transform text-left`}
            >
              <div className="w-14 h-14 rounded-2xl bg-background/20 flex items-center justify-center shrink-0">
                <card.icon size={26} />
              </div>
              <div className="flex-1">
                <p className="text-base font-semibold">{card.title}</p>
                <p className="text-sm opacity-80 mt-0.5">{card.subtitle}</p>
              </div>
              <ArrowRight size={20} className="opacity-60" />
            </motion.button>
          ))}
        </div>

        {/* Emergency Banner */}
        <motion.div custom={7} initial="hidden" animate="visible" variants={fadeUp} className="bg-destructive/8 border border-destructive/20 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-destructive/15 flex items-center justify-center shrink-0">
            <AlertTriangle size={22} className="text-destructive" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Emergency Services</p>
            <p className="text-xs text-muted-foreground mt-0.5">One-tap access to Police, Ambulance & Fire Brigade</p>
          </div>
          <button className="text-sm font-semibold text-destructive px-5 py-2.5 rounded-xl bg-destructive/10 hover:bg-destructive/20 transition-colors">
            SOS
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* List Section */}
          <motion.section custom={8} initial="hidden" animate="visible" variants={fadeUp} className="md:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-semibold">Recommended Pharmacies</h2>
              <button onClick={() => navigate("/pharmacies")} className="text-xs text-primary font-semibold">View all</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {isLoadingPharmacies ? (
                <div className="col-span-2 flex justify-center p-12">
                  <Loader2 className="animate-spin text-primary" />
                </div>
              ) : pharmacies.map((p) => (
                <div key={p.id} onClick={() => navigate("/pharmacies")} className="bg-card rounded-2xl p-5 shadow-card border border-border flex items-center gap-4 hover:shadow-elevated transition-shadow cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Building2 size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold truncate">{p.name || p.email}</p>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${p.isOpen ? "bg-success/15 text-success" : "bg-destructive/10 text-destructive"}`}>
                        {p.isOpen ? "Open" : "Closed"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{p.address}</p>
                    <div className="flex items-center gap-4 mt-1.5">
                      <div className="flex items-center gap-1">
                        <Clock size={12} className="text-muted-foreground" />
                        <span className="text-[11px] text-muted-foreground">{p.hours}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-warning fill-warning" />
                        <span className="text-[11px] font-medium">{p.rating?.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm text-primary font-semibold">{p.distance}</span>
                    <p className="text-[10px] text-muted-foreground mt-0.5">away</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
