import { fmt } from "../data/mockData";

export default function SummaryCard({ label, value, color, icon, raw = false, subtitle }) {
  return (
    <div style={{
      background: "var(--card)",
      border: `1px solid var(--border)`,
      borderTop: `2px solid ${color}50`,
      borderRadius: "14px",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${color}15`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";    e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em" }}>{label}</span>
        <span style={{ fontSize: "18px", opacity: 0.6 }}>{icon}</span>
      </div>
      <div style={{ fontSize: "26px", fontWeight: 800, fontFamily: "'Syne', sans-serif", color, letterSpacing: "-0.02em", lineHeight: 1 }}>
        {raw ? value : fmt(value)}
      </div>
      {subtitle && (
        <div style={{ fontSize: "12px", color: "var(--muted)", marginTop: "2px" }}>{subtitle}</div>
      )}
    </div>
  );
}
