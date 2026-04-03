export const CATEGORIES = [
  "Food", "Transport", "Housing", "Health",
  "Shopping", "Entertainment", "Utilities",
  "Freelance", "Salary", "Investment",
];

export const CAT_COLORS = {
  Food:          "#f97316",
  Transport:     "#3b82f6",
  Housing:       "#8b5cf6",
  Health:        "#10b981",
  Shopping:      "#ec4899",
  Entertainment: "#f59e0b",
  Utilities:     "#06b6d4",
  Freelance:     "#84cc16",
  Salary:        "#22d3ee",
  Investment:    "#a78bfa",
};

export const INITIAL_TRANSACTIONS = [
  { id: 1,  date: "2024-06-01", desc: "Monthly Salary",     category: "Salary",        amount: 5800, type: "income"  },
  { id: 2,  date: "2024-06-02", desc: "Rent Payment",       category: "Housing",       amount: 1500, type: "expense" },
  { id: 3,  date: "2024-06-03", desc: "Grocery Store",      category: "Food",          amount: 180,  type: "expense" },
  { id: 4,  date: "2024-06-05", desc: "Freelance Project",  category: "Freelance",     amount: 1200, type: "income"  },
  { id: 5,  date: "2024-06-07", desc: "Uber Rides",         category: "Transport",     amount: 65,   type: "expense" },
  { id: 6,  date: "2024-06-08", desc: "Netflix",            category: "Entertainment", amount: 18,   type: "expense" },
  { id: 7,  date: "2024-06-09", desc: "Electricity Bill",   category: "Utilities",     amount: 95,   type: "expense" },
  { id: 8,  date: "2024-06-11", desc: "Restaurant Dinner",  category: "Food",          amount: 120,  type: "expense" },
  { id: 9,  date: "2024-06-12", desc: "Amazon Shopping",    category: "Shopping",      amount: 230,  type: "expense" },
  { id: 10, date: "2024-06-14", desc: "Gym Membership",     category: "Health",        amount: 50,   type: "expense" },
  { id: 11, date: "2024-06-15", desc: "ETF Investment",     category: "Investment",    amount: 600,  type: "expense" },
  { id: 12, date: "2024-06-17", desc: "Coffee Shops",       category: "Food",          amount: 45,   type: "expense" },
  { id: 13, date: "2024-06-18", desc: "Bus Pass",           category: "Transport",     amount: 30,   type: "expense" },
  { id: 14, date: "2024-06-20", desc: "Pharmacy",           category: "Health",        amount: 40,   type: "expense" },
  { id: 15, date: "2024-06-22", desc: "Spotify Premium",    category: "Entertainment", amount: 12,   type: "expense" },
  { id: 16, date: "2024-06-23", desc: "Freelance Bonus",    category: "Freelance",     amount: 400,  type: "income"  },
  { id: 17, date: "2024-06-25", desc: "Internet Bill",      category: "Utilities",     amount: 60,   type: "expense" },
  { id: 18, date: "2024-06-26", desc: "Clothing Store",     category: "Shopping",      amount: 180,  type: "expense" },
  { id: 19, date: "2024-06-28", desc: "Movie Tickets",      category: "Entertainment", amount: 35,   type: "expense" },
  { id: 20, date: "2024-06-30", desc: "Dividend Income",    category: "Investment",    amount: 150,  type: "income"  },
  { id: 21, date: "2024-05-01", desc: "Monthly Salary",     category: "Salary",        amount: 5800, type: "income"  },
  { id: 22, date: "2024-05-02", desc: "Rent Payment",       category: "Housing",       amount: 1500, type: "expense" },
  { id: 23, date: "2024-05-05", desc: "Grocery Store",      category: "Food",          amount: 210,  type: "expense" },
  { id: 24, date: "2024-05-07", desc: "Medical Checkup",    category: "Health",        amount: 90,   type: "expense" },
  { id: 25, date: "2024-05-10", desc: "Freelance Project",  category: "Freelance",     amount: 800,  type: "income"  },
  { id: 26, date: "2024-05-14", desc: "Electricity Bill",   category: "Utilities",     amount: 88,   type: "expense" },
  { id: 27, date: "2024-05-16", desc: "Online Shopping",    category: "Shopping",      amount: 150,  type: "expense" },
  { id: 28, date: "2024-05-18", desc: "Transport Card",     category: "Transport",     amount: 40,   type: "expense" },
  { id: 29, date: "2024-05-22", desc: "Concert Tickets",    category: "Entertainment", amount: 80,   type: "expense" },
  { id: 30, date: "2024-05-28", desc: "Investment Returns", category: "Investment",    amount: 200,  type: "income"  },
];

export const MONTHLY_DATA = [
  { month: "Jan", income: 6200, expense: 3100 },
  { month: "Feb", income: 5900, expense: 3400 },
  { month: "Mar", income: 6800, expense: 2900 },
  { month: "Apr", income: 6100, expense: 3600 },
  { month: "May", income: 6800, expense: 3158 },
  { month: "Jun", income: 7550, expense: 3480 },
];

export const fmt  = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const fmtD = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);
