import { RotateCcw } from "lucide-react";

const Refunds = () => {
  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-foreground">Refunds</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">Review and process order refunds</p>
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground/40">
        <RotateCcw size={48} strokeWidth={1} />
        <p className="mt-4 text-sm">Refund management coming soon</p>
      </div>
    </div>
  );
};

export default Refunds;
