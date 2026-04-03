import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { monthlyTrendData } from "@/data/mockData";

export default function BalanceChart() {
  return (
    <div className="glass-card rounded-lg p-5 animate-in-delay-1">
      <h3 className="text-sm font-semibold text-foreground mb-4">Balance Trend</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={monthlyTrendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
            <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                color: "hsl(var(--foreground))",
              }}
              formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, undefined]}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="income"
              stroke="hsl(var(--income))"
              strokeWidth={2}
              dot={{ r: 4, fill: "hsl(var(--income))" }}
              animationDuration={1200}
              name="Income"
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="hsl(var(--expense))"
              strokeWidth={2}
              dot={{ r: 4, fill: "hsl(var(--expense))" }}
              animationDuration={1200}
              animationBegin={300}
              name="Expenses"
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="hsl(var(--primary))"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "hsl(var(--primary))" }}
              animationDuration={1200}
              animationBegin={600}
              name="Balance"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
