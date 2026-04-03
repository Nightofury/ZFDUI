import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useFinance } from "@/context/FinanceContext";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);
}

const cards = [
  { key: "balance" as const, label: "Total Balance", icon: Wallet, colorClass: "bg-gray-500" },
  { key: "income" as const, label: "Total Income", icon: TrendingUp, colorClass: "bg-gray-500" },
  { key: "expenses" as const, label: "Total Expenses", icon: TrendingDown, colorClass: "bg-gray-500" },
] as const;

export default function SummaryCards() {
  const { totals, isLoading } = useFinance();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 rounded-lg skeleton-shimmer" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        const value = totals[c.key];
        return (
          <div
            key={c.key}
            className={`animate-in-delay-${i} rounded-lg p-5 text-primary-foreground ${c.colorClass} transition-transform duration-200 hover:scale-[1.02] hover:shadow-lg`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium opacity-90">{c.label}</span>
              <Icon className="h-5 w-5 opacity-80" />
            </div>
            <p className="text-2xl font-bold tracking-tight animate-count-up">
              {formatCurrency(value)}
            </p>
          </div>
        );
      })}
    </div>
  );
}
