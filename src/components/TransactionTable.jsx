import { useState } from "react";
import { useApp } from "../context/AppContext";
import { CAT_COLORS, CATEGORIES, fmtD } from "../data/mockData";
import Filters from "./Filters";

// ── Add / Edit Modal ──────────────────────────────────────────────────────────
function TxModal({ tx, isNew, onClose, onSave }) {
  const blank = { date: new Date().toISOString().slice(0, 10), desc: "", category: "Food", amount: "", type: "expense" };
  const [form, setForm] = useState(tx || blank);
  const [error, setError] = useState("");

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = () => {
    if (!form.desc.trim())           { setError("Description is required.");   return; }
    if (!form.amount || isNaN(+form.amount) || +form.amount <= 0)
                                     { setError("Enter a valid amount.");       return; }
    onSave({ ...form, amount: parseFloat(form.amount), id: tx?.id || Date.now() });
  };

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "rgba(0,0,0,0.65)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, backdropFilter: "blur(5px)",
    }}>
      <div style={{
        background: "var(--surface)", border: "1px solid var(--border)",
        borderRadius: "16px", padding: "28px", width: "380px", maxWidth: "92vw",
        boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "22px" }}>
          <h3 style={{ margin: 0, fontSize: "15px", fontFamily: "'Syne', sans-serif", color: "var(--text)", letterSpacing: "0.04em" }}>
            {isNew ? "ADD TRANSACTION" : "EDIT TRANSACTION"}
          </h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: "22px", lineHeight: 1, padding: 0 }}>×</button>
        </div>

        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "9px 12px", color: "#ef4444", fontSize: "13px", marginBottom: "14px" }}>
            {error}
          </div>
        )}

        {[
          { label: "DESCRIPTION", key: "desc",   type: "text"   },
          { label: "DATE",        key: "date",   type: "date"   },
          { label: "AMOUNT (₹)",  key: "amount", type: "number" },
        ].map(f => (
          <div key={f.key} style={{ marginBottom: "14px" }}>
            <label style={{ display: "block", fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.08em", marginBottom: "5px" }}>{f.label}</label>
            <input
              type={f.type} value={form[f.key]}
              onChange={e => { set(f.key, e.target.value); setError(""); }}
              style={{ width: "100%", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "8px", padding: "9px 12px", color: "var(--text)", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
            />
          </div>
        ))}

        <div style={{ marginBottom: "14px" }}>
          <label style={{ display: "block", fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.08em", marginBottom: "5px" }}>CATEGORY</label>
          <select value={form.category} onChange={e => set("category", e.target.value)}
            style={{ width: "100%", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "8px", padding: "9px 12px", color: "var(--text)", fontSize: "14px", outline: "none" }}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", fontSize: "11px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.08em", marginBottom: "5px" }}>TYPE</label>
          <div style={{ display: "flex", gap: "8px" }}>
            {["income", "expense"].map(t => (
              <button key={t} onClick={() => set("type", t)} style={{
                flex: 1, padding: "9px", borderRadius: "8px",
                border: `1px solid ${form.type === t ? (t === "income" ? "#22d3ee" : "#f97316") : "var(--border)"}`,
                background: form.type === t ? (t === "income" ? "rgba(34,211,238,0.1)" : "rgba(249,115,22,0.1)") : "transparent",
                color: form.type === t ? (t === "income" ? "#22d3ee" : "#f97316") : "var(--muted)",
                cursor: "pointer", fontSize: "13px", fontWeight: 700, textTransform: "capitalize",
                transition: "all 0.15s",
              }}>{t}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={onClose} style={{ flex: 1, padding: "11px", borderRadius: "8px", border: "1px solid var(--border)", background: "transparent", color: "var(--muted)", cursor: "pointer", fontSize: "14px" }}>
            Cancel
          </button>
          <button onClick={handleSave} style={{ flex: 1, padding: "11px", borderRadius: "8px", border: "none", background: "linear-gradient(135deg, #22d3ee, #06b6d4)", color: "#0d1117", cursor: "pointer", fontSize: "14px", fontWeight: 800 }}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Table ────────────────────────────────────────────────────────────────
export default function TransactionTable() {
  const { filteredTransactions, isAdmin, addTransaction, updateTransaction, deleteTransaction, sortBy, sortDir, toggleSort } = useApp();
  const [modal, setModal] = useState(null); // null | "new" | {tx object}

  const handleSave = (tx) => {
    if (modal === "new") addTransaction(tx);
    else updateTransaction(tx);
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction?")) deleteTransaction(id);
  };

  const SortIcon = ({ col }) =>
    sortBy === col ? <span style={{ marginLeft: "3px", opacity: 0.7 }}>{sortDir === "asc" ? "↑" : "↓"}</span> : null;

  return (
    <>
      {modal && (
        <TxModal
          tx={modal === "new" ? null : modal}
          isNew={modal === "new"}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}

      {/* Toolbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap", marginBottom: "4px" }}>
        <Filters showExport />
        {isAdmin && (
          <button
            onClick={() => setModal("new")}
            style={{ padding: "9px 20px", borderRadius: "8px", border: "none", background: "var(--accent)", color: "#0d1117", cursor: "pointer", fontSize: "13px", fontWeight: 800, whiteSpace: "nowrap", flexShrink: 0 }}
          >
            + Add Transaction
          </button>
        )}
      </div>

      {/* Table Card */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "14px", overflow: "hidden" }}>
        {filteredTransactions.length === 0 ? (
          <div style={{ padding: "56px", textAlign: "center", color: "var(--muted)" }}>
            <div style={{ fontSize: "36px", marginBottom: "10px" }}>🔍</div>
            <div style={{ fontSize: "15px", fontWeight: 600 }}>No transactions match your filters</div>
            <div style={{ fontSize: "13px", marginTop: "6px" }}>Try adjusting the search or category filter</div>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ background: "var(--surface)" }}>
                  {[["date","DATE"],["desc","DESCRIPTION"],["category","CATEGORY"],["type","TYPE"],["amount","AMOUNT"]].map(([k, l]) => (
                    <th
                      key={k}
                      onClick={() => toggleSort(k)}
                      style={{ padding: "11px 14px", textAlign: "left", fontSize: "10px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", borderBottom: "1px solid var(--border)", cursor: "pointer", whiteSpace: "nowrap", userSelect: "none" }}
                    >
                      {l}<SortIcon col={k} />
                    </th>
                  ))}
                  {isAdmin && <th style={{ padding: "11px 14px", fontSize: "10px", color: "var(--muted)", fontWeight: 700, letterSpacing: "0.1em", borderBottom: "1px solid var(--border)" }}>ACTIONS</th>}
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(t => (
                  <tr
                    key={t.id}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--surface)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    style={{ transition: "background 0.12s" }}
                  >
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)", color: "var(--muted)", fontSize: "12px", whiteSpace: "nowrap" }}>{t.date}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)", maxWidth: "200px" }}>{t.desc}</td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px" }}>
                        <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: CAT_COLORS[t.category] || "#6b7280", flexShrink: 0 }} />
                        {t.category}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)" }}>
                      <span style={{
                        padding: "3px 10px", borderRadius: "100px", fontSize: "10px", fontWeight: 800, letterSpacing: "0.06em",
                        background: t.type === "income" ? "rgba(16,185,129,0.12)" : "rgba(249,115,22,0.12)",
                        color: t.type === "income" ? "#10b981" : "#f97316",
                      }}>
                        {t.type}
                      </span>
                    </td>
                    <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)", fontWeight: 700, fontFamily: "'Syne', sans-serif", color: t.type === "income" ? "#10b981" : "#f97316", whiteSpace: "nowrap" }}>
                      {t.type === "income" ? "+" : "−"}{fmtD(t.amount)}
                    </td>
                    {isAdmin && (
                      <td style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)" }}>
                        <div style={{ display: "flex", gap: "6px" }}>
                          <button onClick={() => setModal(t)} style={{ padding: "4px 10px", borderRadius: "5px", border: "1px solid var(--border)", background: "transparent", color: "var(--muted)", cursor: "pointer", fontSize: "11px", fontWeight: 600 }}>Edit</button>
                          <button onClick={() => handleDelete(t.id)} style={{ padding: "4px 10px", borderRadius: "5px", border: "1px solid rgba(239,68,68,0.3)", background: "transparent", color: "#ef4444", cursor: "pointer", fontSize: "11px", fontWeight: 600 }}>Del</button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", color: "var(--muted)", fontSize: "12px" }}>
          <span>{filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""}</span>
          <span>
            Net:{" "}
            <strong style={{ color: "var(--text)" }}>
              {fmtD(filteredTransactions.reduce((s, t) => t.type === "income" ? s + t.amount : s - t.amount, 0))}
            </strong>
          </span>
        </div>
      </div>
    </>
  );
}
