export function TypeBadge({ type }: { type: string }) {
  const map: Record<string, string> = {
    Mock: "bg-blue-50 text-blue-600 border-blue-100",
    Quiz: "bg-purple-50 text-purple-600 border-purple-100",
    Module: "bg-rose-50 text-rose-500 border-rose-100",
    Practice: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${map[type] ?? "bg-slate-50 text-slate-500 border-slate-100"}`}>
      {type}
    </span>
  );
}