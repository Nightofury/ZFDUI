export type TransactionType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Food"
  | "Transport"
  | "Shopping"
  | "Entertainment"
  | "Bills"
  | "Healthcare"
  | "Education"
  | "Travel"
  | "Other";

export const CATEGORIES: Category[] = [
  "Salary", "Freelance", "Investment", "Food", "Transport",
  "Shopping", "Entertainment", "Bills", "Healthcare", "Education", "Travel", "Other",
];

export const INCOME_CATEGORIES: Category[] = ["Salary", "Freelance", "Investment"];
export const EXPENSE_CATEGORIES: Category[] = ["Food", "Transport", "Shopping", "Entertainment", "Bills", "Healthcare", "Education", "Travel", "Other"];

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

const generateId = () => Math.random().toString(36).substring(2, 10);

export const mockTransactions: Transaction[] = [
  { id: generateId(), date: "2026-03-01", description: "Monthly Salary", amount: 85000, category: "Salary", type: "income" },
  { id: generateId(), date: "2026-03-02", description: "Grocery Store", amount: 2450, category: "Food", type: "expense" },
  { id: generateId(), date: "2026-03-03", description: "Uber Ride", amount: 380, category: "Transport", type: "expense" },
  { id: generateId(), date: "2026-03-04", description: "Netflix Subscription", amount: 649, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2026-03-05", description: "Freelance Project", amount: 25000, category: "Freelance", type: "income" },
  { id: generateId(), date: "2026-03-06", description: "Electric Bill", amount: 3200, category: "Bills", type: "expense" },
  { id: generateId(), date: "2026-03-07", description: "Amazon Purchase", amount: 1899, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2026-03-08", description: "Restaurant Dinner", amount: 1450, category: "Food", type: "expense" },
  { id: generateId(), date: "2026-03-09", description: "Petrol", amount: 2800, category: "Transport", type: "expense" },
  { id: generateId(), date: "2026-03-10", description: "Stock Dividends", amount: 8500, category: "Investment", type: "income" },
  { id: generateId(), date: "2026-03-11", description: "Gym Membership", amount: 1500, category: "Healthcare", type: "expense" },
  { id: generateId(), date: "2026-03-12", description: "Online Course", amount: 999, category: "Education", type: "expense" },
  { id: generateId(), date: "2026-03-13", description: "Coffee Shop", amount: 250, category: "Food", type: "expense" },
  { id: generateId(), date: "2026-03-14", description: "Phone Bill", amount: 599, category: "Bills", type: "expense" },
  { id: generateId(), date: "2026-03-15", description: "Freelance Bonus", amount: 12000, category: "Freelance", type: "income" },
  { id: generateId(), date: "2026-03-16", description: "Movie Tickets", amount: 750, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2026-03-17", description: "Supermarket", amount: 3200, category: "Food", type: "expense" },
  { id: generateId(), date: "2026-03-18", description: "Clothing Store", amount: 4500, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2026-03-19", description: "Doctor Visit", amount: 1200, category: "Healthcare", type: "expense" },
  { id: generateId(), date: "2026-03-20", description: "Internet Bill", amount: 999, category: "Bills", type: "expense" },
  { id: generateId(), date: "2026-03-21", description: "Weekend Trip", amount: 8500, category: "Travel", type: "expense" },
  { id: generateId(), date: "2026-03-22", description: "Auto Rickshaw", amount: 350, category: "Transport", type: "expense" },
  { id: generateId(), date: "2026-03-23", description: "Book Purchase", amount: 450, category: "Education", type: "expense" },
  { id: generateId(), date: "2026-03-24", description: "Spotify", amount: 119, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2026-03-25", description: "Lunch", amount: 320, category: "Food", type: "expense" },

  // February data for comparison
  { id: generateId(), date: "2026-02-01", description: "Monthly Salary", amount: 85000, category: "Salary", type: "income" },
  { id: generateId(), date: "2026-02-05", description: "Grocery Store", amount: 2800, category: "Food", type: "expense" },
  { id: generateId(), date: "2026-02-08", description: "Electric Bill", amount: 2900, category: "Bills", type: "expense" },
  { id: generateId(), date: "2026-02-10", description: "Freelance Work", amount: 18000, category: "Freelance", type: "income" },
  { id: generateId(), date: "2026-02-12", description: "Shopping Mall", amount: 5500, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2026-02-14", description: "Valentine Dinner", amount: 2200, category: "Food", type: "expense" },
  { id: generateId(), date: "2026-02-18", description: "Petrol", amount: 2500, category: "Transport", type: "expense" },
  { id: generateId(), date: "2026-02-20", description: "Stock Dividends", amount: 6500, category: "Investment", type: "income" },
  { id: generateId(), date: "2026-02-22", description: "Concert Tickets", amount: 3500, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2026-02-25", description: "Phone Bill", amount: 599, category: "Bills", type: "expense" },
  { id: generateId(), date: "2026-02-28", description: "Gym", amount: 1500, category: "Healthcare", type: "expense" },
];

export const monthlyTrendData = [
  { month: "Sep", income: 92000, expenses: 54000, balance: 38000 },
  { month: "Oct", income: 96000, expenses: 61000, balance: 35000 },
  { month: "Nov", income: 103000, expenses: 52000, balance: 51000 },
  { month: "Dec", income: 118000, expenses: 71000, balance: 47000 },
  { month: "Jan", income: 90000, expenses: 59000, balance: 31000 },
  { month: "Feb", income: 109500, expenses: 65000, balance: 44500 },
  { month: "Mar", income: 130500, expenses: 76000, balance: 54500 },
];
