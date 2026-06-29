import { useNavigate } from "react-router-dom";
import RiderLayout from "./RiderLayout";
import { Button } from "@/components/ui/button";

export default function RiderProfile() {
  const navigate = useNavigate();

  const UserLargeIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#00B67A]">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  const StarIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#00B67A] h-4 w-4">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  );

  const ShieldCheckSvg = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#00B67A] h-4 w-4">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      <path d="m9 11 2 2 4-4"></path>
    </svg>
  );

  return (
    <RiderLayout>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#6B7280]">Rider profile</p>
          <h1 className="mt-1 text-2xl font-extrabold text-[#111827]">Sami Alqarni</h1>
        </div>
        <button
          type="button"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#6B7280] hover:bg-slate-50 transition"
          onClick={() => navigate("/rider")}
        >
          Home
        </button>
      </div>

      <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#00B67A]/10">
            <UserLargeIcon />
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">Rider since 2025</p>
            <p className="mt-1 text-xl font-extrabold text-[#111827]">Trusted rider</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 grid-cols-3">
          <div className="rounded-3xl bg-[#F5F7FA] p-4 text-center border border-slate-100">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6B7280]">Rating</p>
            <p className="mt-2 text-xl font-extrabold text-[#111827]">4.9</p>
          </div>
          <div className="rounded-3xl bg-[#F5F7FA] p-4 text-center border border-slate-100">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6B7280]">Deliveries</p>
            <p className="mt-2 text-xl font-extrabold text-[#111827]">256</p>
          </div>
          <div className="rounded-3xl bg-[#F5F7FA] p-4 text-center border border-slate-100">
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6B7280]">Completion</p>
            <p className="mt-2 text-xl font-extrabold text-[#111827]">98%</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100">
            <div className="flex items-center gap-2 text-[#6B7280] text-xs font-bold">
              <StarIcon />
              <span>Performance</span>
            </div>
            <p className="mt-2 text-xs text-[#111827]">Top-rated rider for the Riyadh zone.</p>
          </div>
          <div className="rounded-3xl bg-[#F5F7FA] p-4 border border-slate-100">
            <div className="flex items-center gap-2 text-[#6B7280] text-xs font-bold">
              <ShieldCheckSvg />
              <span>Verified</span>
            </div>
            <p className="mt-2 text-xs text-[#111827]">Identity verified and ready for premium orders.</p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button size="lg" className="bg-[#00B67A] hover:bg-[#009E6A] text-white rounded-2xl font-bold h-12 px-6" onClick={() => navigate("/rider")}>Back to dashboard</Button>
        </div>
      </div>
    </RiderLayout>
  );
}
