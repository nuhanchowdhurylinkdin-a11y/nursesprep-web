import { ChevronDown } from "lucide-react";

export function Dropdown({ className ="flex", label, value, options, onChange }: {
  className?: string, label: string; value: string; options: string[]; onChange: (v: string) => void;
}) {
  return (
    <div className={`${className} items-center gap-2 `}>
      <span className="text-xs md:text-sm font-semibold text-[#4C669A] ">{label}:</span>
      <div className="relative top-1">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none text-xs md:text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-1.5 pr-7 focus:outline-none focus:border-blue-400 transition-all cursor-pointer"
        >
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>
    </div>
  );
}
