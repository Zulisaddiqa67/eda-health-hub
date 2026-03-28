import { MapPin, Building2, Pill, Stethoscope, Clock, Star, AlertTriangle, Shield, ArrowRight, TrendingUp, Package } from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";

const onDutyPharmacies = [
  { name: "Pharmacie Centrale", address: "Rue 12, Plateau", distance: "0.8 km", rating: 4.8, isOpen: true },
  { name: "Pharmacie du Port", address: "Av. Delafosse", distance: "1.2 km", rating: 4.6, isOpen: true },
  { name: "Pharmacie Soleil", address: "Bd Roume", distance: "2.1 km", rating: 4.9, isOpen: true },
  { name: "Pharmacie Nation", address: "Rue du Commerce", distance: "3.5 km", rating: 4.3, isOpen: true },
];

const nearbyPharmacies = [
  { name: "Pharmacie Sainte-Anne", address: "Cocody, Angré", distance: "0.3 km", rating: 4.7, isOpen: true, hours: "08:00 - 22:00" },
  { name: "Pharmacie Les Lauriers", address: "Marcory, Zone 4", distance: "1.1 km", rating: 4.5, isOpen: false, hours: "08:00 - 20:00" },
  { name: "Pharmacie du Carrefour", address: "Yopougon", distance: "1.8 km", rating: 4.2, isOpen: true, hours: "07:30 - 21:00" },
  { name: "Pharmacie Bel Air", address: "Treichville", distance: "2.4 km", rating: 4.4, isOpen: true, hours: "08:00 - 23:00" },
];

const actionCards = [
  { icon: Building2, title: "Find Pharmacy", subtitle: "Locate nearby pharmacies", color: "bg-primary text-primary-foreground" },
  { icon: Pill, title: "Order Medicine", subtitle: "Get delivered in 30 min", color: "bg-accent text-accent-foreground" },
  { icon: Stethoscope, title: "Talk to Doctor", subtitle: "Verified professionals", color: "bg-secondary text-secondary-foreground" },
];

const stats = [
  { label: "Orders This Month", value: "12", icon: Package, trend: "+3 from last month" },
  { label: "Active Prescriptions", value: "3", icon: Pill, trend: "2 expiring soon" },
  { label: "Saved Pharmacies", value: "5", icon: Building2, trend: "2 on duty now" },
  { label: "Consultations", value: "4", icon: Stethoscope, trend: "Next: Apr 2" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.35, ease: "easeOut" } }),
};

const Index = () => {
  return (
    <AppLayout title="Welcome back, Amara 👋" subtitle="How can we help you today?">
      <div className="max-w-6xl space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={s.label} custom={i} initial="hidden" animate="visible" variants={fadeUp} whileHover={{ scale: 1.03, y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="bg-card rounded-2xl p-5 shadow-card border border-border hover:shadow-elevated cursor-pointer transition-shadow">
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
        <div className="grid grid-cols-3 gap-4">
          {actionCards.map((card, i) => (
            <motion.button
              key={card.title}
              custom={i + 4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`${card.color} rounded-2xl p-6 flex items-center gap-4 shadow-card hover:shadow-elevated transition-shadow text-left`}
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
        <motion.div custom={7} initial="hidden" animate="visible" variants={fadeUp} whileHover={{ scale: 1.01 }} className="bg-destructive/8 border border-destructive/20 rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition-shadow hover:shadow-elevated">
          <div className="w-12 h-12 rounded-xl bg-destructive/15 flex items-center justify-center shrink-0">
            <AlertTriangle size={22} className="text-destructive" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Emergency Services</p>
            <p className="text-xs text-muted-foreground mt-0.5">One-tap access to Police, Ambulance & Fire Brigade</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="text-sm font-semibold text-destructive px-5 py-2.5 rounded-xl bg-destructive/10 hover:bg-destructive/20 transition-colors">
            SOS
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-3 gap-6">
          {/* On-Duty Pharmacies */}
          <motion.section custom={8} initial="hidden" animate="visible" variants={fadeUp} className="col-span-1">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-primary" />
                <h2 className="font-display text-base font-semibold">Pharmacies de Garde</h2>
              </div>
            </div>
            <div className="space-y-3">
              {onDutyPharmacies.map((p) => (
                <motion.div whileHover={{ scale: 1.02, y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} key={p.name} className="bg-card rounded-2xl p-4 shadow-card border border-border hover:shadow-elevated transition-shadow cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Building2 size={18} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{p.name}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{p.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-warning fill-warning" />
                      <span className="text-xs font-medium">{p.rating}</span>
                    </div>
                    <span className="text-[11px] text-primary font-medium bg-primary/10 px-2.5 py-0.5 rounded-full">{p.distance}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Nearby Pharmacies */}
          <motion.section custom={9} initial="hidden" animate="visible" variants={fadeUp} className="col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-semibold">Nearby Pharmacies</h2>
              <button className="text-xs text-primary font-semibold">View map</button>
            </div>
            <div className="space-y-3">
              {nearbyPharmacies.map((p) => (
                <motion.div whileHover={{ scale: 1.01, y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} key={p.name} className="bg-card rounded-2xl p-5 shadow-card border border-border flex items-center gap-4 hover:shadow-elevated transition-shadow cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Building2 size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold truncate">{p.name}</p>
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
                        <span className="text-[11px] font-medium">{p.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm text-primary font-semibold">{p.distance}</span>
                    <p className="text-[10px] text-muted-foreground mt-0.5">away</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
