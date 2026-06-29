import { Button } from "@/components/ui/button";
import { AddressPinIcon } from "@/components/Icons";

interface OrderCardProps {
  title: string;
  pickup: string;
  dropoff: string;
  eta: string;
  amount: string;
  onAccept: () => void;
  onDetails?: () => void;
}

const ArrowRightSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-[#6B7280]">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function OrderCard({ title, pickup, dropoff, eta, amount, onAccept, onDetails }: OrderCardProps) {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6B7280]">{title}</p>
          <h2 className="mt-1 text-lg font-bold text-[#111827]">Pickup order</h2>
        </div>
        <div className="rounded-2xl bg-[#00B67A]/15 px-3 py-1.5 text-xs font-bold text-[#00B67A]">{eta}</div>
      </div>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center gap-3 rounded-2xl bg-[#F5F7FA] px-4 py-3 border border-slate-100">
          <AddressPinIcon fill="#00B67A" />
          <div>
            <p className="text-xs text-[#6B7280]">Pickup</p>
            <p className="font-bold text-[#111827]">{pickup}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-[#F5F7FA] px-4 py-3 border border-slate-100">
          <ArrowRightSvg />
          <div>
            <p className="text-xs text-[#6B7280]">Drop off</p>
            <p className="font-bold text-[#111827]">{dropoff}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-slate-100">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6B7280]">Estimated payout</p>
          <p className="text-xl font-extrabold text-[#00B67A]">{amount}</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="border-slate-200 text-[#111827] hover:bg-slate-50 rounded-2xl font-bold h-10 px-4" 
            onClick={onDetails}
          >
            View details
          </Button>
          <Button 
            size="sm" 
            className="bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-bold h-10 px-4"
            onClick={onAccept}
          >
            Accept order
          </Button>
        </div>
      </div>
    </div>
  );
}
