import { useFinance } from "@/context/FinanceContext";
import { TrendingUp, TrendingDown, AlertCircle, Lightbulb } from "lucide-react";
import React from "react";

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);
}

export default function InsightsPanel() {
  const { transactions } = useFinance();

  const insights = React.useMemo(() => {
    const result: { icon: React.ReactNode; text: string; color: string }[] = [];

    // Highest spending category
    const expenseMap = new Map<string, number>();
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => expenseMap.set(t.category, (expenseMap.get(t.category) || 0) + t.amount));

    const sorted = Array.from(expenseMap.entries()).sort((a, b) => b[1] - a[1]);
    if (sorted.length > 0) {
      result.push({
        icon: <AlertCircle className="h-4 w-4" />,
        text: `Highest spending: ${sorted[0][0]} at ${formatCurrency(sorted[0][1])}`,
        color: "text-warning",
      });
    }

    // Monthly comparison
    const marchExpenses = transactions
      .filter((t) => t.type === "expense" && t.date.startsWith("2024-03"))
      .reduce((s, t) => s + t.amount, 0);
    const febExpenses = transactions
      .filter((t) => t.type === "expense" && t.date.startsWith("2024-02"))
      .reduce((s, t) => s + t.amount, 0);

    if (febExpenses > 0) {
      const change = ((marchExpenses - febExpenses) / febExpenses) * 100;
      const increased = change > 0;
      result.push({
        icon: increased ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />,
        text: `Expenses ${increased ? "increased" : "decreased"} by ${Math.abs(change).toFixed(0)}% vs last month`,
        color: increased ? "text-expense" : "text-income",
      });
    }

    // Food insight
    const marchFood = transactions
      .filter((t) => t.type === "expense" && t.category === "Food" && t.date.startsWith("2024-03"))
      .reduce((s, t) => s + t.amount, 0);
    const febFood = transactions
      .filter((t) => t.type === "expense" && t.category === "Food" && t.date.startsWith("2024-02"))
      .reduce((s, t) => s + t.amount, 0);

    if (febFood > 0 && marchFood > 0) {
      const foodChange = ((marchFood - febFood) / febFood) * 100;
      if (Math.abs(foodChange) > 5) {
        result.push({
          icon: <Lightbulb className="h-4 w-4" />,
          text: `Food expenses ${foodChange > 0 ? "increased" : "decreased"} by ${Math.abs(foodChange).toFixed(0)}% this month`,
          color: "text-primary",
        });
      }
    }

    // Income insight
    const marchIncome = transactions
      .filter((t) => t.type === "income" && t.date.startsWith("2024-03"))
      .reduce((s, t) => s + t.amount, 0);

    if (marchIncome > 0 && marchExpenses > 0) {
      const savingsRate = ((marchIncome - marchExpenses) / marchIncome) * 100;
      result.push({
        icon: <TrendingUp className="h-4 w-4" />,
        text: `Savings rate: ${savingsRate.toFixed(0)}% of income`,
        color: savingsRate > 20 ? "text-income" : "text-warning",
      });
    }

    return result;
  }, [transactions]);

  if (insights.length === 0) return null;

  return (
    <div className="glass-card rounded-lg p-5 animate-in-delay-3">
      <h3 className="text-sm font-semibold text-foreground mb-3">Insights</h3>
      <div className="space-y-3">
        {insights.map((insight, i) => (
          <div key={i} className="flex items-start gap-3 group">
            <div className={`mt-0.5 ${insight.color} transition-transform group-hover:scale-110`}>
              {insight.icon}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{insight.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
