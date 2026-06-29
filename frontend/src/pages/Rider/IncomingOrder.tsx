import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";
import { Button } from "@/components/ui/button";
import { AddressPinIcon } from "@/components/Icons";

export default function IncomingOrder() {
  const navigate = useNavigate();

  const ClockIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#00B67A] h-4 w-4">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );

  return (
    <RiderLayout>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#6B7280]">Incoming order</p>
          <h1 className="mt-1 text-2xl font-extrabold text-[#111827]">Order details</h1>
        </div>
        <button
          type="button"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#6B7280] hover:bg-slate-50 transition"
          onClick={() => navigate("/rider")}
        >
          Back
        </button>
      </div>

      <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#6B7280]">Pickup location</p>
            <p className="mt-1 text-lg font-bold text-[#111827]">MedPlus Pharmacy</p>
            <p className="text-xs text-[#6B7280]">Tahlia Street, Riyadh</p>
          </div>
          <div className="rounded-2xl bg-[#00B67A]/15 px-3 py-2 text-sm font-extrabold text-[#00B67A]">SAR 42.00</div>
        </div>

        <div className="mt-6 space-y-4 text-sm text-[#111827]">
          <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100">
            <div className="flex items-center gap-3">
              <AddressPinIcon fill="#00B67A" />
              <div>
                <p className="text-[10px] uppercase font-bold text-[#6B7280]">Drop location</p>
                <p className="font-bold text-[#111827]">Al Rawdah District</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100">
              <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#6B7280]">Items</p>
              <p className="mt-1 font-bold text-[#111827]">4 packages</p>
            </div>
            <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100">
              <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#6B7280]">ETA</p>
              <p className="mt-1 font-bold text-[#111827]">18 min</p>
            </div>
          </div>
          <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100">
            <div className="flex items-center gap-3">
              <ClockIcon />
              <div>
                <p className="text-[10px] uppercase font-bold text-[#6B7280]">Pickup window</p>
                <p className="font-bold text-[#111827]">Now - 10:15 AM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Button variant="ghost" size="lg" className="w-full border border-slate-200 text-[#6B7280] hover:bg-slate-50 rounded-2xl font-bold h-12" onClick={() => navigate("/rider")}>Decline</Button>
          <Button size="lg" className="w-full bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-bold h-12" onClick={() => navigate("/rider/pickup")}>Accept & navigate</Button>
        </div>
      </div>
    </RiderLayout>
  );
}
