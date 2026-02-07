import { useState } from "react";
import Navigation from "@/components/Navigation";
import { ArrowDown, ArrowUp, Search, Filter, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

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
  {
    id: 8,
    bank: "ICICI Bank",
    merchant: "Bonus",
    amount: 50000,
    type: "credit",
    date: "2023-12-25",
    category: "Income",
  },
];

export default function Transactions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBank, setSelectedBank] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<"all" | "credit" | "debit">(
    "all"
  );
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");

  const banks = ["all", ...new Set(mockTransactions.map((t) => t.bank))];
  const categories = new Set(mockTransactions.map((t) => t.category));

  let filtered = mockTransactions.filter((transaction) => {
    const matchesSearch =
      transaction.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBank =
      selectedBank === "all" || transaction.bank === selectedBank;
    const matchesType =
      selectedType === "all" || transaction.type === selectedType;

    return matchesSearch && matchesBank && matchesType;
  });

  if (sortBy === "amount") {
    filtered.sort((a, b) => b.amount - a.amount);
  } else {
    filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  // Group by date
  const grouped = filtered.reduce(
    (acc, transaction) => {
      const date = transaction.date;
      if (!acc[date]) acc[date] = [];
      acc[date].push(transaction);
      return acc;
    },
    {} as Record<string, Transaction[]>
  );

  const sortedDates = Object.keys(grouped).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  const totalCredits = filtered
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDebits = filtered
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header with gradient background */}
        <div className="mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/5 rounded-3xl blur-3xl -z-10" />
          <div className="relative">
            <h1 className="mb-2 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Transactions
            </h1>
            <p className="text-muted-foreground text-lg">
              View and filter all your transactions by bank, type, and category
            </p>
          </div>
        </div>

        {/* Summary Stats with enhanced styling */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Credits Card */}
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-success/10 via-success/5 to-transparent border border-success/20 hover:border-success/40 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">Total Credits</p>
                <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center group-hover:bg-success/30 transition-colors">
                  <ArrowDown size={20} className="text-success" />
                </div>
              </div>
              <p className="text-3xl font-800 text-success mb-2">
                ₹{totalCredits.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">{mockTransactions.filter(t => t.type === 'credit').length} deposits</p>
            </div>
          </div>

          {/* Debits Card */}
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-destructive/10 via-destructive/5 to-transparent border border-destructive/20 hover:border-destructive/40 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">Total Debits</p>
                <div className="w-10 h-10 rounded-xl bg-destructive/20 flex items-center justify-center group-hover:bg-destructive/30 transition-colors">
                  <ArrowUp size={20} className="text-destructive" />
                </div>
              </div>
              <p className="text-3xl font-800 text-destructive mb-2">
                ₹{totalDebits.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">{mockTransactions.filter(t => t.type === 'debit').length} withdrawals</p>
            </div>
          </div>

          {/* Net Card */}
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 hover:border-primary/40 transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">Net Balance</p>
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <span className="text-lg">💰</span>
                </div>
              </div>
              <p className="text-3xl font-800 text-primary mb-2">
                ₹{(totalCredits - totalDebits).toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">{((totalCredits - totalDebits) / totalCredits * 100).toFixed(1)}% of income</p>
            </div>
          </div>
        </div>

        {/* Filters with enhanced styling */}
        <div className="rounded-2xl border border-border bg-card p-6 mb-8 shadow-lg">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Filter size={20} className="text-primary" />
            </div>
            <h3 className="font-700 text-lg">Filter Transactions</h3>
          </div>

          <div className="space-y-4">
            {/* Search */}
            <div>
              <label className="text-sm font-600 text-foreground block mb-3">
                Search Transactions
              </label>
              <div className="relative group">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors"
                />
                <input
                  type="text"
                  placeholder="Search by merchant or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-border rounded-xl bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60"
                />
              </div>
            </div>

            {/* Filter Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Bank Filter */}
              <div>
                <label className="text-sm font-600 text-foreground block mb-3">
                  Bank
                </label>
                <div className="relative">
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full px-4 py-3 pr-10 border border-border rounded-xl bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all appearance-none cursor-pointer"
                  >
                    {banks.map((bank) => (
                      <option key={bank} value={bank}>
                        {bank === "all"
                          ? "All Banks"
                          : bank}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <label className="text-sm font-600 text-foreground block mb-3">
                  Type
                </label>
                <div className="relative">
                  <select
                    value={selectedType}
                    onChange={(e) =>
                      setSelectedType(
                        e.target.value as "all" | "credit" | "debit"
                      )
                    }
                    className="w-full px-4 py-3 pr-10 border border-border rounded-xl bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all appearance-none cursor-pointer"
                  >
                    <option value="all">All Types</option>
                    <option value="credit">Credits</option>
                    <option value="debit">Debits</option>
                  </select>
                  <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="text-sm font-600 text-foreground block mb-3">
                  Sort By
                </label>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as "date" | "amount")}
                    className="w-full px-4 py-3 pr-10 border border-border rounded-xl bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all appearance-none cursor-pointer"
                  >
                    <option value="date">Date</option>
                    <option value="amount">Amount</option>
                  </select>
                  <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-8">
          {sortedDates.length > 0 ? (
            sortedDates.map((date) => {
              const dateObj = new Date(date);
              const isToday =
                dateObj.toDateString() === new Date().toDateString();
              const isYesterday =
                dateObj.toDateString() ===
                new Date(Date.now() - 86400000).toDateString();

              let dateLabel = dateObj.toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "2-digit",
              });

              if (isToday) dateLabel = "Today";
              if (isYesterday) dateLabel = "Yesterday";

              return (
                <div key={date}>
                  <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-700 text-primary">📅</span>
                    </div>
                    <h3 className="text-sm font-700 text-foreground">
                      {dateLabel}
                    </h3>
                    <div className="flex-1 h-px bg-border/50" />
                    <span className="text-xs font-600 text-muted-foreground">
                      {grouped[date].length} transactions
                    </span>
                  </div>
                  <div className="space-y-3">
                    {grouped[date].map((transaction) => (
                      <div
                        key={transaction.id}
                        className="group relative overflow-hidden rounded-xl p-4 border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div
                              className={cn(
                                "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg transition-all duration-300",
                                transaction.type === "credit"
                                  ? "bg-success/15 text-success group-hover:bg-success/25"
                                  : "bg-destructive/15 text-destructive group-hover:bg-destructive/25"
                              )}
                            >
                              {transaction.type === "credit" ? "↓" : "↑"}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-600 text-foreground group-hover:text-primary transition-colors">
                                {transaction.merchant}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                <span className="font-500">{transaction.bank}</span>
                                <span className="text-border">•</span>
                                <span className="px-2 py-1 rounded-lg bg-primary/10 text-primary font-600">
                                  {transaction.category}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right ml-4 flex-shrink-0">
                            <p
                              className={cn(
                                "font-800 text-lg transition-colors duration-300",
                                transaction.type === "credit"
                                  ? "text-success group-hover:text-success/80"
                                  : "text-destructive group-hover:text-destructive/80"
                              )}
                            >
                              {transaction.type === "credit" ? "+" : "-"}₹
                              {transaction.amount.toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(transaction.date).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-2xl p-16 text-center bg-card border border-border">
              <div className="w-16 h-16 rounded-full bg-muted/20 flex items-center justify-center mx-auto mb-4">
                <Search size={32} className="text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg font-500">
                No transactions match your filters
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
