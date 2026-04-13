import { RevenueTrend } from "@/types/admin/AdminSubscriptionTypes";

// ─── Dual-line SVG chart ──────────────────────────────────────────────────────
interface RevenueTrendChartProps {
  data: RevenueTrend[];
  showAnnual: boolean;
  showMonthly: boolean;
}

export default function RevenueTrendChart({
  data,
  showAnnual,
  showMonthly,
}: RevenueTrendChartProps) {
  const W = 600;
  const H = 240;
  const MARGIN = { top: 20, right: 30, bottom: 40, left: 50 };
  const graphW = W - MARGIN.left - MARGIN.right;
  const graphH = H - MARGIN.top - MARGIN.bottom;

  const LABELS = data.map((d) => d.month);
  const annualValues = data.map((d) => d.annual_revenue);
  const monthlyValues = data.map((d) => d.monthly_revenue);

  // Calculate max based on visible series
  const visibleValues = [
    ...(showAnnual ? annualValues : []),
    ...(showMonthly ? monthlyValues : []),
  ];
  const maxValue = Math.max(...visibleValues, 10);

  function buildPath(values: number[]) {
    const pts = values.map((v, i) => ({
      x: data.length > 1 ? MARGIN.left + (i / (data.length - 1)) * graphW : MARGIN.left + graphW / 2,
      y: data.length > 1 ? MARGIN.top + graphH - (v / maxValue) * graphH : MARGIN.top + graphH / 2,
    }));
    return {
      pts,
      line: pts.map((p) => `${p.x},${p.y}`).join(" "),
      area: [
        `${MARGIN.left},${MARGIN.top + graphH}`,
        ...pts.map((p) => `${p.x},${p.y}`),
        `${MARGIN.left + (data.length > 1 ? graphW : graphW / 2)},${MARGIN.top + graphH}`,
      ].join(" "),
    };
  }

  const annual = buildPath(annualValues);
  const monthly = buildPath(monthlyValues);

  const yLinesCount = 5;
  const yLines = Array.from({ length: yLinesCount + 1 }, (_, i) =>
    Math.round((maxValue / yLinesCount) * i)
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="annualGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="monthlyGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Grid Lines and Y-Axis Labels */}
      {yLines.map((v, i) => {
        const y = MARGIN.top + graphH - (v / maxValue) * graphH;
        return (
          <g key={i}>
            <line
              x1={MARGIN.left}
              y1={y}
              x2={MARGIN.left + graphW}
              y2={y}
              stroke="#f1f5f9"
              strokeWidth="1"
            />
            <text
              x={MARGIN.left - 12}
              y={y + 4}
              textAnchor="end"
              fontSize="10"
              fontWeight="500"
              fill="#94a3b8"
            >
              ${v > 999 ? (v / 1000).toFixed(1) + "k" : v}
            </text>
          </g>
        );
      })}

      {/* Monthly area + line */}
      {showMonthly && (
        <>
          <polygon points={monthly.area} fill="url(#monthlyGrad)" className="transition-all duration-300" />
          <polyline
            points={monthly.line}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />
        </>
      )}

      {/* Annual area + line */}
      {showAnnual && (
        <>
          <polygon points={annual.area} fill="url(#annualGrad)" className="transition-all duration-300" />
          <polyline
            points={annual.line}
            fill="none"
            stroke="#2563eb"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />
          {/* Annual Data Points */}
          {annual.pts.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="4"
              fill="#2563eb"
              stroke="white"
              strokeWidth="2"
              className="drop-shadow-sm transition-all duration-300"
            />
          ))}
        </>
      )}

      {/* X-Axis Labels (Months) */}
      {LABELS.map((l, i) => (
        <text
          key={l}
          x={MARGIN.left + (i / (LABELS.length - 1)) * graphW}
          y={MARGIN.top + graphH + 25}
          textAnchor="middle"
          fontSize="10"
          fontWeight="500"
          fill="#94a3b8"
        >
          {l}
        </text>
      ))}
    </svg>
  );
}