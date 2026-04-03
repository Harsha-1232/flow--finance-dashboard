import { useApp } from "../context/AppContext";

export default function RoleSwitcher() {
  const { role, setRole } = useApp();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <span style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 600 }}>Role:</span>

      {/* Badge showing current role */}
      <span style={{
        fontSize: "11px",
        fontWeight: 800,
        padding: "3px 10px",
        borderRadius: "100px",
        background: role === "admin" ? "rgba(34,211,238,0.12)" : "rgba(139,92,246,0.12)",
        color: role === "admin" ? "var(--accent)" : "#8b5cf6",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}>
        {role}
      </span>

      <select
        value={role}
        onChange={e => setRole(e.target.value)}
        aria-label="Switch role"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "6px 12px",
          color: "var(--text)",
          fontSize: "13px",
          cursor: "pointer",
          outline: "none",
        }}
      >
        <option value="admin">Admin</option>
        <option value="viewer">Viewer</option>
      </select>
    </div>
  );
}
