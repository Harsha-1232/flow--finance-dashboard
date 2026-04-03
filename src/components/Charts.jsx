import { CAT_COLORS, MONTHLY_DATA, fmt } from "../data/mockData";
import { useApp } from "../context/AppContext";

// ── Bar Chart (Monthly Income vs Expenses) ────────────────────────────────────
export function BarChart() {
  const data = MONTHLY_DATA;
  const max = Math.max(...data.map(d => Math.max(d.income, d.expense)));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "16px", marginBottom: "12px" }}>
        {[["#22d3ee","Income"],["#f97316","Expenses"]].map(([c,l]) => (
          <span key={l} style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "11px", color: "var(--muted)" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: c, display: "inline-block" }} />
            {l}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "120px" }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", height: "100%" }}>
            <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end", gap: "3px" }}>
              <div
                title={`Income: ${fmt(d.income)}`}
                style={{ flex: 1, background: "linear-gradient(to top, #22d3ee, #06b6d4)", borderRadius: "3px 3px 0 0", height: `${(d.income / max) * 100}%`, transition: "height 0.6s ease", cursor: "pointer", minHeight: "4px" }}
              />
              <div
                title={`Expense: ${fmt(d.expense)}`}
                style={{ flex: 1, background: "linear-gradient(to top, #f97316, #fb923c)", borderRadius: "3px 3px 0 0", height: `${(d.expense / max) * 100}%`, transition: "height 0.6s ease", cursor: "pointer", minHeight: "4px" }}
              />
            </div>
            <span style={{ fontSize: "10px", color: "var(--muted)", fontWeight: 600 }}>{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Donut Chart (Category Breakdown) ─────────────────────────────────────────
export function DonutChart() {
  const { catExpenses } = useApp();

  if (!catExpenses.length) {
    return <div style={{ color: "var(--muted)", fontSize: "14px", padding: "20px 0" }}>No expense data yet.</div>;
  }

  const total = catExpenses.reduce((s, d) => s + d.value, 0);
  let cumulative = 0;
  const r = 54, cx = 64, cy = 64;

  const arc = (pct) => {
    const angle = pct * 2 * Math.PI - Math.PI / 2;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const segments = catExpenses.map(d => {
    const pct = d.value / total;
    const start = cumulative;
    cumulative += pct;
    return { ...d, pct, start };
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
      <svg width="128" height="128" viewBox="0 0 128 128" style={{ flexShrink: 0 }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border)" strokeWidth="22" />
        {segments.map((seg, i) => {
          const [sx, sy] = arc(seg.start);
          const [ex, ey] = arc(seg.start + seg.pct);
          const large = seg.pct > 0.5 ? 1 : 0;
          return (
            <path
              key={i}
              d={`M ${cx} ${cy} L ${sx} ${sy} A ${r} ${r} 0 ${large} 1 ${ex} ${ey} Z`}
              fill={CAT_COLORS[seg.name] || "#6b7280"}
              opacity="0.85"
              stroke="var(--card)"
              strokeWidth="1"
            >
              <title>{seg.name}: {fmt(seg.value)}</title>
            </path>
          );
        })}
        <circle cx={cx} cy={cy} r={r - 11} fill="var(--card)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="800" fontFamily="Syne,sans-serif">
          {fmt(total)}
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="var(--muted)" fontSize="8">
          TOTAL
        </text>
      </svg>

      <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1, minWidth: "120px" }}>
        {segments.slice(0, 6).map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: CAT_COLORS[s.name] || "#6b7280", flexShrink: 0 }} />
            <span style={{ fontSize: "11px", color: "var(--muted)", flex: 1 }}>{s.name}</span>
            <span style={{ fontSize: "11px", color: "var(--text)", fontWeight: 700 }}>{Math.round(s.pct * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Trend Line (Net Savings) ──────────────────────────────────────────────────
export function TrendLine() {
  const data = MONTHLY_DATA;
  const vals = data.map(d => d.income - d.expense);
  const min = Math.min(...vals), max = Math.max(...vals);
  const range = max - min || 1;
  const w = 280, h = 60, pad = 12;

  const pts = vals.map((v, i) => {
    const x = pad + (i / (vals.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    return [x, y];
  });

  const polyline = pts.map(p => p.join(",")).join(" ");
  const fillPts  = `${pad},${h - pad} ${polyline} ${w - pad},${h - pad}`;

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ display: "block" }}>
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#22d3ee" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0"    />
        </linearGradient>
      </defs>
      <polygon points={fillPts} fill="url(#trendFill)" />
      <polyline points={polyline} fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="#22d3ee" stroke="var(--card)" strokeWidth="1.5">
          <title>{data[i].month}: {fmt(vals[i])}</title>
        </circle>
      ))}
    </svg>
  );
}
