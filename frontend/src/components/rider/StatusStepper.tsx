interface StatusStepperProps {
  steps: string[];
  activeIndex: number;
}

export default function StatusStepper({ steps, activeIndex }: StatusStepperProps) {
  return (
    <div className="space-y-5">
      {steps.map((step, index) => {
        const completed = index <= activeIndex;
        return (
          <div key={step} className="flex items-center gap-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-full border ${completed ? "border-emerald-400 bg-emerald-400/15 text-emerald-300" : "border-slate-800 text-slate-500"}`}>
              {index + 1}
            </div>
            <div>
              <p className={`text-sm font-semibold ${completed ? "text-white" : "text-slate-400"}`}>{step}</p>
              {index < steps.length - 1 ? <div className="mt-2 h-0.5 w-full bg-slate-800" /> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
