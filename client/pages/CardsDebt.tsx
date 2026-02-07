import { useState } from "react";
import Navigation from "@/components/Navigation";
import {
  CreditCard,
  Plus,
  AlertCircle,
  TrendingDown,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CreditCard {
  id: number;
  name: string;
  bank: string;
  last4: string;
  limit: number;
  used: number;
  dueDate: number;
  status: "active" | "inactive";
  color: string;
}

interface Debt {
  id: number;
  name: string;
  type: "personal_loan" | "home_loan" | "auto_loan" | "student_loan" | "other";
  principal: number;
  outstanding: number;
  ratePercentage: number;
  monthlyEMI: number;
  dueDate: string;
  priority: "high" | "medium" | "low";
}

const mockCreditCards: CreditCard[] = [
  {
    id: 1,
    name: "Premium Card",
    bank: "HDFC Bank",
    last4: "4532",
    limit: 500000,
    used: 185000,
    dueDate: 15,
    status: "active",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 2,
    name: "Cashback Card",
    bank: "ICICI Bank",
    last4: "6789",
    limit: 300000,
    used: 125000,
    dueDate: 22,
    status: "active",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: 3,
    name: "Travel Card",
    bank: "Axis Bank",
    last4: "1234",
    limit: 200000,
    used: 0,
    dueDate: 25,
    status: "inactive",
    color: "from-green-500 to-green-600",
  },
];

const mockDebts: Debt[] = [
  {
    id: 1,
    name: "Home Loan",
    type: "home_loan",
    principal: 4500000,
    outstanding: 3800000,
    ratePercentage: 6.5,
    monthlyEMI: 42000,
    dueDate: "2024-01-10",
    priority: "high",
  },
  {
    id: 2,
    name: "Car Loan",
    type: "auto_loan",
    principal: 800000,
    outstanding: 320000,
    ratePercentage: 8.0,
    monthlyEMI: 16000,
    dueDate: "2024-01-20",
    priority: "medium",
  },
  {
    id: 3,
    name: "Personal Loan",
    type: "personal_loan",
    principal: 200000,
    outstanding: 80000,
    ratePercentage: 12.0,
    monthlyEMI: 8000,
    dueDate: "2024-01-05",
    priority: "medium",
  },
];

export default function CardsDebt() {
  const [cards] = useState<CreditCard[]>(mockCreditCards);
  const [debts] = useState<Debt[]>(mockDebts);
  const [showCardForm, setShowCardForm] = useState(false);
  const [showDebtForm, setShowDebtForm] = useState(false);

  const totalCreditLimit = cards.reduce((sum, card) => sum + card.limit, 0);
  const totalCreditUsed = cards.reduce((sum, card) => sum + card.used, 0);
  const totalCreditAvailable = totalCreditLimit - totalCreditUsed;

  const totalOutstandingDebt = debts.reduce(
    (sum, debt) => sum + debt.outstanding,
    0
  );
  const totalMonthlyEMI = debts.reduce(
    (sum, debt) => sum + debt.monthlyEMI,
    0
  );

  const getDueDateInfo = (dueDate: string) => {
    const date = new Date(dueDate);
    const today = new Date();
    const daysLeft = Math.ceil(
      (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    return {
      daysLeft,
      isOverdue: daysLeft < 0,
      isUrgent: daysLeft > 0 && daysLeft <= 3,
    };
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header with gradient */}
        <div className="mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/5 rounded-3xl blur-3xl -z-10" />
          <div className="relative">
            <h1 className="mb-2 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Cards & Debt Management
            </h1>
            <p className="text-muted-foreground text-lg font-500">
              Manage your credit cards and track your outstanding debts
            </p>
          </div>
        </div>

        {/* Credit Cards Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2>Credit Cards</h2>
            <button
              onClick={() => setShowCardForm(!showCardForm)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Add Card</span>
            </button>
          </div>

          {/* Credit Card Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-primary/15 via-primary/10 to-transparent border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">
                  Total Limit
                </p>
                <p className="text-3xl font-800 mb-2 text-primary">
                  ₹{totalCreditLimit.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground font-500">
                  Across {cards.length} cards
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-destructive/15 via-destructive/10 to-transparent border border-destructive/20 hover:border-destructive/40 transition-all duration-300 hover:shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Used</p>
                <p className="text-3xl font-800 text-destructive mb-2">
                  ₹{totalCreditUsed.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground font-500">
                  {((totalCreditUsed / totalCreditLimit) * 100).toFixed(1)}% utilization
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-success/15 via-success/10 to-transparent border border-success/20 hover:border-success/40 transition-all duration-300 hover:shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <p className="text-muted-foreground text-sm mb-3 font-600 uppercase tracking-wide">Available</p>
                <p className="text-3xl font-800 text-success mb-2">
                  ₹{totalCreditAvailable.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground font-500">
                  Ready to spend
                </p>
              </div>
            </div>
          </div>

          {/* Add Card Form */}
          {showCardForm && (
            <div className="card-subtle p-6 mb-6 border-primary/20 bg-primary/5">
              <h3 className="font-700 mb-4">Add Credit Card</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Card Name"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                  <input
                    type="text"
                    placeholder="Bank"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                  <input
                    type="text"
                    placeholder="Last 4 Digits"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                  <input
                    type="number"
                    placeholder="Credit Limit"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    className="btn-primary"
                  >
                    Add Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCardForm(false)}
                    className="px-6 py-3 border border-border rounded-lg font-600 transition-colors hover:bg-secondary/10"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Credit Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => {
              const utilization = (card.used / card.limit) * 100;
              return (
                <div
                  key={card.id}
                  className={cn(
                    "rounded-xl p-6 text-white relative overflow-hidden",
                    `bg-gradient-to-br ${card.color}`
                  )}
                >
                  {/* Card Background Pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />

                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-12 relative z-10">
                    <div>
                      <p className="text-white/80 text-sm mb-1">
                        {card.bank}
                      </p>
                      <h3 className="font-700 text-lg">{card.name}</h3>
                    </div>
                    <CreditCard size={24} className="text-white/80" />
                  </div>

                  {/* Card Number */}
                  <div className="mb-8 relative z-10">
                    <p className="text-white/60 text-xs mb-1">Card Number</p>
                    <p className="text-2xl font-600 tracking-widest">
                      •••• •••• •••• {card.last4}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-end justify-between relative z-10">
                    <div>
                      <p className="text-white/60 text-xs mb-1">Status</p>
                      <p className="font-600">
                        {card.status === "active" ? "Active" : "Inactive"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-xs mb-1">Due Date</p>
                      <p className="font-600">{card.dueDate}th</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Credit Usage Details */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-lg mt-8">
            <h3 className="font-700 text-xl mb-6">Credit Utilization Details</h3>
            <div className="space-y-4">
              {cards.map((card) => {
                const utilization = (card.used / card.limit) * 100;
                return (
                  <div key={card.id}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-600">{card.name}</span>
                      <span className="text-sm font-700">
                        {utilization.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          utilization > 80
                            ? "bg-destructive"
                            : utilization > 50
                              ? "bg-warning"
                              : "bg-success"
                        )}
                        style={{ width: `${utilization}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                      <span>₹{card.used.toLocaleString()}</span>
                      <span>₹{card.limit.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Debts Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2>Outstanding Debts</h2>
            <button
              onClick={() => setShowDebtForm(!showDebtForm)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Add Debt</span>
            </button>
          </div>

          {/* Debt Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-destructive/15 via-destructive/10 to-transparent border border-destructive/20 hover:border-destructive/40 transition-all duration-300 hover:shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">
                    Total Outstanding
                  </p>
                  <TrendingDown size={20} className="text-destructive" />
                </div>
                <p className="text-3xl font-800 text-destructive mb-2">
                  ₹{totalOutstandingDebt.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground font-500">
                  Across {debts.length} loans
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-warning/15 via-warning/10 to-transparent border border-warning/20 hover:border-warning/40 transition-all duration-300 hover:shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-warning/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">Monthly EMI</p>
                  <Zap size={20} className="text-warning" />
                </div>
                <p className="text-3xl font-800 text-warning mb-2">
                  ₹{totalMonthlyEMI.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground font-500">
                  Total monthly commitment
                </p>
              </div>
            </div>
          </div>

          {/* Add Debt Form */}
          {showDebtForm && (
            <div className="card-subtle p-6 mb-6 border-primary/20 bg-primary/5">
              <h3 className="font-700 mb-4">Add Debt</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Loan Name"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                  <select className="px-4 py-2 border border-border rounded-lg bg-background">
                    <option>Home Loan</option>
                    <option>Auto Loan</option>
                    <option>Personal Loan</option>
                    <option>Student Loan</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Principal Amount"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                  <input
                    type="number"
                    placeholder="Outstanding Amount"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                  <input
                    type="number"
                    placeholder="Interest Rate (%)"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                  <input
                    type="number"
                    placeholder="Monthly EMI"
                    className="px-4 py-2 border border-border rounded-lg bg-background"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    className="btn-primary"
                  >
                    Add Debt
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDebtForm(false)}
                    className="px-6 py-3 border border-border rounded-lg font-600 transition-colors hover:bg-secondary/10"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Debts List */}
          <div className="space-y-4">
            {debts.map((debt) => {
              const dueInfo = getDueDateInfo(debt.dueDate);
              const repaymentProgress =
                ((debt.principal - debt.outstanding) / debt.principal) * 100;

              return (
                <div
                  key={debt.id}
                  className={cn(
                    "group relative overflow-hidden rounded-xl p-6 border-2 transition-all duration-300",
                    dueInfo.isOverdue
                      ? "border-destructive/30 bg-destructive/5 hover:shadow-lg"
                      : dueInfo.isUrgent
                        ? "border-warning/30 bg-warning/5 hover:shadow-lg"
                        : "border-border bg-card/50 hover:bg-card hover:border-primary/30 hover:shadow-lg"
                  )}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-700 text-lg">{debt.name}</h3>
                        {dueInfo.isOverdue && (
                          <div className="flex items-center gap-1 bg-destructive/20 text-destructive px-2 py-1 rounded text-xs font-600">
                            <AlertCircle size={14} />
                            Overdue
                          </div>
                        )}
                        {dueInfo.isUrgent && !dueInfo.isOverdue && (
                          <div className="flex items-center gap-1 bg-warning/20 text-warning px-2 py-1 rounded text-xs font-600">
                            <AlertCircle size={14} />
                            Due Soon
                          </div>
                        )}
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-500">
                          {debt.type.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Interest Rate: {debt.ratePercentage}% | Monthly EMI: ₹
                        {debt.monthlyEMI.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Repayment Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-600">Repayment Progress</span>
                      <span className="text-sm font-700 text-primary">
                        {repaymentProgress.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        style={{ width: `${repaymentProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Debt Details Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Principal
                      </p>
                      <p className="font-700">₹{debt.principal.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Outstanding
                      </p>
                      <p className="font-700 text-destructive">
                        ₹{debt.outstanding.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Repaid
                      </p>
                      <p className="font-700 text-success">
                        ₹{(debt.principal - debt.outstanding).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Due Date
                      </p>
                      <p className="font-700">
                        {new Date(debt.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
