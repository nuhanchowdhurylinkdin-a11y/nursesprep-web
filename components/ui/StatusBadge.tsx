export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Active: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Trialing: "bg-amber-50 text-amber-600 border-amber-100",
    Inactive: "bg-slate-100 text-slate-500 border-slate-200",
  };
  return (
    <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${map[status] ?? "bg-slate-100 text-slate-500"}`}>
      {status}
    </span>
  );
}