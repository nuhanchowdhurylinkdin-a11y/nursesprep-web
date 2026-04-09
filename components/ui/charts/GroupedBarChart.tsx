export function GroupedBarChart({ LPN_RN_DATA }: { LPN_RN_DATA: { month: string; rn: number; lpn: number }[] }) {
  const W = 600;
  const H = 140;
  const barW = 14;
  const gap = 6;
  const groupW = barW * 2 + gap;
  const groupGap = (W - LPN_RN_DATA.length * groupW) / (LPN_RN_DATA.length + 1);

  return (
    <svg viewBox={`0 0 ${W} ${H + 30}`} className="w-full" preserveAspectRatio="xMidYMid meet">
      {/* Gridlines */}
      {[25, 50, 75, 100].map((pct) => {
        const y = H - (pct / 100) * (H - 10);
        return <line key={pct} x1="0" y1={y} x2={W} y2={y} stroke="#f1f5f9" strokeWidth="1" />;
      })}

      {LPN_RN_DATA.map(({ month, rn, lpn }, i) => {
        const x = groupGap + i * (groupW + groupGap);
        const rnH = (rn / 100) * (H - 10);
        const lpnH = (lpn / 100) * (H - 10);
        return (
          <g key={month}>
            {/* RN bar */}
            <rect x={x} y={H - rnH} width={barW} height={rnH} rx="3" fill="#2563eb" />
            {/* LPN bar */}
            <rect x={x + barW + gap} y={H - lpnH} width={barW} height={lpnH} rx="3" fill="#94a3b8" />
            {/* Month label */}
            <text x={x + barW + gap / 2} y={H + 18} textAnchor="middle" fontSize="8.5" fill="#94a3b8">{month}</text>
          </g>
        );
      })}
    </svg>
  );
}