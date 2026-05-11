import { Store } from "lucide-react";

const Pharmacies = () => {
  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-foreground">Pharmacies</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">Manage pharmacy branches and locations</p>
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground/40">
        <Store size={48} strokeWidth={1} />
        <p className="mt-4 text-sm">Pharmacy management coming soon</p>
      </div>
    </div>
  );
};

export default Pharmacies;
