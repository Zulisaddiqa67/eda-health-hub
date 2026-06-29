import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";
import { Button } from "@/components/ui/button";
import { AddressPinIcon } from "@/components/Icons";

export default function PickupConfirmed() {
  const navigate = useNavigate();

  const CheckCircleSvg = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-[#00B67A]">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );

  return (
    <RiderLayout>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#6B7280]">Pickup confirmed</p>
          <h1 className="mt-1 text-2xl font-extrabold text-[#111827]">Package picked up</h1>
        </div>
        <button
          type="button"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#6B7280] hover:bg-slate-50 transition"
          onClick={() => navigate("/rider/pickup")}
        >
          Back
        </button>
      </div>

      <div className="rounded-[2rem] border border-[#00B67A]/20 bg-[#00B67A]/10 p-8 text-center shadow-sm">
        <CheckCircleSvg />
        <h2 className="mt-4 text-2xl font-extrabold text-[#111827]">You’re on the way</h2>
        <p className="mt-2 text-sm text-[#6B7280]">The order is picked up. Now head to the customer location to complete the delivery.</p>
      </div>

      <div className="mt-6 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 text-[#6B7280] text-xs font-bold">
          <AddressPinIcon fill="#00B67A" />
          <span>Customer address confirmed</span>
        </div>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:justify-between">
          <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100 flex-1">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6B7280]">Deliver to</p>
            <p className="mt-1 font-bold text-[#111827]">Al Rawdah District</p>
          </div>
          <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100 flex-1">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6B7280]">Customer</p>
            <p className="mt-1 font-bold text-[#111827]">Sami Alqarni</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <Button size="lg" className="bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-bold h-12 px-6" onClick={() => navigate("/rider/customer")}>Navigate to customer</Button>
        </div>
      </div>
    </RiderLayout>
  );
}
