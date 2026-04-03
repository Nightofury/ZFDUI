import { Transaction, mockTransactions } from "@/data/mockData";

const DELAY_MS = 800;

function delay(ms: number = DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export const mockApi = {
  async getTransactions(): Promise<ApiResponse<Transaction[]>> {
    await delay();
    const stored = localStorage.getItem("finance-transactions");
    const data = stored ? JSON.parse(stored) : mockTransactions;
    return { data, success: true };
  },

  async addTransaction(transaction: Omit<Transaction, "id">): Promise<ApiResponse<Transaction>> {
    await delay(400);
    const newTransaction: Transaction = { ...transaction, id: generateId() };
    return { data: newTransaction, success: true, message: "Transaction added successfully" };
  },

  async updateTransaction(transaction: Transaction): Promise<ApiResponse<Transaction>> {
    await delay(400);
    return { data: transaction, success: true, message: "Transaction updated successfully" };
  },

  async deleteTransaction(id: string): Promise<ApiResponse<{ id: string }>> {
    await delay(300);
    return { data: { id }, success: true, message: "Transaction deleted successfully" };
  },

  async getRole(): Promise<ApiResponse<string>> {
    await delay(200);
    const role = localStorage.getItem("finance-role") || "admin";
    return { data: role, success: true };
  },
};
