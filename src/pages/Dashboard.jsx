import { useApp } from "../context/AppContext";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import Insights from "../components/Insights";
import { BarChart, DonutChart, TrendLine } from "../components/Charts";
import { MONTHLY_DATA, fmt } from "../data/mockData";

export default function Dashboard() {
  const { activeTab, summary } = useApp();

  return (
    <main style={{ flex: 1, padding: "24px", maxWidth: "1200px", width: "100%", margin: "0 auto", boxSizing: "border-box" }}>

      {/* ── OVERVIEW ──────────────────────────────────────────────────────── */}
      {activeTab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

          {/* Summary Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
            <SummaryCard label="TOTAL BALANCE"  value={summary.balance} color={summary.balance >= 0 ? "#22d3ee" : "#ef4444"} icon="◈" subtitle="Income minus expenses" />
            <SummaryCard label="TOTAL INCOME"   value={summary.income}  color="#10b981" icon="↑" subtitle="All income sources" />
            <SummaryCard label="TOTAL EXPENSES" value={summary.expense} color="#f97316" icon="↓" subtitle="All outgoings" />
            <SummaryCard label="TRANSACTIONS"   value={summary.count}   color="#8b5cf6" icon="#" raw subtitle="Total records" />
          </div>

          {/* Charts Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>

            {/* Trend Line */}
            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "14px", padding: "20px" }}>
              <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "8px" }}>NET SAVINGS TREND</div>
              <div style={{ marginBottom: "10px" }}>
                <span style={{ fontSize: "20px", fontWeight: 800, color: "var(--accent)", fontFamily: "'Syne', sans-serif" }}>
                  {fmt(MONTHLY_DATA[MONTHLY_DATA.length - 1].income - MONTHLY_DATA[MONTHLY_DATA.length - 1].expense)}
                </span>
                <span style={{ fontSize: "12px", color: "var(--muted)", marginLeft: "8px" }}>Jun 2024</span>
              </div>
              <TrendLine />
            </div>

            {/* Donut */}
            <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "14px", padding: "20px" }}>
              <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "14px" }}>SPENDING BREAKDOWN</div>
              <DonutChart />
            </div>
          </div>

          {/* Bar Chart */}
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "14px", padding: "20px" }}>
            <div style={{ fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "14px" }}>MONTHLY INCOME VS EXPENSES</div>
            <BarChart />
          </div>
        </div>
      )}

      {/* ── TRANSACTIONS ──────────────────────────────────────────────────── */}
      {activeTab === "transactions" && <TransactionTable />}

      {/* ── INSIGHTS ──────────────────────────────────────────────────────── */}
      {activeTab === "insights" && <Insights />}

    </main>
  );
}
