import { AlertTriangle, Shield } from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const RightSidebar = () => {
  return (
    <div className="space-y-6">
      {/* Emergency Banner */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-destructive/8 border border-destructive/20 rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-destructive/15 flex items-center justify-center shrink-0">
            <AlertTriangle size={24} className="text-destructive" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-destructive">Emergency Services</h3>
            <p className="text-[11px] text-destructive/80 font-medium">Use only for immediate threats</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          One-tap access to local Police, Ambulance, and Fire Brigade dispatch.
        </p>
        <button className="w-full text-sm font-bold text-destructive py-3 rounded-xl bg-destructive/10 hover:bg-destructive/20 transition-colors mt-2 uppercase tracking-wide">
          Initiate SOS Call
        </button>
      </motion.div>

      {/* Quick Guidelines Panel */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-card rounded-2xl p-6 shadow-card border border-border">
        <h3 className="font-display text-base font-bold mb-5 flex items-center gap-2">
          <Shield size={18} className="text-primary" />
          Quick Guidelines
        </h3>
        
        <div className="space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-bold font-display mt-0.5">1</div>
            <div>
              <p className="text-sm font-semibold">Always Triage First</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Describe your symptoms accurately to the AI before booking to be matched effectively with the right specialist.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-bold font-display mt-0.5">2</div>
            <div>
              <p className="text-sm font-semibold">Upload Prescriptions</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Scan or upload a clear, well-lit photo of your prescription. Blurry photos will require manual review and delay your medication delivery.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-xs font-bold font-display mt-0.5">3</div>
            <div>
              <p className="text-sm font-semibold">Consultation Rules</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Please prepare your microphone/camera and check-in 5 minutes prior to your scheduled audio or video slot.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-5 border-t border-border">
          <p className="text-xs text-center text-muted-foreground">
            Need more help? <a href="#" className="text-primary font-semibold hover:underline">View the FAQ</a>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RightSidebar;
