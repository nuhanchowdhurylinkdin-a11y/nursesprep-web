export function MasteryCard({ label, icon, mastery, change, color }: {
  label: string; icon: string; mastery: number; change: number; color: string;
}) {
  const positive = change >= 0;
  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xl">{icon}</span>
        <span className={`text-xs font-bold ${positive ? "text-emerald-500" : "text-red-500"}`}>
          {positive ? "+" : ""}{change}%
        </span>
      </div>
      <p className="text-sm font-bold text-slate-800 mb-1">{label}</p>
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-1">
        <div className="h-full rounded-full" style={{ width: `${mastery}%`, backgroundColor: color }} />
      </div>
      <p className="text-[10px] text-slate-400">{mastery}% Mastery Level</p>
    </div>
  );
}