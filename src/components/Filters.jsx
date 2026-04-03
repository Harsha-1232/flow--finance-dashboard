import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";

export default function Filters({ showExport = false }) {
  const {
    search, setSearch,
    filterType, setFilterType,
    filterCat, setFilterCat,
    isAdmin,
    filteredTransactions,
  } = useApp();

  const exportCSV = () => {
    const rows = [
      ["Date", "Description", "Category", "Type", "Amount"],
      ...filteredTransactions.map(t => [t.date, t.desc, t.category, t.type, t.amount]),
    ];
    const csv = rows.map(r => r.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", marginBottom: "16px" }}>

      {/* Search */}
      <input
        placeholder="Search transactions…"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          flex: "1",
          minWidth: "200px",
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "9px 14px",
          color: "var(--text)",
          fontSize: "14px",
          outline: "none",
        }}
      />

      {/* Type filter buttons */}
      <div style={{ display: "flex", gap: "6px" }}>
        {["all", "income", "expense"].map(t => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            style={{
              padding: "7px 14px",
              borderRadius: "7px",
              border: `1px solid ${filterType === t ? "var(--accent)" : "var(--border)"}`,
              background: filterType === t ? "rgba(34,211,238,0.1)" : "transparent",
              color: filterType === t ? "var(--accent)" : "var(--muted)",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "capitalize",
              transition: "all 0.15s",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Category dropdown */}
      <select
        value={filterCat}
        onChange={e => setFilterCat(e.target.value)}
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "8px 12px",
          color: "var(--text)",
          fontSize: "13px",
          outline: "none",
          minWidth: "140px",
        }}
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>

      {/* CSV export */}
      {showExport && (
        <button
          onClick={exportCSV}
          title="Export filtered transactions as CSV"
          style={{
            padding: "8px 14px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "transparent",
            color: "var(--muted)",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          ↓ CSV
        </button>
      )}
    </div>
  );
}
