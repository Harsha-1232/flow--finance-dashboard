import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { CAT_COLORS, fmt } from "../data/mockData";

export default function Insights() {
  const { transactions, summary, catExpenses } = useApp();

  const data = useMemo(() => {
    const jun = transactions.filter(t => t.date.startsWith("2024-06") && t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const may = transactions.filter(t => t.date.startsWith("2024-05") && t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const savingRate = summary.income > 0 ? Math.round(((summary.income - summary.expense) / summary.income) * 100) : 0;
    const avgTx = transactions.length ? Math.round(transactions.reduce((s, t) => s + t.amount, 0) / transactions.length) : 0;
    const topCat = catExpenses[0];
    return { jun, may, savingRate, avgTx, topCat, diff: jun - may };
  }, [transactions, summary, catExpenses]);

  const observations = [
    summary.balance >= 0
      ? `You're in the green — ${fmt(summary.balance)} saved overall.`
      : `You're ${fmt(Math.abs(summary.balance))} in the red. Review your expenses.`,
    data.topCat
      ? `"${data.topCat.name}" is your biggest expense category at ${fmt(data.topCat.value)}.`
      : "Add some expense transactions to see spending patterns.",
    data.savingRate >= 20
      ? `Great savings rate of ${data.savingRate}% — above the recommended 20% threshold.`
      : `Your ${data.savingRate}% savings rate is below the 20% recommended level.`,
    data.diff > 0
      ? `Spending rose by ${fmt(data.diff)} in June compared to May.`
      : `Spending dropped by ${fmt(Math.abs(data.diff))} in June vs May — well done!`,
  ];

  const kpiCards = [
    { label: "TOP SPENDING CATEGORY", value: data.topCat?.name || "—", sub: data.topCat ? `${fmt(data.topCat.value)} total` : "no data", color: "#f97316", icon: "🔥" },
    { label: "MONTH-OVER-MONTH",       value: (data.diff > 0 ? "+" : "") + fmt(data.diff), sub: "Jun vs May expenses", color: data.diff > 0 ? "#ef4444" : "#10b981", icon: "📅" },
    { label: "SAVINGS RATE",           value: `${data.savingRate}%`,     sub: "of total income",   color: "#22d3ee",  icon: "💰" },
    { label: "AVG TRANSACTION",        value: fmt(data.avgTx),           sub: `${summary.count} transactions`, color: "#8b5cf6", icon: "📊" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
        {kpiCards.map(c => (
          <div key={c.label} style={{ background: "var(--card)", border: `1px solid var(--border)`, borderLeft: `3px solid ${c.color}`, borderRadius: "14px", padding: "18px 20px" }}>
            <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "8px" }}>{c.icon} {c.label}</div>
            <div style={{ fontSize: "22px", fontWeight: 800, fontFamily: "'Syne', sans-serif", color: c.color, lineHeight: 1 }}>{c.value}</div>
            <div style={{ fontSize: "12px", color: "var(--muted)", marginTop: "4px" }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Category Progress Bars */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "14px", padding: "20px" }}>
        <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "18px" }}>SPENDING BY CATEGORY</div>
        {catExpenses.length === 0 ? (
          <div style={{ color: "var(--muted)", fontSize: "14px", padding: "16px 0" }}>No expense data available.</div>
        ) : catExpenses.map((c, i) => {
          const pct = Math.round((c.value / summary.expense) * 100);
          const color = CAT_COLORS[c.name] || "#6b7280";
          return (
            <div key={c.name} style={{ marginBottom: i < catExpenses.length - 1 ? "16px" : 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                <span style={{ fontSize: "13px", display: "flex", alignItems: "center", gap: "7px" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: color, display: "inline-block" }} />
                  {c.name}
                </span>
                <span style={{ fontSize: "13px", fontWeight: 700, color }}>
                  {fmt(c.value)} <span style={{ color: "var(--muted)", fontWeight: 400 }}>({pct}%)</span>
                </span>
              </div>
              <div style={{ height: "5px", background: "var(--border)", borderRadius: "100px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: pct + "%", background: color, borderRadius: "100px", transition: "width 0.8s ease" }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Observations */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "14px", padding: "20px" }}>
        <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "16px" }}>🧠 AI-STYLE OBSERVATIONS</div>
        {observations.map((obs, i) => (
          <div key={i} style={{ display: "flex", gap: "12px", padding: "12px 0", borderBottom: i < observations.length - 1 ? "1px solid var(--border)" : "none", alignItems: "flex-start" }}>
            <span style={{ color: "var(--accent)", fontSize: "16px", flexShrink: 0, marginTop: "1px" }}>→</span>
            <span style={{ fontSize: "14px", color: "#d1d5db", lineHeight: 1.6 }}>{obs}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
