export function SelectField({ label, value, options, onChange, accentColor }: {
  label: string; value: string; options: (string | { label: string, value: string })[];
  onChange: (v: string) => void; accentColor?: string;
}) {
  return (
    <div>
      <label className={`block text-xs font-semibold mb-1.5 text-[#4C669A]`}>{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer"
        >
          {options.map((o) => {
            const optLabel = typeof o === "string" ? o : o.label;
            const optValue = typeof o === "string" ? o : o.value;
            return <option key={optValue} value={optValue}>{optLabel}</option>;
          })}
        </select>
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}