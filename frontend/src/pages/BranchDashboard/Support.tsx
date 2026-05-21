import { HelpCircle } from "lucide-react";

const Support = () => {
  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-foreground">Support</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">Access help and customer support resources.</p>
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground/40">
        <HelpCircle size={48} strokeWidth={1} />
        <p className="mt-4 text-sm">Support center coming soon</p>
      </div>
    </div>
  );
};

export default Support;
