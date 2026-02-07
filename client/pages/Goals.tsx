import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Target, Plus, TrendingUp, PiggyBank, AlertCircle } from "lucide-react";

interface Goal {
  id: number;
  title: string;
  type: "savings" | "investment" | "spending_cut";
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  icon: string;
}

const mockGoals: Goal[] = [
  {
    id: 1,
    title: "Emergency Fund",
    type: "savings",
    targetAmount: 500000,
    currentAmount: 275000,
    deadline: "2024-12-31",
    category: "Savings",
    icon: "🔒",
  },
  {
    id: 2,
    title: "Vacation Fund",
    type: "savings",
    targetAmount: 100000,
    currentAmount: 45000,
    deadline: "2024-06-30",
    category: "Travel",
    icon: "✈️",
  },
  {
    id: 3,
    title: "Stock Market Investment",
    type: "investment",
    targetAmount: 200000,
    currentAmount: 120000,
    deadline: "2024-12-31",
    category: "Investment",
    icon: "📈",
  },
  {
    id: 4,
    title: "Reduce Food Expenses",
    type: "spending_cut",
    targetAmount: 3000,
    currentAmount: 1500,
    deadline: "2024-03-31",
    category: "Expense",
    icon: "🍽️",
  },
  {
    id: 5,
    title: "Home Purchase Down Payment",
    type: "savings",
    targetAmount: 1500000,
    currentAmount: 650000,
    deadline: "2025-12-31",
    category: "Real Estate",
    icon: "🏠",
  },
];

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [showForm, setShowForm] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: "",
    type: "savings" as const,
    targetAmount: "",
    deadline: "",
    category: "",
  });

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      newGoal.title &&
      newGoal.targetAmount &&
      newGoal.deadline &&
      newGoal.category
    ) {
      const goal: Goal = {
        id: Math.max(...goals.map((g) => g.id), 0) + 1,
        title: newGoal.title,
        type: newGoal.type,
        targetAmount: parseInt(newGoal.targetAmount),
        currentAmount: 0,
        deadline: newGoal.deadline,
        category: newGoal.category,
        icon: "🎯",
      };
      setGoals([...goals, goal]);
      setNewGoal({
        title: "",
        type: "savings",
        targetAmount: "",
        deadline: "",
        category: "",
      });
      setShowForm(false);
    }
  };

  const handleDeleteGoal = (id: number) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const savingsGoals = goals.filter((g) => g.type === "savings");
  const investmentGoals = goals.filter((g) => g.type === "investment");
  const spendingCuts = goals.filter((g) => g.type === "spending_cut");

  const totalSavingsTarget = savingsGoals.reduce(
    (sum, g) => sum + g.targetAmount,
    0
  );
  const totalSavingsCurrent = savingsGoals.reduce(
    (sum, g) => sum + g.currentAmount,
    0
  );

  const totalInvestmentTarget = investmentGoals.reduce(
    (sum, g) => sum + g.targetAmount,
    0
  );
  const totalInvestmentCurrent = investmentGoals.reduce(
    (sum, g) => sum + g.currentAmount,
    0
  );

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header with gradient */}
        <div className="mb-12 flex items-end justify-between relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/5 rounded-3xl blur-3xl -z-10" />
          <div className="relative">
            <h1 className="mb-2 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Financial Goals
            </h1>
            <p className="text-muted-foreground text-lg font-500">
              Set and track your savings, investments, and spending reduction goals
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2 whitespace-nowrap h-fit"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">New Goal</span>
          </button>
        </div>

        {/* Add Goal Form */}
        {showForm && (
          <div className="rounded-2xl p-6 mb-8 border-primary/30 bg-primary/5 border shadow-lg">
            <h3 className="font-700 mb-4">Create New Goal</h3>
            <form onSubmit={handleAddGoal} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-500 block mb-2">Title</label>
                  <input
                    type="text"
                    placeholder="e.g., Emergency Fund"
                    value={newGoal.title}
                    onChange={(e) =>
                      setNewGoal({ ...newGoal, title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="text-sm font-500 block mb-2">Type</label>
                  <select
                    value={newGoal.type}
                    onChange={(e) =>
                      setNewGoal({
                        ...newGoal,
                        type: e.target.value as
                          | "savings"
                          | "investment"
                          | "spending_cut",
                      })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="savings">Savings</option>
                    <option value="investment">Investment</option>
                    <option value="spending_cut">Spending Cut</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-500 block mb-2">
                    Target Amount (₹)
                  </label>
                  <input
                    type="number"
                    placeholder="100000"
                    value={newGoal.targetAmount}
                    onChange={(e) =>
                      setNewGoal({
                        ...newGoal,
                        targetAmount: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="text-sm font-500 block mb-2">
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={newGoal.deadline}
                    onChange={(e) =>
                      setNewGoal({
                        ...newGoal,
                        deadline: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm font-500 block mb-2">Category</label>
                  <input
                    type="text"
                    placeholder="e.g., Savings, Investment, Emergency"
                    value={newGoal.category}
                    onChange={(e) =>
                      setNewGoal({
                        ...newGoal,
                        category: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Create Goal
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 border border-border rounded-lg font-600 transition-colors hover:bg-secondary/10"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-primary/15 via-primary/10 to-transparent border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">Savings Goals</p>
                <PiggyBank size={20} className="text-primary" />
              </div>
              <p className="text-3xl font-800 mb-1 text-primary">
                ₹{totalSavingsCurrent.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground font-500">
                of ₹{totalSavingsTarget.toLocaleString()} target
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-success/15 via-success/10 to-transparent border border-success/20 hover:border-success/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">Investments</p>
                <TrendingUp size={20} className="text-success" />
              </div>
              <p className="text-3xl font-800 mb-1 text-success">
                ₹{totalInvestmentCurrent.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground font-500">
                of ₹{totalInvestmentTarget.toLocaleString()} target
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-warning/15 via-warning/10 to-transparent border border-warning/20 hover:border-warning/40 transition-all duration-300 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-warning/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <p className="text-muted-foreground text-sm font-600 uppercase tracking-wide">Active Goals</p>
                <Target size={20} className="text-warning" />
              </div>
              <p className="text-3xl font-800 mb-1 text-warning">{goals.length}</p>
              <p className="text-xs text-muted-foreground font-500">
                {goals.filter((g) => calculateProgress(g.currentAmount, g.targetAmount) === 100).length} completed
              </p>
            </div>
          </div>
        </div>

        {/* Goals by Category */}
        <div className="space-y-8">
          {/* Savings Goals */}
          {savingsGoals.length > 0 && (
            <div>
              <h2 className="mb-4 flex items-center gap-2">
                <span>💰</span> Savings Goals
              </h2>
              <div className="space-y-3">
                {savingsGoals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onDelete={handleDeleteGoal}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Investment Goals */}
          {investmentGoals.length > 0 && (
            <div>
              <h2 className="mb-4 flex items-center gap-2">
                <span>📈</span> Investment Goals
              </h2>
              <div className="space-y-3">
                {investmentGoals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onDelete={handleDeleteGoal}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Spending Cut Goals */}
          {spendingCuts.length > 0 && (
            <div>
              <h2 className="mb-4 flex items-center gap-2">
                <span>✂️</span> Spending Reduction Goals
              </h2>
              <div className="space-y-3">
                {spendingCuts.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onDelete={handleDeleteGoal}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

interface GoalCardProps {
  goal: Goal;
  onDelete: (id: number) => void;
}

function GoalCard({ goal, onDelete }: GoalCardProps) {
  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const daysLeft = Math.ceil(
    (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );
  const isOverdue = daysLeft < 0;
  const isCompleted = progress === 100;

  return (
    <div className="group relative overflow-hidden rounded-xl p-6 border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4 flex-1">
          <span className="text-3xl">{goal.icon}</span>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-700">{goal.title}</h3>
              {isCompleted && (
                <span className="bg-success/20 text-success px-2 py-0.5 rounded text-xs font-600">
                  Complete
                </span>
              )}
              {isOverdue && !isCompleted && (
                <span className="bg-destructive/20 text-destructive px-2 py-0.5 rounded text-xs font-600">
                  Overdue
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
              <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-500">
                {goal.category}
              </span>
              <span>
                {isOverdue
                  ? `${Math.abs(daysLeft)} days overdue`
                  : `${daysLeft} days left`}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={() => onDelete(goal.id)}
          className="text-muted-foreground hover:text-destructive transition-colors p-2"
        >
          ✕
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-600">
            ₹{goal.currentAmount.toLocaleString()} / ₹
            {goal.targetAmount.toLocaleString()}
          </span>
          <span className="text-sm font-700 text-primary">
            {progress.toFixed(0)}%
          </span>
        </div>
        <div className="w-full bg-border rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Remaining Amount */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">
          {isCompleted
            ? "Goal reached! 🎉"
            : `₹${(goal.targetAmount - goal.currentAmount).toLocaleString()} remaining`}
        </span>
        <span className="text-xs text-muted-foreground">
          Deadline: {new Date(goal.deadline).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}
