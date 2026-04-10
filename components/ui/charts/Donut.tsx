export default function Donut({ pct, color }: { pct: number; color: string }) {
  const r = 42; const c = 2 * Math.PI * r; const off = c - (Math.min(pct, 100) / 100) * c;
  return (
    <svg viewBox="0 0 100 100" className="w-28 h-28 shrink-0">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#e2e8f0" strokeWidth="10" />
      <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
        strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round" transform="rotate(-90 50 50)" />
      <text x="50" y="56" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1e293b">{pct}%</text>
    </svg>
  );
}