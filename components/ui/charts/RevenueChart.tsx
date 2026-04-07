import { RevenueOverTimePoint } from "@/types/admin/AdminDashboardTypes";
import { Loader2 } from "lucide-react";

interface RevenueChartProps {
  data: RevenueOverTimePoint[];
  isLoading: boolean;
}

export function RevenueChart({ data, isLoading }: RevenueChartProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-44">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-44 text-slate-400 text-sm">
        No data available for this range.
      </div>
    );
  }

  const W = 500;
  const H = 160;
  const vals = data.map((d) => d.revenue);
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const range = (max - min) || 1;

  const pts = data.map((d, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * W : W / 2,
    y: data.length > 1 ? H - ((d.revenue - min) / range) * (H - 40) - 20 : H / 2,
  }));

  const linePts = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPts = [`0,${H}`, ...pts.map((p) => `${p.x},${p.y}`), `${W},${H}`].join(" ");

  const xLabels = data
    .map((d, i) => ({ label: d.label, x: pts[i].x }))
    .filter((_, i) => {
       if (data.length <= 8) return true;
       return i % Math.ceil(data.length / 6) === 0 || i === data.length - 1;
    });

  const yLines = [25, 50, 75, 100];

  return (
    <svg viewBox={`0 -10 ${W + 10} ${H + 40}`} className="w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="revGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      {yLines.map((y) => (
        <line key={y} x1="0" y1={H - ((y) / 100) * (H - 20) - 10} x2={W} y2={H - ((y) / 100) * (H - 20) - 10}
          stroke="#f1f5f9" strokeWidth="1" />
      ))}
      <polygon points={areaPts} fill="url(#revGrad)" />
      <polyline points={linePts} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#2563eb" stroke="white" strokeWidth="2" />
      ))}
     {xLabels.map(({ label, x }, i) => {
  let anchor: "start" | "middle" | "end" = "middle";

  if (i === 0) anchor = "start";
  else if (i === xLabels.length - 1) anchor = "end";

  return (
    <text
      key={label + i}
      x={x}
      y={H + 30}
      textAnchor={anchor}
      fontSize="10"
      fill="#94a3b8"
    >
      {label}
    </text>
  );
})}
    </svg>
  );
}