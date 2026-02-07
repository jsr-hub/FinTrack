import { useState } from "react";
import Navigation from "@/components/Navigation";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface Transaction {
  id: number;
  bank: string;
  merchant: string;
  amount: number;
  type: "credit" | "debit";
  date: string;
  category: string;
}

const mockTransactions: Transaction[] = [
  {
    id: 1,
    bank: "HDFC Bank",
    merchant: "Amazon Purchase",
    amount: 4500,
    type: "debit",
    date: "2024-01-15",
    category: "Shopping",
  },
  {
    id: 2,
    bank: "ICICI Bank",
    merchant: "Salary Deposit",
    amount: 75000,
    type: "credit",
    date: "2024-01-10",
    category: "Income",
  },
  {
    id: 3,
    bank: "Axis Bank",
    merchant: "Electricity Bill",
    amount: 3200,
    type: "debit",
    date: "2024-01-08",
    category: "Utilities",
  },
  {
    id: 4,
    bank: "HDFC Bank",
    merchant: "Grocery Store",
    amount: 2100,
    type: "debit",
    date: "2024-01-05",
    category: "Food",
  },
  {
    id: 5,
    bank: "ICICI Bank",
    merchant: "Freelance Payment",
    amount: 15000,
    type: "credit",
    date: "2024-01-01",
    category: "Income",
  },
  {
    id: 6,
    bank: "HDFC Bank",
    merchant: "Restaurant",
    amount: 850,
    type: "debit",
    date: "2024-01-03",
    category: "Food",
  },
  {
    id: 7,
    bank: "Axis Bank",
    merchant: "Water Bill",
    amount: 500,
    type: "debit",
    date: "2024-01-02",
    category: "Utilities",
  },
];

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<"month" | "quarter" | "year">(
    "month"
  );

  // Category breakdown for expenses
  const categoryData = mockTransactions
    .filter((t) => t.type === "debit")
    .reduce(
      (acc, transaction) => {
        const existing = acc.find((item) => item.name === transaction.category);
        if (existing) {
          existing.value += transaction.amount;
          existing.count += 1;
        } else {
          acc.push({
            name: transaction.category,
            value: transaction.amount,
            count: 1,
          });
        }
        return acc;
      },
      [] as Array<{ name: string; value: number; count: number }>
    );

  // Monthly trend data
  const monthlyTrend = [
    { month: "Nov", income: 90000, expenses: 25000 },
    { month: "Dec", income: 125000, expenses: 32000 },
    { month: "Jan", income: 90000, expenses: 9800 },
  ];

  // Bank-wise breakdown
  const bankData = mockTransactions
    .filter((t) => t.type === "debit")
    .reduce(
      (acc, transaction) => {
        const existing = acc.find((item) => item.name === transaction.bank);
        if (existing) {
          existing.value += transaction.amount;
        } else {
          acc.push({
            name: transaction.bank,
            value: transaction.amount,
          });
        }
        return acc;
      },
      [] as Array<{ name: string; value: number }>
    );

  const COLORS = [
    "#0ea5e9", // primary
    "#10b981", // success
    "#f59e0b", // warning
    "#ef4444", // destructive
    "#8b5cf6", // purple
    "#ec4899", // pink
  ];

  const totalIncome = mockTransactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = mockTransactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : "0";

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header with gradient */}
        <div className="mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/5 rounded-3xl blur-3xl -z-10" />
          <div className="relative">
            <h1 className="mb-2 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Financial Analytics
            </h1>
            <p className="text-muted-foreground text-lg font-500">
              Analyze your spending patterns and financial health
            </p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-10">
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-success/15 via-success/10 to-transparent border border-success/20 hover:border-success/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Total Income</p>
              <p className="text-3xl font-800 text-success mb-2">
                ₹{totalIncome.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground font-500">
                {mockTransactions.filter((t) => t.type === "credit").length} deposits
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-destructive/15 via-destructive/10 to-transparent border border-destructive/20 hover:border-destructive/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Total Expenses</p>
              <p className="text-3xl font-800 text-destructive mb-2">
                ₹{totalExpenses.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground font-500">
                {mockTransactions.filter((t) => t.type === "debit").length} withdrawals
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-primary/15 via-primary/10 to-transparent border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Net Savings</p>
              <p className="text-3xl font-800 text-primary mb-2">
                ₹{(totalIncome - totalExpenses).toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground font-500">
                {((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1)}% of income
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-secondary/15 via-secondary/10 to-transparent border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Savings Rate</p>
              <p className="text-3xl font-800 text-secondary mb-2">{savingsRate}%</p>
              <p className="text-xs text-muted-foreground font-500">
                Healthy target: 20%+
              </p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* Spending by Category */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
            <h2 className="mb-6 text-2xl font-700">Spending by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ₹${(value / 1000).toFixed(0)}K`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => `₹${value.toLocaleString()}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Spending by Bank */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
            <h2 className="mb-6 text-2xl font-700">Spending by Bank</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bankData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                  stroke="hsl(var(--muted-foreground))"
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  stroke="hsl(var(--muted-foreground))"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                  formatter={(value) => `₹${value.toLocaleString()}`}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Income vs Expenses Trend */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-lg mb-10">
          <h2 className="mb-6 text-2xl font-700">Income vs Expenses Trend</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="month"
                stroke="hsl(var(--muted-foreground))"
                tick={{ fontSize: 12 }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                }}
                formatter={(value) => `₹${value.toLocaleString()}`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                stroke="hsl(var(--success))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--success))", r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="hsl(var(--destructive))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--destructive))", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown Table */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
          <h2 className="mb-6 text-2xl font-700">Category Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-600 text-muted-foreground">
                    Category
                  </th>
                  <th className="text-right py-3 px-4 font-600 text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-right py-3 px-4 font-600 text-muted-foreground">
                    Transactions
                  </th>
                  <th className="text-right py-3 px-4 font-600 text-muted-foreground">
                    % of Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {categoryData.map((category, index) => (
                  <tr
                    key={category.name}
                    className="border-b border-border/50 hover:bg-background/50 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor:
                              COLORS[index % COLORS.length],
                          }}
                        />
                        {category.name}
                      </div>
                    </td>
                    <td className="text-right py-3 px-4 font-600">
                      ₹{category.value.toLocaleString()}
                    </td>
                    <td className="text-right py-3 px-4">
                      {category.count}
                    </td>
                    <td className="text-right py-3 px-4">
                      {((category.value / totalExpenses) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
