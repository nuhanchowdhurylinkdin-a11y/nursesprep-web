export function StatCard({ label, value, change, positive, iconBg, icon, isProgress, progress }: {
  label: string; value: string; change: string | null; positive: boolean | null;
  iconBg: string; icon: string; isProgress?: boolean; progress?: number;
}) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4 flex flex-col gap-2 min-w-0">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider truncate">{label}</p>
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-base shrink-0 ${iconBg}`}>
          {icon}
        </div>
      </div>

      <p className="text-2xl font-bold text-slate-800 truncate">{value}</p>

      {isProgress && progress !== undefined && (
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {change && (
        <p className={`text-[11px] font-medium flex items-center gap-1 flex-wrap
          ${positive === true ? "text-emerald-500" : positive === false ? "text-red-500" : "text-slate-400"}`}>
          {positive === true && "↑"}
          {positive === false && "↓"}
          {change}
        </p>
      )}
    </div>
  );
}