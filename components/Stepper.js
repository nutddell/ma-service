"use client";

export default function Stepper({ steps, current }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
      {steps.map((step, i) => {
        const state = i === current ? "current" : i < current ? "done" : "upcoming";
        return (
          <div key={step} className="flex shrink-0 items-center gap-1.5">
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition ${
                state === "current"
                  ? "bg-brand-600 text-white"
                  : state === "done"
                  ? "bg-brand-100 text-brand-700"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {state === "done" ? "✓" : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 w-4 rounded ${state === "done" ? "bg-brand-300" : "bg-slate-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
