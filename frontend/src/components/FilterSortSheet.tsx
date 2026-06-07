import { useEffect, useState } from "react";
import { X } from "lucide-react";

export interface FilterState {
  sortBy: string;
  offerTypes: string[];
  delivery: string[];
}

const DEFAULT_STATE: FilterState = {
  sortBy: "",
  offerTypes: [],
  delivery: [],
};

const SORT_OPTIONS = ["Most popular", "Price: Low - High", "Price: High - Low"];
const OFFER_OPTIONS = ["Buy one get one", "Percentage off", "Online", "In-store", "Pick-up"];
const DELIVERY_OPTIONS = ["Express Delivery", "Same-Day Delivery"];

interface Props {
  open: boolean;
  onClose: () => void;
  initial?: FilterState;
  onApply: (state: FilterState) => void;
}

function CheckBox({ checked }: { checked: boolean }) {
  return (
    <div
      className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
      style={
        checked
          ? { background: "hsl(var(--primary))", border: "1.5px solid hsl(var(--primary))" }
          : { background: "white", border: "1.5px solid #D1D5DB" }
      }
    >
      {checked && (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}

export default function FilterSortSheet({ open, onClose, initial, onApply }: Props) {
  const [state, setState] = useState<FilterState>(initial ?? DEFAULT_STATE);

  useEffect(() => {
    if (open) setState(initial ?? DEFAULT_STATE);
  }, [open, initial]);

  if (!open) return null;

  const toggleArr = (key: "offerTypes" | "delivery", v: string) =>
    setState((s) => ({
      ...s,
      [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v],
    }));

  const Row = ({
    label,
    checked,
    onClick,
  }: { label: string; checked: boolean; onClick: () => void }) => (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 py-3 text-left border-b border-gray-100"
    >
      <CheckBox checked={checked} />
      <span className="text-[14px] text-gray-800">{label}</span>
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div
        className="relative w-full max-w-md bg-white rounded-t-3xl flex flex-col"
        style={{ maxHeight: "85vh" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div className="w-8" />
          <h2 className="text-[16px] font-bold text-gray-900">Filter & Sort</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X size={16} className="text-gray-600" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 pb-4">
          <p className="text-[12px] text-gray-500 mt-2 mb-1">Sort by</p>
          {SORT_OPTIONS.map((o) => (
            <Row
              key={o}
              label={o}
              checked={state.sortBy === o}
              onClick={() => setState((s) => ({ ...s, sortBy: s.sortBy === o ? "" : o }))}
            />
          ))}

          <p className="text-[12px] text-gray-500 mt-4 mb-1">Offer type</p>
          {OFFER_OPTIONS.map((o) => (
            <Row
              key={o}
              label={o}
              checked={state.offerTypes.includes(o)}
              onClick={() => toggleArr("offerTypes", o)}
            />
          ))}

          <p className="text-[12px] text-gray-500 mt-4 mb-1">Delivery</p>
          {DELIVERY_OPTIONS.map((o) => (
            <Row
              key={o}
              label={o}
              checked={state.delivery.includes(o)}
              onClick={() => toggleArr("delivery", o)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 pt-3 pb-6 border-t border-gray-100 space-y-2">
          <button
            onClick={() => { onApply(state); onClose(); }}
            className="w-full py-3.5 rounded-xl text-white text-[14px] font-bold"
            style={{ background: "hsl(var(--primary))" }}
          >
            Apply Filters
          </button>
          <button
            onClick={() => setState(DEFAULT_STATE)}
            className="w-full py-2 text-[14px] font-semibold text-gray-800"
          >
            Clear Filter
          </button>
        </div>
      </div>
    </div>
  );
}
