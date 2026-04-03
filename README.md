# Finance Dashboard

A clean, dark-themed personal finance dashboard built with **React + Vite**. Tracks income, expenses, spending patterns, and supports role-based UI (Admin / Viewer).

**Live Demo:** _[Add your Vercel/Netlify URL here after deployment]_

---

## Screenshots

### Overview
![Overview](./Screenshots/01-overview.png)

### Transactions
![Transactions](./Screenshots/02-transactions.png)

### Add Transaction (Admin)
![Add Transaction](./Screenshots/03-add-transaction.png)

### Insights
![Insights](./Screenshots/04-insights.png)

### Viewer Role
![Viewer Role](./Screenshots/05-viewer-role.png)

---

## Project Structure
```
src/
 ├── components/
 │    ├── SummaryCard.jsx       # Reusable KPI card
 │    ├── TransactionTable.jsx  # Table + Add/Edit/Delete modal
 │    ├── Filters.jsx           # Search, type filter, category filter, CSV export
 │    ├── RoleSwitcher.jsx      # Admin / Viewer role toggle
 │    ├── Insights.jsx          # KPI cards, progress bars, observations
 │    └── Charts.jsx            # BarChart, DonutChart, TrendLine (pure SVG)
 │
 ├── context/
 │    └── AppContext.jsx        # Global state via React Context
 │
 ├── data/
 │    └── mockData.js           # 30 sample transactions + monthly data
 │
 ├── pages/
 │    └── Dashboard.jsx         # Assembles the 3 tabs
 │
 ├── App.jsx                    # Root layout + Header + CSS variables
 └── main.jsx                   # React entry point
```

---

## Features

### Dashboard Overview
- 4 summary cards: Total Balance, Income, Expenses, Transaction count
- Net savings trend line (SVG)
- Spending breakdown donut chart (SVG)
- Monthly income vs expenses bar chart (SVG)

### Transactions
- Searchable, filterable table (by type and category)
- Sortable columns (click any header)
- Add / Edit / Delete (Admin only)
- CSV export of filtered results
- Footer showing count and net total

### Role-Based UI
| Feature            | Admin | Viewer |
|--------------------|-------|--------|
| View all data      | ✅    | ✅     |
| Add transaction    | ✅    | ❌     |
| Edit transaction   | ✅    | ❌     |
| Delete transaction | ✅    | ❌     |

Switch roles using the dropdown in the top-right header. Role is persisted in `localStorage`.

### Insights
- Top spending category
- Month-over-month expense comparison
- Savings rate percentage
- Average transaction value
- Category spending progress bars
- 4 data-driven observations

### State Management
All application state lives in `AppContext.jsx`:
- `transactions` — persisted to `localStorage`
- `role` — persisted to `localStorage`
- `search`, `filterType`, `filterCat` — filter state
- `sortBy`, `sortDir` — sort state
- `activeTab` — navigation state
- Derived: `summary`, `catExpenses`, `filteredTransactions` via `useMemo`

---

## Tech Stack

| Tool          | Purpose                    |
|---------------|----------------------------|
| React 18      | UI framework               |
| Vite 5        | Build tool & dev server    |
| React Context | State management           |
| Custom SVG    | Charts (no chart library)  |
| localStorage  | Data persistence           |
| Google Fonts  | Syne + DM Sans typography  |

---

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Install & Run
```bash
git clone https://github.com/Harsha-1232/Flow-Finance-Dashboard.git
cd flow-finance-dashboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
```

---

## Deployment (Vercel)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy** — done!

---

## Design Decisions

- **No UI library** — inline CSS with CSS variables keeps the bundle small and avoids design system lock-in
- **No chart library** — all charts are hand-written SVG, demonstrating understanding of coordinate math and data visualization
- **Context over Redux** — React Context + `useMemo` handles the state cleanly without Redux boilerplate
- **CSS variables** for the design system (`--bg`, `--card`, `--accent`) making future theming trivial
- **localStorage** for persistence — transactions and role survive page refresh with no backend needed