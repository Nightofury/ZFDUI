import React, { createContext, useContext, useReducer, useEffect, useCallback, useState } from "react";
import { Transaction, type Category, type TransactionType } from "@/data/mockData";
import { mockApi } from "@/services/mockApi";

export type Role = "viewer" | "admin";
export type SortField = "date" | "amount";
export type SortOrder = "asc" | "desc";

interface Filters {
  search: string;
  type: TransactionType | "all";
  category: Category | "all";
  dateFrom: string;
  dateTo: string;
  sortField: SortField;
  sortOrder: SortOrder;
}

interface FinanceState {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  isLoading: boolean;
}

type Action =
  | { type: "SET_TRANSACTIONS"; payload: Transaction[] }
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "UPDATE_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: string }
  | { type: "SET_FILTER"; payload: Partial<Filters> }
  | { type: "SET_ROLE"; payload: Role }
  | { type: "SET_LOADING"; payload: boolean };

const defaultFilters: Filters = {
  search: "",
  type: "all",
  category: "all",
  dateFrom: "",
  dateTo: "",
  sortField: "date",
  sortOrder: "desc",
};

const initialState: FinanceState = {
  transactions: [],
  filters: defaultFilters,
  role: "admin",
  isLoading: true,
};

function reducer(state: FinanceState, action: Action): FinanceState {
  switch (action.type) {
    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };
    case "ADD_TRANSACTION":
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

interface FinanceContextValue extends FinanceState {
  dispatch: React.Dispatch<Action>;
  filteredTransactions: Transaction[];
  totals: { balance: number; income: number; expenses: number };
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;
  resetFilters: () => void;
  exportData: (format: "csv" | "json") => void;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [initialized, setInitialized] = useState(false);

  // Load data via mock API
  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      const [txRes, roleRes] = await Promise.all([
        mockApi.getTransactions(),
        mockApi.getRole(),
      ]);
      if (cancelled) return;
      if (txRes.success) dispatch({ type: "SET_TRANSACTIONS", payload: txRes.data });
      if (roleRes.success) dispatch({ type: "SET_ROLE", payload: roleRes.data as Role });
      dispatch({ type: "SET_LOADING", payload: false });
      setInitialized(true);
    }
    fetchData();
    return () => { cancelled = true; };
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!initialized) return;
    localStorage.setItem("finance-transactions", JSON.stringify(state.transactions));
  }, [state.transactions, initialized]);

  useEffect(() => {
    if (!initialized) return;
    localStorage.setItem("finance-role", state.role);
  }, [state.role, initialized]);

  const filteredTransactions = React.useMemo(() => {
    let result = [...state.transactions];
    const { search, type, category, dateFrom, dateTo, sortField, sortOrder } = state.filters;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }
    if (type !== "all") result = result.filter((t) => t.type === type);
    if (category !== "all") result = result.filter((t) => t.category === category);
    if (dateFrom) result = result.filter((t) => t.date >= dateFrom);
    if (dateTo) result = result.filter((t) => t.date <= dateTo);

    result.sort((a, b) => {
      const mul = sortOrder === "asc" ? 1 : -1;
      if (sortField === "date") return mul * a.date.localeCompare(b.date);
      return mul * (a.amount - b.amount);
    });

    return result;
  }, [state.transactions, state.filters]);

  const totals = React.useMemo(() => {
    const income = state.transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expenses = state.transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    return { balance: income - expenses, income, expenses };
  }, [state.transactions]);

  const addTransaction = useCallback(
    (t: Omit<Transaction, "id">) => {
      const newT: Transaction = { ...t, id: Math.random().toString(36).substring(2, 10) };
      dispatch({ type: "ADD_TRANSACTION", payload: newT });
    },
    []
  );

  const updateTransaction = useCallback((t: Transaction) => {
    dispatch({ type: "UPDATE_TRANSACTION", payload: t });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  }, []);

  const resetFilters = useCallback(() => {
    dispatch({ type: "SET_FILTER", payload: defaultFilters });
  }, []);

  const exportData = useCallback(
    (format: "csv" | "json") => {
      const data = filteredTransactions;
      let content: string;
      let mimeType: string;
      let ext: string;

      if (format === "json") {
        content = JSON.stringify(data, null, 2);
        mimeType = "application/json";
        ext = "json";
      } else {
        const headers = "Date,Description,Amount,Category,Type";
        const rows = data.map(
          (t) => `${t.date},"${t.description}",${t.amount},${t.category},${t.type}`
        );
        content = [headers, ...rows].join("\n");
        mimeType = "text/csv";
        ext = "csv";
      }

      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `transactions.${ext}`;
      a.click();
      URL.revokeObjectURL(url);
    },
    [filteredTransactions]
  );

  return (
    <FinanceContext.Provider
      value={{
        ...state,
        dispatch,
        filteredTransactions,
        totals,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        resetFilters,
        exportData,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used within FinanceProvider");
  return ctx;
}
