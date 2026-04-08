export function WeaknessBar({ label, pct, color }: { label: string; pct: number; color: string }) {
  return (
   <div className="space-y-3"> 
        <div className="flex items-center justify-between">
            <div className="text-xs text-slate-600 font-medium w-28 shrink-0 truncate">{label}</div>
            <div className="text-xs font-bold shrink-0" style={{ color }}>{pct}%</div>
        </div>
        <div className="flex items-center gap-3">
               <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
            </div>
        </div>
    </div>

  );
}