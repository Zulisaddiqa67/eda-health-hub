interface OnlineToggleProps {
  checked: boolean;
  onChange: (value: boolean) => void;
}

export default function OnlineToggle({ checked, onChange }: OnlineToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`inline-flex items-center gap-3 rounded-2xl px-4 py-3 transition shadow-sm border border-slate-200 ${
        checked ? "bg-[#00B67A]/10 text-[#00B67A]" : "bg-slate-100 text-[#6B7280]"
      }`}
    >
      <span className={`inline-flex h-3.5 w-3.5 rounded-full ${checked ? "bg-[#00B67A]" : "bg-slate-400"}`} />
      <span className="text-sm font-bold">{checked ? "Go Offline" : "Go Online"}</span>
    </button>
  );
}
