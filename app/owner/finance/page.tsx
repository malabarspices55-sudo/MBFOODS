"use client"

import { 
  TrendingUp, 
  TrendingDown,
  PieChart,
  Eye
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { useDashboard } from "@/lib/dashboard-context"

export default function OwnerFinancePage() {
  const { entries } = useDashboard()

  const totalIncome = entries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0)
  const totalExpense = entries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0)

  // Calculate income by category
  const incomeByCategory = entries
    .filter(e => e.type === "income")
    .reduce((acc, entry) => {
      if (!acc[entry.category]) acc[entry.category] = 0
      acc[entry.category] += entry.amount
      return acc
    }, {} as Record<string, number>)

  // Calculate expense by category
  const expenseByCategory = entries
    .filter(e => e.type === "expense")
    .reduce((acc, entry) => {
      if (!acc[entry.category]) acc[entry.category] = 0
      acc[entry.category] += entry.amount
      return acc
    }, {} as Record<string, number>)

  const incomeCategories = Object.entries(incomeByCategory).sort((a, b) => b[1] - a[1])
  const expenseCategories = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1])

  const categoryColors = [
    "from-primary to-accent",
    "from-accent to-chart-2",
    "from-chart-2 to-chart-3",
    "from-chart-3 to-chart-4",
    "from-chart-4 to-chart-5"
  ]

  return (
    <DashboardLayout title="Financial Overview" subtitle="Detailed income and expense breakdown">
      {/* View Only Badge */}
      <div className="mb-6 flex items-center gap-2 text-muted-foreground">
        <Eye className="w-4 h-4" />
        <span className="text-sm">View-only access</span>
      </div>

      {/* Income/Expense Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <GlassCard>
          <GlassCardHeader className="flex-row items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <GlassCardTitle>Total Income</GlassCardTitle>
              <p className="text-2xl font-bold text-accent">₹{totalIncome.toLocaleString()}</p>
            </div>
          </GlassCardHeader>
          <GlassCardContent>
            <div className="space-y-3">
              {incomeCategories.map(([category, amount], index) => {
                const percentage = totalIncome > 0 ? Math.round((amount / totalIncome) * 100) : 0
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{category}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-foreground">₹{amount.toLocaleString()}</span>
                        <span className="text-accent text-xs">({percentage}%)</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-secondary/50 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${categoryColors[index % categoryColors.length]} transition-all`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard>
          <GlassCardHeader className="flex-row items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-destructive/20 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <GlassCardTitle>Total Expenses</GlassCardTitle>
              <p className="text-2xl font-bold text-destructive">₹{totalExpense.toLocaleString()}</p>
            </div>
          </GlassCardHeader>
          <GlassCardContent>
            <div className="space-y-3">
              {expenseCategories.map(([category, amount], index) => {
                const percentage = totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{category}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-foreground">₹{amount.toLocaleString()}</span>
                        <span className="text-destructive text-xs">({percentage}%)</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-secondary/50 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-chart-5 to-destructive transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>

      {/* Payment Method Breakdown */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Income by Payment Method</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {["cash", "phonepe", "card", "other"].map((method, index) => {
              const methodIncome = entries
                .filter(e => e.type === "income" && e.paymentMethod === method)
                .reduce((sum, e) => sum + e.amount, 0)
              const percentage = totalIncome > 0 ? Math.round((methodIncome / totalIncome) * 100) : 0

              return (
                <div key={method} className="p-4 rounded-xl bg-secondary/20 text-center">
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${categoryColors[index]} flex items-center justify-center mb-3`}>
                    <PieChart className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-semibold text-foreground capitalize">{method}</p>
                  <p className="text-xl font-bold text-accent mt-1">₹{methodIncome.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">{percentage}% of total</p>
                </div>
              )
            })}
          </div>
        </GlassCardContent>
      </GlassCard>
    </DashboardLayout>
  )
}
