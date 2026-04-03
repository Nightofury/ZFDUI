import { useFinance } from "@/context/FinanceContext";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, FileX } from "lucide-react";
import { Transaction } from "@/data/mockData";

interface Props {
  onEdit?: (t: Transaction) => void;
}

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);
}

export default function TransactionsTable({ onEdit }: Props) {
  const { filteredTransactions, role, deleteTransaction, isLoading } = useFinance();

  if (isLoading) {
    return (
      <div className="glass-card rounded-lg p-5 space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 rounded skeleton-shimmer" />
        ))}
      </div>
    );
  }

  if (filteredTransactions.length === 0) {
    return (
      <div className="glass-card rounded-lg p-12 flex flex-col items-center justify-center text-center">
        <FileX className="h-12 w-12 text-muted-foreground/40 mb-3" />
        <p className="text-muted-foreground font-medium">No transactions found</p>
        <p className="text-muted-foreground/60 text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Date</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Description</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Type</TableHead>
              <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
              {role === "admin" && (
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.map((t) => (
              <TableRow key={t.id} className="transition-colors duration-150 group">
                <TableCell className="text-sm text-muted-foreground">{new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</TableCell>
                <TableCell className="font-medium text-sm">{t.description}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="text-xs font-normal">{t.category}</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    className={`text-xs font-medium ${
                      t.type === "income"
                        ? "bg-income/10 text-income border-income/20"
                        : "bg-expense/10 text-expense border-expense/20"
                    }`}
                    variant="outline"
                  >
                    {t.type === "income" ? "Income" : "Expense"}
                  </Badge>
                </TableCell>
                <TableCell className={`text-right font-semibold text-sm ${t.type === "income" ? "text-income" : "text-expense"}`}>
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </TableCell>
                {role === "admin" && (
                  <TableCell className="text-right">
                    <div className="flex gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit?.(t)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteTransaction(t.id)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
