import { ShieldAlert } from "lucide-react";

const FraudDetection = () => {
  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-foreground">Fraud Detection</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">Monitor suspicious activity and flagged transactions</p>
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground/40">
        <ShieldAlert size={48} strokeWidth={1} />
        <p className="mt-4 text-sm">Fraud detection coming soon</p>
      </div>
    </div>
  );
};

export default FraudDetection;
