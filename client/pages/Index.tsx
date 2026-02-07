import { ArrowDown, ArrowUp, TrendingUp, Target, CreditCard } from "lucide-react";
import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

// Mock data for demonstration
const mockTransactions = [
  {
    id: 1,
    bank: "HDFC Bank",
    merchant: "Amazon Purchase",
    amount: 4500,
    type: "debit" as const,
    date: "2024-01-15",
    category: "Shopping",
  },
  {
    id: 2,
    bank: "ICICI Bank",
    merchant: "Salary Deposit",
    amount: 75000,
    type: "credit" as const,
    date: "2024-01-10",
    category: "Income",
  },
  {
    id: 3,
    bank: "Axis Bank",
    merchant: "Electricity Bill",
    amount: 3200,
    type: "debit" as const,
    date: "2024-01-08",
    category: "Utilities",
  },
  {
    id: 4,
    bank: "HDFC Bank",
    merchant: "Grocery Store",
    amount: 2100,
    type: "debit" as const,
    date: "2024-01-05",
    category: "Food",
  },
  {
    id: 5,
    bank: "ICICI Bank",
    merchant: "Freelance Payment",
    amount: 15000,
    type: "credit" as const,
    date: "2024-01-01",
    category: "Income",
  },
];

const monthlyData = {
  month: "January 2024",
  credits: 90000,
  debits: 9800,
  balance: 80200,
};

export default function Index() {
  const totalIncome = mockTransactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = mockTransactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header Section with gradient */}
        <div className="mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/5 rounded-3xl blur-3xl -z-10" />
          <div className="relative">
            <h1 className="mb-2 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Financial Overview
            </h1>
            <p className="text-muted-foreground text-lg font-500">
              Track and analyze your bank transactions in one place
            </p>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-12">
          {/* Net Balance Card - Featured */}
          <div className="group relative overflow-hidden rounded-2xl col-span-1 md:col-span-2 lg:col-span-1 p-6 bg-gradient-to-br from-primary/15 via-primary/10 to-secondary/5 border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-muted-foreground font-600 uppercase tracking-wide text-xs">Net Balance</h3>
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <TrendingUp size={24} className="text-primary" />
                </div>
              </div>
              <p className="text-4xl font-900 mb-2 text-primary">₹{netBalance.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground font-500">Available this month</p>
            </div>
          </div>

          {/* Total Income Card */}
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-success/15 via-success/10 to-transparent border border-success/20 hover:border-success/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-muted-foreground font-600 uppercase tracking-wide text-xs">Income</h3>
                <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center group-hover:bg-success/30 transition-colors">
                  <ArrowDown size={20} className="text-success" />
                </div>
              </div>
              <p className="text-2xl font-800 text-success mb-2">
                ₹{totalIncome.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground font-500">{mockTransactions.filter(t => t.type === 'credit').length} deposits</p>
            </div>
          </div>

          {/* Total Expenses Card */}
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-destructive/15 via-destructive/10 to-transparent border border-destructive/20 hover:border-destructive/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-muted-foreground font-600 uppercase tracking-wide text-xs">Expenses</h3>
                <div className="w-10 h-10 rounded-lg bg-destructive/20 flex items-center justify-center group-hover:bg-destructive/30 transition-colors">
                  <ArrowUp size={20} className="text-destructive" />
                </div>
              </div>
              <p className="text-2xl font-800 text-destructive mb-2">
                ₹{totalExpenses.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground font-500">{mockTransactions.filter(t => t.type === 'debit').length} withdrawals</p>
            </div>
          </div>

          {/* Monthly Summary Card */}
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-secondary/15 via-secondary/10 to-transparent border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-muted-foreground font-600 uppercase tracking-wide text-xs">Summary</h3>
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
                  <span className="text-lg">📊</span>
                </div>
              </div>
              <p className="text-sm font-700 mb-1">{monthlyData.month}</p>
              <p className="text-xs text-muted-foreground font-500">₹{monthlyData.balance.toLocaleString()} net</p>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Recent Transactions */}
          <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2>Recent Transactions</h2>
                <p className="text-xs text-muted-foreground mt-1">Latest activity from your accounts</p>
              </div>
              <Link
                to="/transactions"
                className="px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 font-600 text-sm transition-colors"
              >
                View All →
              </Link>
            </div>

            <div className="space-y-3">
              {mockTransactions.slice(0, 4).map((transaction) => (
                <div
                  key={transaction.id}
                  className="group flex items-center justify-between p-4 rounded-xl bg-background/50 hover:bg-primary/5 transition-all border border-border/50 hover:border-primary/30"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        transaction.type === "credit"
                          ? "bg-success/10"
                          : "bg-destructive/10"
                      )}
                    >
                      {transaction.type === "credit" ? (
                        <ArrowDown size={18} className="text-success" />
                      ) : (
                        <ArrowUp size={18} className="text-destructive" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-600 text-sm truncate">
                        {transaction.merchant}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.bank}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={cn(
                        "font-700 text-sm",
                        transaction.type === "credit"
                          ? "text-success"
                          : "text-destructive"
                      )}
                    >
                      {transaction.type === "credit" ? "+" : "-"}₹
                      {transaction.amount.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            {/* Analytics Shortcut */}
            <Link
              to="/analytics"
              className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-700 text-lg">Analytics</h3>
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <TrendingUp size={20} className="text-primary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Categorize and analyze your spending patterns
                </p>
                <p className="text-xs font-700 text-primary group-hover:text-primary/80 transition-colors">Explore →</p>
              </div>
            </Link>

            {/* Goals Shortcut */}
            <Link
              to="/goals"
              className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-secondary/10 via-secondary/5 to-transparent border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-700 text-lg">Financial Goals</h3>
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
                    <Target size={20} className="text-secondary" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Set savings and investment targets
                </p>
                <p className="text-xs font-700 text-secondary group-hover:text-secondary/80 transition-colors">Create →</p>
              </div>
            </Link>

            {/* Cards & Debt Shortcut */}
            <Link
              to="/cards"
              className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-warning/10 via-warning/5 to-transparent border border-warning/20 hover:border-warning/40 transition-all duration-300 hover:shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-warning/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-700 text-lg">Cards & Debt</h3>
                  <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center group-hover:bg-warning/30 transition-colors">
                    <CreditCard size={20} className="text-warning" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Manage credit cards and debt
                </p>
                <p className="text-xs font-700 text-warning group-hover:text-warning/80 transition-colors">Manage →</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Monthly Breakdown */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
          <h2 className="mb-8">This Month's Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-success/10 to-transparent border border-success/20 text-center">
              <div className="absolute -right-8 -top-8 w-24 h-24 bg-success/10 rounded-full blur-2xl" />
              <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Total Income</p>
              <p className="text-3xl font-800 text-success">
                ₹{monthlyData.credits.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-500">Expected this month</p>
            </div>
            <div className="relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-destructive/10 to-transparent border border-destructive/20 text-center">
              <div className="absolute -right-8 -top-8 w-24 h-24 bg-destructive/10 rounded-full blur-2xl" />
              <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Total Expenses</p>
              <p className="text-3xl font-800 text-destructive">
                ₹{monthlyData.debits.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-500">Spent so far</p>
            </div>
            <div className="relative overflow-hidden rounded-xl p-6 bg-gradient-to-br from-primary/15 via-primary/10 to-secondary/5 border border-primary/30 text-center">
              <div className="absolute -right-8 -top-8 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Net Balance</p>
              <p className="text-3xl font-800 text-primary">
                +₹{monthlyData.balance.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-500">Available balance</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
