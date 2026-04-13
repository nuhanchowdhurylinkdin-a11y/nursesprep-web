export default function MiniSparkline({
  data,
  color,
}: {
  data: number[];
  color: string;
}) {
  const W = 200;
  const H = 100;

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const pts = data.map((v, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * W : W / 2,
    y: H - ((v - min) / range) * (H - 10) - 5,
  }));

  const linePts = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPts = [
    `0,${H}`,
    ...pts.map((p) => `${p.x},${p.y}`),
    `${W},${H}`,
  ].join(" ");

  const weeks = ["W1", "W2", "W3", "W4"];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${W} ${H + 20}`}
        className="w-full h-20 sm:h-24 md:h-28 lg:h-32"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`sg-${color}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Area */}
        <polygon points={areaPts} fill={`url(#sg-${color})`} />

        {/* Line */}
        <polyline
          points={linePts}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Labels */}
        {weeks.map((w, i) => (
          <text
            key={w}
            x={(i / 3) * W}
            y={H + 16}
            textAnchor="middle"
            fontSize="9"
            fill="#cbd5e1"
          >
            {w}
          </text>
        ))}
      </svg>
    </div>
  );
}