import { useEffect, useState } from "react";
import { MapPin, Heart, Bell, Search, Mic, Thermometer, Droplet, Pill, Upload, Stethoscope, PhoneCall, Star, Clock, Truck, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/AppLayout";

const categories = [
  { icon: Thermometer, label: "Fever & Pain", color: "bg-orange-50 text-orange-500" },
  { icon: Droplet, label: "Diabetes", color: "bg-blue-50 text-blue-500" },
  { icon: Heart, label: "Heart Care", color: "bg-pink-50 text-pink-500" },
  { icon: Pill, label: "Vitamins", color: "bg-green-50 text-green-600" },
];

const quickActions = [
  { icon: Upload, label: "Upload Prescription", color: "bg-orange-50 text-orange-500" },
  { icon: Stethoscope, label: "Consult Pharmacist", color: "bg-blue-50 text-blue-500" },
  { icon: PhoneCall, label: "Emergency Contact", color: "bg-red-50 text-red-500" },
];

const pharmacies = [
  { name: "HealthPlus Pharmacy", distance: "1.2 km", rating: 4.8, time: "30 min", open: true },
  { name: "CareFirst Medical", distance: "2.5 km", rating: 4.6, time: "45 min", open: true },
  { name: "MediQuick Store", distance: "3.1 km", rating: 4.9, time: "50 min", open: false },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.35, ease: "easeOut" } }),
};

const LOCATION_CACHE_KEY = "client_location_label";

interface ReverseGeocodeResponse {
  address?: {
    city?: string;
    town?: string;
    village?: string;
    suburb?: string;
    neighbourhood?: string;
    road?: string;
    state?: string;
  };
}

const Index = () => {
  const navigate = useNavigate();
  const [deliveryLocation, setDeliveryLocation] = useState("Locating your address...");

  useEffect(() => {
    let isMounted = true;

    const setLocation = (value: string) => {
      if (!isMounted) return;
      setDeliveryLocation(value);
    };

    const cachedLocation = localStorage.getItem(LOCATION_CACHE_KEY);
    if (cachedLocation) {
      setLocation(cachedLocation);
    }

    if (!navigator.geolocation) {
      if (!cachedLocation) {
        setLocation("Location unavailable");
      }
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`
          );

          if (!response.ok) {
            throw new Error("Reverse geocoding failed");
          }

          const data: ReverseGeocodeResponse = await response.json();
          const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || "Current location";
          const area = data.address?.road || data.address?.suburb || data.address?.neighbourhood;
          const label = area ? `${city}, ${area}` : city;

          setLocation(label);
          localStorage.setItem(LOCATION_CACHE_KEY, label);
        } catch {
          const fallback = `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`;
          setLocation(fallback);
          localStorage.setItem(LOCATION_CACHE_KEY, fallback);
        }
      },
      () => {
        if (!cachedLocation) {
          setLocation("Enable location to personalize delivery");
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <AppLayout title="Home" subtitle="What do you need?">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Green Hero with delivery + search */}
        <motion.section
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative bg-primary text-primary-foreground rounded-3xl p-6 shadow-elevated overflow-hidden"
        >
          <div className="flex items-center justify-between mb-5">
            <button className="flex items-center gap-1.5 text-sm font-medium opacity-95">
              <MapPin size={16} />
              <span>Deliver: Home - {deliveryLocation}</span>
              <ChevronRight size={14} />
            </button>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors">
                <Heart size={16} />
              </button>
              <button className="relative w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors">
                <Bell size={16} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
              </button>
            </div>
          </div>

          <h1 className="font-display text-2xl font-bold mb-3">What do you need?</h1>

          <div className="relative">
            <Search size={18} className="absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search medicine, brand, or category..."
              className="w-full h-12 ps-11 pe-12 rounded-full bg-white text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            <button className="absolute end-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-muted transition-colors">
              <Mic size={16} />
            </button>
          </div>
        </motion.section>

        {/* Categories */}
        <motion.section custom={1} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-base font-semibold">Categories</h2>
            <button className="text-xs text-primary font-semibold px-3 py-1.5 rounded-full bg-primary/10">View All</button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((c) => (
              <button key={c.label} className="flex flex-col items-center gap-2 group">
                <div className={`w-14 h-14 rounded-full ${c.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                  <c.icon size={24} />
                </div>
                <span className="text-[11px] font-medium text-center text-foreground/80 leading-tight">{c.label}</span>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Active Order */}
        <motion.section custom={2} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="bg-card rounded-2xl p-4 shadow-card border border-border flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">Active Order # 234728</p>
              <p className="text-xs text-muted-foreground mt-1">Out for Delivery</p>
              <p className="text-[11px] text-muted-foreground">Arrives in 15-20 mins</p>
            </div>
            <button onClick={() => navigate("/orders")} className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
              Track
            </button>
          </div>
        </motion.section>

        {/* Quick Actions */}
        <motion.section custom={3} initial="hidden" animate="visible" variants={fadeUp}>
          <h2 className="font-display text-base font-semibold mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((a) => (
              <button key={a.label} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-muted/50 transition-colors">
                <div className={`w-16 h-16 rounded-full ${a.color} flex items-center justify-center`}>
                  <a.icon size={26} />
                </div>
                <span className="text-[11px] font-semibold text-center leading-tight">{a.label}</span>
              </button>
            ))}
          </div>
        </motion.section>

        {/* Nearby Pharmacies */}
        <motion.section custom={4} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-base font-semibold">Nearby Pharmacies</h2>
            <button onClick={() => navigate("/branches")} className="text-xs text-primary font-semibold">View All</button>
          </div>
          <div className="space-y-3">
            {pharmacies.map((p) => (
              <div key={p.name} onClick={() => navigate("/branches")} className="bg-card rounded-2xl p-4 shadow-card border border-border flex items-center gap-3 hover:shadow-elevated transition-shadow cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm truncate">{p.name}</p>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${p.open ? "bg-success/15 text-success" : "bg-destructive/10 text-destructive"}`}>
                      {p.open ? "Open" : "Closed"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin size={11} />{p.distance}</span>
                    <span className="flex items-center gap-1"><Star size={11} className="text-warning fill-warning" />{p.rating}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{p.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Express Delivery banner */}
        <motion.section custom={5} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="rounded-2xl p-5 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
              <Truck size={26} className="text-blue-500" />
            </div>
            <div className="flex-1">
              <p className="font-display font-bold text-sm text-blue-900">Express Delivery (2 hrs)</p>
              <p className="text-xs text-blue-700/80 mt-0.5">On orders over SAR 200</p>
            </div>
          </div>
        </motion.section>
      </div>
    </AppLayout>
  );
};

export default Index;
