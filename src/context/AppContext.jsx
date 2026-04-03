import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import { INITIAL_TRANSACTIONS } from "../data/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ── Persisted transactions
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("flow_transactions");
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  // ── Role
  const [role, setRole] = useState(() => localStorage.getItem("flow_role") || "admin");

  // ── Filters
  const [search,     setSearch]     = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat,  setFilterCat]  = useState("all");
  const [sortBy,     setSortBy]     = useState("date");
  const [sortDir,    setSortDir]    = useState("desc");

  // ── Active tab
  const [activeTab, setActiveTab] = useState("overview");

  // ── Persist to localStorage
  useEffect(() => {
    try { localStorage.setItem("flow_transactions", JSON.stringify(transactions)); } catch {}
  }, [transactions]);

  useEffect(() => {
    try { localStorage.setItem("flow_role", role); } catch {}
  }, [role]);

  // ── Derived: summary
  const summary = useMemo(() => {
    const income  = transactions.filter(t => t.type === "income") .reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense, count: transactions.length };
  }, [transactions]);

  // ── Derived: category breakdown
  const catExpenses = useMemo(() => {
    const map = {};
    transactions
      .filter(t => t.type === "expense")
      .forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // ── Derived: filtered & sorted transactions
  const filteredTransactions = useMemo(() => {
    let out = [...transactions];
    if (filterType !== "all") out = out.filter(t => t.type === filterType);
    if (filterCat  !== "all") out = out.filter(t => t.category === filterCat);
    if (search) {
      const q = search.toLowerCase();
      out = out.filter(t =>
        t.desc.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    out.sort((a, b) => {
      const va = sortBy === "amount" ? a.amount : a[sortBy];
      const vb = sortBy === "amount" ? b.amount : b[sortBy];
      return sortDir === "asc" ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
    });
    return out;
  }, [transactions, filterType, filterCat, search, sortBy, sortDir]);

  // ── CRUD
  const addTransaction = useCallback((tx) => {
    setTransactions(prev => [{ ...tx, id: Date.now() }, ...prev]);
  }, []);

  const updateTransaction = useCallback((tx) => {
    setTransactions(prev => prev.map(t => t.id === tx.id ? tx : t));
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const resetData = useCallback(() => {
    setTransactions(INITIAL_TRANSACTIONS);
  }, []);

  // ── Sort toggle helper
  const toggleSort = useCallback((col) => {
    setSortBy(prev => {
      if (prev === col) { setSortDir(d => d === "asc" ? "desc" : "asc"); return col; }
      setSortDir("desc");
      return col;
    });
  }, []);

  return (
    <AppContext.Provider value={{
      // state
      transactions, role, search, filterType, filterCat, sortBy, sortDir, activeTab,
      // derived
      summary, catExpenses, filteredTransactions,
      // setters
      setRole, setSearch, setFilterType, setFilterCat, setActiveTab, toggleSort,
      // crud
      addTransaction, updateTransaction, deleteTransaction, resetData,
      // helpers
      isAdmin: role === "admin",
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
