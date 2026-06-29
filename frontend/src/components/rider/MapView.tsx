interface MapViewProps {
  label: string;
}

export default function MapView({ label }: MapViewProps) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-800 p-6 text-white shadow-xl shadow-slate-950/40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),transparent_30%)]" />
      <div className="relative h-72 rounded-[1.75rem] bg-slate-900/90 p-4">
        <div className="absolute left-8 top-10 h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.45)]" />
        <div className="absolute right-10 top-28 h-3 w-3 rounded-full bg-slate-300" />
        <div className="absolute inset-x-8 top-28 h-0.5 bg-slate-700" />
        <div className="absolute left-14 top-28 h-0.5 w-20 bg-slate-700" />
        <div className="absolute right-16 top-28 h-0.5 w-12 bg-slate-700" />
        <div className="absolute inset-x-12 top-36 h-0.5 bg-slate-700" />
      </div>
      <div className="relative mt-6 rounded-3xl bg-slate-950/70 p-4">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{label}</p>
        <p className="mt-2 text-lg font-semibold text-white">Current route in progress</p>
      </div>
    </div>
  );
}
