import { MapPin, Building2, Pill, Stethoscope, Clock, Star, AlertTriangle, Shield, ArrowRight, TrendingUp, Package, Loader2, Camera, Image as ImageIcon, Bot } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";
import { useAuth } from "@/context/AuthContext";
import RightSidebar from "@/components/RightSidebar";

interface Pharmacy {
  id: number;
  email: string;
  name?: string;
  address?: string;
  distance?: string;
  rating?: number;
  isOpen?: boolean;
  hours?: string;
  phone?: string;
  reviews?: number;
  isOnDuty?: boolean;
  specialties?: string[];
  stockIds?: number[];
}

const mockPharmacies: Pharmacy[] = [
  { id: 1, email: "sante@pharma.ci", phone: "+225 0102030405", name: "Health Pharmacy", address: "Commercial Street, Plateau", distance: "1.2 km", rating: 4.8, reviews: 124, isOpen: true, isOnDuty: true, hours: "24/7", specialties: ["Prescription", "General"], stockIds: [1, 2, 3, 5, 6, 8, 10, 11, 14] },
  { id: 2, email: "etoile@pharma.ci", phone: "+225 0506070809", name: "Star Pharmacy", address: "Boulevard VGE, Marcory", distance: "2.5 km", rating: 4.6, reviews: 89, isOpen: true, isOnDuty: false, hours: "08:00 - 22:00", specialties: ["General"], stockIds: [1, 3, 4, 6, 7, 10, 12] },
  { id: 3, email: "lagune@pharma.ci", phone: "+225 0708091011", name: "Lagoon Pharmacy", address: "Avenue Chardy, Plateau", distance: "3.1 km", rating: 4.9, reviews: 312, isOpen: false, isOnDuty: false, hours: "08:00 - 20:00", specialties: ["Prescription"], stockIds: [2, 4, 9, 13, 14, 15] },
  { id: 4, email: "sud@pharma.ci", phone: "+225 0122334455", name: "South Pharmacy", address: "Zone 4, Marcory", distance: "4.0 km", rating: 4.3, reviews: 56, isOpen: true, isOnDuty: true, hours: "24/7", specialties: ["General"], stockIds: [1, 5, 8, 10, 11] },
  { id: 5, email: "nord@pharma.ci", phone: "+225 0555667788", name: "North Pharmacy", address: "Cocody Centre", distance: "5.5 km", rating: 4.7, reviews: 201, isOpen: true, isOnDuty: false, hours: "08:00 - 23:00", specialties: ["Prescription", "General"], stockIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15] },
  { id: 6, email: "central@pharma.ci", phone: "+225 0133445566", name: "Central Care Pharmacy", address: "Treichville Market Area", distance: "2.1 km", rating: 4.5, reviews: 145, isOpen: true, isOnDuty: true, hours: "24/7", specialties: ["General", "First Aid"], stockIds: [1, 5, 6, 10, 11, 13, 15] },
  { id: 7, email: "medlife@pharma.ci", phone: "+225 0744556677", name: "MedLife Pharmacy", address: "Riviera Palmeraie", distance: "6.8 km", rating: 4.8, reviews: 320, isOpen: true, isOnDuty: false, hours: "07:30 - 21:00", specialties: ["Specialist", "Prescription"], stockIds: [2, 4, 7, 9, 12, 14] },
  { id: 8, email: "family@pharma.ci", phone: "+225 0566778899", name: "Family Pharma", address: "Yopougon, Bel Air", distance: "8.5 km", rating: 4.4, reviews: 88, isOpen: false, isOnDuty: false, hours: "08:00 - 20:00", specialties: ["General"], stockIds: [1, 3, 5, 6, 8, 11] },
];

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

  let searchRadius = 5;
  let availablePharmacies = mockPharmacies.filter(p => parseFloat(p.distance || "0") <= searchRadius);
  if (availablePharmacies.length === 0) {
    searchRadius = 10;
    availablePharmacies = mockPharmacies.filter(p => parseFloat(p.distance || "0") <= searchRadius);
  }
  if (availablePharmacies.length === 0) {
    searchRadius = 15;
    availablePharmacies = mockPharmacies.filter(p => parseFloat(p.distance || "0") <= searchRadius);
  }
  const pharmacies = availablePharmacies.slice(0, 4);
  const isLoadingPharmacies = false;



  return (
    <AppLayout title={`Welcome back, ${user?.email?.split('@')[0] || 'User'} 👋`} subtitle="How can we help you today?">
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        
        {/* Left Column: Main Content */}
        <div className="lg:col-span-2 xl:col-span-3 space-y-8">


          {/* Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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

          {/* Prescription Upload Area */}
          <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp} className="bg-card rounded-2xl p-4 shadow-card border border-border">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-display text-base font-semibold">Upload Prescription</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Quickly upload your prescription to get started.</p>
              </div>
              <Pill size={20} className="text-primary hidden sm:block" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors shadow-sm">
                <ImageIcon size={18} />
                Select from Gallery
              </button>
              <button className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors shadow-sm">
                <Camera size={18} />
                Take a Photo
              </button>
            </div>
          </motion.div>



          {/* AI Consult Online */}
          <motion.div custom={6} initial="hidden" animate="visible" variants={fadeUp} className="bg-card rounded-2xl p-6 shadow-card border border-border flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
              <Bot size={28} className="text-primary" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="font-display text-lg font-bold">AI Symptom Checker & Triage</h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-md">
                Not sure what you need? Chat with our AI to assess your symptoms, and get instantly matched with the right specialist.
              </p>
            </div>
            <button onClick={() => navigate("/consult")} className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 flex items-center justify-center gap-2 transition-colors whitespace-nowrap shadow-md">
              Start Free Check
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Recommended Pharmacies */}
          <motion.section custom={7} initial="hidden" animate="visible" variants={fadeUp}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-base font-semibold">Recommended Pharmacies</h2>
              <button onClick={() => navigate("/pharmacies")} className="text-xs text-primary font-semibold">View all</button>
            </div>
            
            <div className="flex md:grid md:grid-cols-2 gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:px-0 md:mx-0 md:overflow-visible no-scrollbar">
              {isLoadingPharmacies ? (
                <div className="flex justify-center p-12 min-w-full">
                  <Loader2 className="animate-spin text-primary" />
                </div>
              ) : pharmacies.map((p) => (
                <div key={p.id} onClick={() => navigate("/pharmacies")} className="bg-card rounded-2xl p-5 shadow-card border border-border flex items-center gap-4 hover:shadow-elevated transition-shadow cursor-pointer min-w-[85vw] shrink-0 snap-center md:min-w-0 md:w-auto">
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

        {/* Right Column: Side Info */}
        <div className="lg:col-span-1 hidden lg:block">
          <RightSidebar />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
