import { useFinance } from "@/context/FinanceContext";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Moon, Sun, Plus, LayoutDashboard } from "lucide-react";
import type { Role } from "@/context/FinanceContext";

interface Props {
  onAddTransaction?: () => void;
}

export default function DashboardHeader({ onAddTransaction }: Props) {
  const { role, dispatch } = useFinance();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <div className="flex items-center gap-3">
        {/* <div className="h-9 w-9 rounded-lg gradient-primary flex items-center justify-center">
          <LayoutDashboard className="h-5 w-5 text-primary-foreground" />
        </div> */}
        <div>
          <h1 className="text-xl font-bold text-foreground tracking-tight">Finance Dashboard</h1>
          <p className="text-xs text-muted-foreground">Overview of your finances</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Select value={role} onValueChange={(v) => dispatch({ type: "SET_ROLE", payload: v as Role })}>
          <SelectTrigger className="w-[120px] bg-background h-9 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="viewer">Viewer</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="icon" onClick={toggleTheme} className="h-9 w-9">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        {role === "admin" && (
          <Button size="sm" onClick={onAddTransaction} className="gap-1.5 h-9">
            <Plus className="h-4 w-4" /> Add
          </Button>
        )}
      </div>
    </header>
  );
}
