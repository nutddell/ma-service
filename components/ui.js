"use client";

export function TextField({ label, hint, ...props }) {
  return (
    <label className="block">
      {label && <span className="field-label">{label}</span>}
      <input className="field-input" {...props} />
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export function TextArea({ label, hint, ...props }) {
  return (
    <label className="block">
      {label && <span className="field-label">{label}</span>}
      <textarea className="field-input min-h-[110px] resize-y" {...props} />
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

// Single-select rendered as tappable chips — friendlier than <select> on mobile.
export function ChipSelect({ label, value, onChange, options, columns = 2 }) {
  return (
    <div>
      {label && <span className="field-label">{label}</span>}
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              type="button"
              key={opt.value}
              onClick={() => onChange(active ? "" : opt.value)}
              className={`chip-option ${active ? "chip-option-active" : ""}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Multi-select chip group (array of values).
export function ChipMultiSelect({ label, values = [], onChange, options, columns = 2 }) {
  const toggle = (v) => {
    if (values.includes(v)) onChange(values.filter((x) => x !== v));
    else onChange([...values, v]);
  };
  return (
    <div>
      {label && <span className="field-label">{label}</span>}
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {options.map((opt) => {
          const active = values.includes(opt.value);
          return (
            <button
              type="button"
              key={opt.value}
              onClick={() => toggle(opt.value)}
              className={`chip-option ${active ? "chip-option-active" : ""}`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ToggleField({ label, checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium shadow-sm transition ${
        checked
          ? "border-brand-600 bg-brand-50 text-brand-800"
          : "border-slate-300 bg-white text-slate-600"
      }`}
    >
      <span>{label}</span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-brand-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}

export function SectionCard({ title, description, children }) {
  return (
    <div className="card space-y-4">
      <div>
        <h2 className="section-title">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function FieldRow({ children, columns = 2 }) {
  return (
    <div
      className="grid gap-3"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {children}
    </div>
  );
}
