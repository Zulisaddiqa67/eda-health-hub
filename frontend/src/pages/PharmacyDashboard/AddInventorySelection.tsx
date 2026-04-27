import { useNavigate } from "react-router-dom";
import { Pill, Package, ArrowRight, ChevronLeft, ShieldCheck, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AddInventorySelection = () => {
  const navigate = useNavigate();

  const options = [
    {
      id: "medicine",
      title: "Medication",
      description: "Pharmaceutical drugs requiring clinical data and Rx compliance.",
      icon: Pill,
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
      features: ["Active Salt tracking", "Dosage Form details", "Rx Certification"],
      path: "/pharmacy-dashboard/inventory/new?type=MEDICINE"
    },
    {
      id: "product",
      title: "General Product",
      description: "Wellness items, hygiene products, and over-the-counter supplies.",
      icon: Package,
      color: "text-emerald-600",
      bgColor: "bg-emerald-500/10",
      features: ["Quick commercial entry", "Manufacturer tracking", "No Rx required"],
      path: "/pharmacy-dashboard/inventory/new?type=PRODUCT"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex flex-col items-center text-center space-y-4">
        <Link 
          to="/pharmacy-dashboard/inventory"
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronLeft size={14} /> Back to Catalog
        </Link>
        <h1 className="text-4xl font-bold tracking-tight">Select Registry Category</h1>
        <p className="text-muted-foreground max-w-xl font-medium">
          Choose the appropriate category to ensure the correct data fields are captured for your inventory system.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {options.map((option) => (
          <div 
            key={option.id}
            onClick={() => navigate(option.path)}
            className="group relative bg-card border border-border rounded-3xl p-8 hover:shadow-2xl hover:border-primary/20 transition-all cursor-pointer overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 ${option.bgColor} rounded-full blur-[60px] -z-10 group-hover:scale-150 transition-transform duration-700`} />
            
            <div className="space-y-6">
              <div className={`w-16 h-16 rounded-2xl ${option.bgColor} flex items-center justify-center ${option.color} group-hover:scale-110 transition-transform duration-500 shadow-sm border border-white/10`}>
                <option.icon size={32} />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-bold tracking-tight">{option.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                  {option.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-border/50">
                {option.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-wide text-foreground/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Button className="w-full h-14 rounded-2xl bg-muted border-none text-foreground group-hover:bg-primary group-hover:text-white transition-all font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3">
                  Initiate Enrollment <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-muted/30 border border-border rounded-2xl p-6 flex items-start gap-4">
        <div className="p-2 bg-amber-500/10 text-amber-600 rounded-lg">
          <ShieldCheck size={20} />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-widest">Compliance Protocol</p>
          <p className="text-xs text-muted-foreground font-medium leading-relaxed">
            All medications registered through the system must comply with pharmaceutical regulations. Simple products are exempt from clinical monograph requirements.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddInventorySelection;
