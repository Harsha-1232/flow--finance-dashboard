import { AppProvider, useApp } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import RoleSwitcher from "./components/RoleSwitcher";

// ── Header ────────────────────────────────────────────────────────────────────
function Header() {
  const { activeTab, setActiveTab } = useApp();
  const tabs = ["overview", "transactions", "insights"];

  return (
    <header style={{
      background: "var(--surface)",
      borderBottom: "1px solid var(--border)",
      padding: "0 24px",
      display: "flex",
      alignItems: "center",
      height: "60px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      gap: "16px",
    }}>
      {/* Logo */}
      <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "20px", fontWeight: 800, color: "var(--text)", letterSpacing: "0.05em", marginRight: "auto" }}>
        Finance <span style={{ color: "var(--accent)" }}>Dashboard</span>
      </span>

      {/* Navigation */}
      <nav style={{ display: "flex", gap: "2px", background: "var(--card)", borderRadius: "10px", padding: "4px" }}>
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            style={{
              padding: "7px 16px",
              borderRadius: "7px",
              border: "none",
              background: activeTab === t ? "var(--accent)" : "transparent",
              color: activeTab === t ? "#0d1117" : "var(--muted)",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: activeTab === t ? 800 : 500,
              transition: "all 0.18s",
              letterSpacing: "0.01em",
              textTransform: "capitalize",
            }}
          >
            {t}
          </button>
        ))}
      </nav>

      {/* Role Switcher */}
      <RoleSwitcher />
    </header>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AppProvider>
      {/* Global CSS variables */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:      #0d1117;
          --surface: #161b27;
          --card:    #1a1f2e;
          --border:  #1e2535;
          --text:    #f0f4f8;
          --muted:   #6b7280;
          --accent:  #22d3ee;
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', 'Segoe UI', sans-serif;
          min-height: 100vh;
        }

        input, select, button { font-family: inherit; }

        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.5); }
        select option { background: #1a1f2e; }

        /* Scrollbar */
        ::-webkit-scrollbar       { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
      `}</style>

      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "var(--bg)" }}>
        <Header />
        <Dashboard />
      </div>
    </AppProvider>
  );
}
