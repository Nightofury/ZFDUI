import { useFinance } from "@/context/FinanceContext";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, X, ArrowUpDown, Download } from "lucide-react";
import { CATEGORIES } from "@/data/mockData";

export default function FiltersBar() {
  const { filters, dispatch, resetFilters, exportData } = useFinance();

  const setFilter = (f: Record<string, string>) =>
    dispatch({ type: "SET_FILTER", payload: f as any });

  const hasFilters =
    filters.search || filters.type !== "all" || filters.category !== "all" || filters.dateFrom || filters.dateTo;

  return (
    <div className="glass-card rounded-lg p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilter({ search: e.target.value })}
            className="pl-9 bg-background"
          />
        </div>

        <Select value={filters.type} onValueChange={(v) => setFilter({ type: v })}>
          <SelectTrigger className="w-[130px] bg-background">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filters.category} onValueChange={(v) => setFilter({ category: v })}>
          <SelectTrigger className="w-[150px] bg-background">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => setFilter({ dateFrom: e.target.value })}
          className="w-[140px] bg-background"
          placeholder="From"
        />
        <Input
          type="date"
          value={filters.dateTo}
          onChange={(e) => setFilter({ dateTo: e.target.value })}
          className="w-[140px] bg-background"
          placeholder="To"
        />

        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setFilter({
              sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
            })
          }
          className="gap-1.5"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          {filters.sortField === "date" ? "Date" : "Amount"}
        </Button>

        <Select value={filters.sortField} onValueChange={(v) => setFilter({ sortField: v })}>
          <SelectTrigger className="w-[110px] bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">By Date</SelectItem>
            <SelectItem value="amount">By Amount</SelectItem>
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="gap-1.5 text-muted-foreground">
            <X className="h-3.5 w-3.5" /> Clear
          </Button>
        )}
      </div>

      <div className="flex gap-2 justify-end">
        <Button variant="outline" size="sm" onClick={() => exportData("csv")} className="gap-1.5">
          <Download className="h-3.5 w-3.5" /> CSV
        </Button>
        <Button variant="outline" size="sm" onClick={() => exportData("json")} className="gap-1.5">
          <Download className="h-3.5 w-3.5" /> JSON
        </Button>
      </div>
    </div>
  );
}
