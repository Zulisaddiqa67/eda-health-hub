import { Search, MapPin, ChevronDown, Building2, Pill, Stethoscope, Clock, Star, Phone, AlertTriangle, Shield } from "lucide-react";
import { motion } from "framer-motion";
import BottomNav from "@/components/BottomNav";
import FloatingSpinner from "@/components/FloatingSpinner";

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

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" } }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border px-5 pt-[env(safe-area-inset-top)] pb-3">
        <div className="flex items-center justify-between pt-3">
          <div>
            <p className="text-xs text-muted-foreground font-medium">Your location</p>
            <button className="flex items-center gap-1 mt-0.5">
              <MapPin size={14} className="text-primary" />
              <span className="font-display font-semibold text-sm">Cocody, Abidjan</span>
              <ChevronDown size={14} className="text-muted-foreground" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2.5 rounded-2xl bg-destructive/10 hover:bg-destructive/20 transition-colors" title="Emergency">
              <Phone size={18} className="text-destructive" />
            </button>
            <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">EP</span>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search medicines or pharmacies"
              className="w-full h-11 pl-10 pr-4 rounded-2xl bg-muted border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
            />
          </div>
        </div>
      </header>

      <main className="px-5 pt-5 max-w-lg mx-auto space-y-7">
        {/* Greeting */}
        <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}>
          <h1 className="font-display text-2xl tracking-tight">
            Hello, <span className="text-primary">Amara</span> 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">How can we help you today?</p>
        </motion.div>

        {/* Action Cards */}
        <div className="grid grid-cols-3 gap-3">
          {actionCards.map((card, i) => (
            <motion.button
              key={card.title}
              custom={i + 1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className={`${card.color} rounded-2xl p-4 flex flex-col items-center gap-2.5 shadow-card hover:shadow-elevated transition-shadow active:scale-[0.97] transform`}
            >
              <div className="w-11 h-11 rounded-xl bg-background/20 flex items-center justify-center">
                <card.icon size={22} />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold leading-tight">{card.title}</p>
                <p className="text-[10px] opacity-80 mt-0.5 leading-tight">{card.subtitle}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Emergency Banner */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="bg-destructive/8 border border-destructive/20 rounded-2xl p-3.5 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-destructive/15 flex items-center justify-center shrink-0">
            <AlertTriangle size={20} className="text-destructive" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold">Emergency?</p>
            <p className="text-[10px] text-muted-foreground">One-tap access to Police, Ambulance & Fire</p>
          </div>
          <button className="text-xs font-semibold text-destructive px-3 py-1.5 rounded-xl bg-destructive/10 hover:bg-destructive/20 transition-colors shrink-0">
            SOS
          </button>
        </motion.div>

        {/* On-Duty Pharmacies */}
        <motion.section custom={5} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-primary" />
              <h2 className="font-display text-base">Pharmacies de Garde</h2>
            </div>
            <button className="text-xs text-primary font-semibold">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
            {onDutyPharmacies.map((p) => (
              <div
                key={p.name}
                className="min-w-[180px] bg-card rounded-2xl p-4 shadow-card border border-border hover:shadow-elevated transition-shadow cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <Building2 size={18} className="text-primary" />
                </div>
                <p className="text-sm font-semibold truncate">{p.name}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5 truncate">{p.address}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-1">
                    <Star size={12} className="text-warning fill-warning" />
                    <span className="text-xs font-medium">{p.rating}</span>
                  </div>
                  <span className="text-[10px] text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full">{p.distance}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Nearby Pharmacies */}
        <motion.section custom={6} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-base">Nearby Pharmacies</h2>
            <button className="text-xs text-primary font-semibold">View map</button>
          </div>
          <div className="space-y-3">
            {nearbyPharmacies.map((p) => (
              <div
                key={p.name}
                className="bg-card rounded-2xl p-4 shadow-card border border-border flex items-center gap-3.5 hover:shadow-elevated transition-shadow cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Building2 size={20} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold truncate">{p.name}</p>
                    <span
                      className={`text-[9px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                        p.isOpen
                          ? "bg-success/15 text-success"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {p.isOpen ? "Open" : "Closed"}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{p.address}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-1">
                      <Clock size={11} className="text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground">{p.hours}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-warning fill-warning" />
                      <span className="text-[10px] font-medium">{p.rating}</span>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-primary font-medium shrink-0">{p.distance}</span>
              </div>
            ))}
          </div>
        </motion.section>
      </main>

      <FloatingSpinner />
      <BottomNav />
    </div>
  );
};

export default Index;
