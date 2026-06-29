import { useRef } from "react";

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function OTPInput({ value, onChange }: OTPInputProps) {
  const inputs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  const handleChange = (index: number, nextValue: string) => {
    const sanitized = nextValue.replace(/[^0-9]/g, "").slice(0, 1);
    const digits = value.split("");
    digits[index] = sanitized;
    onChange(digits.join(""));
    if (sanitized && index < inputs.length - 1) {
      inputs[index + 1].current?.focus();
    }
  };

  return (
    <div className="grid grid-cols-4 gap-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <input
          key={index}
          ref={inputs[index]}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[index] || ""}
          onChange={(event) => handleChange(index, event.target.value)}
          className="h-16 w-full rounded-3xl border border-slate-700 bg-slate-900 text-center text-2xl font-bold text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
        />
      ))}
    </div>
  );
}
