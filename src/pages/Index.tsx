import { useState } from "react";
import { FinanceProvider } from "@/context/FinanceContext";
import { ThemeProvider } from "@/context/ThemeContext";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import SummaryCards from "@/components/dashboard/SummaryCards";
import BalanceChart from "@/components/dashboard/BalanceChart";
import SpendingPieChart from "@/components/dashboard/SpendingPieChart";
import FiltersBar from "@/components/dashboard/FiltersBar";
import TransactionsTable from "@/components/dashboard/TransactionsTable";
import TransactionModal from "@/components/dashboard/TransactionModal";
import InsightsPanel from "@/components/dashboard/InsightsPanel";
import { Transaction } from "@/data/mockData";

function DashboardContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editTransaction, setEditTransaction] = useState<Transaction | null>(null);

  const handleAdd = () => {
    setEditTransaction(null);
    setModalOpen(true);
  };

  const handleEdit = (t: Transaction) => {
    setEditTransaction(t);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <DashboardHeader onAddTransaction={handleAdd} />

        <div className="space-y-6">
          <SummaryCards />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <BalanceChart />
            </div>
            <div className="flex flex-col gap-6">
              <SpendingPieChart />
              <InsightsPanel />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground mb-3">Transactions</h2>
            <FiltersBar />
          </div>

          <TransactionsTable onEdit={handleEdit} />
        </div>
      </div>

      <TransactionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        editTransaction={editTransaction}
      />
    </div>
  );
}

export default function Index() {
  return (
    <ThemeProvider>
      <FinanceProvider>
        <DashboardContent />
      </FinanceProvider>
    </ThemeProvider>
  );
}
