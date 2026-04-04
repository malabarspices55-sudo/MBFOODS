"use client"

import { 
  FileText, 
  Download, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  PieChart,
  Calendar
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { useDashboard } from "@/lib/dashboard-context"

export default function ReportsPage() {
  const { entries, staff } = useDashboard()

  const totalIncome = entries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0)
  const totalExpense = entries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0)
  const profit = totalIncome - totalExpense
  const profitMargin = totalIncome > 0 ? Math.round((profit / totalIncome) * 100) : 0

  // Calculate category breakdown
  const categoryBreakdown = entries.reduce((acc, entry) => {
    if (!acc[entry.category]) {
      acc[entry.category] = { income: 0, expense: 0 }
    }
    if (entry.type === "income") {
      acc[entry.category].income += entry.amount
    } else {
      acc[entry.category].expense += entry.amount
    }
    return acc
  }, {} as Record<string, { income: number; expense: number }>)

  const reportCards = [
    {
      title: "Financial Summary",
      icon: BarChart3,
      description: "Complete income and expense breakdown",
      color: "from-primary to-accent"
    },
    {
      title: "Staff Report",
      icon: FileText,
      description: "Salary and advance details for all staff",
      color: "from-accent to-chart-2"
    },
    {
      title: "Category Analysis",
      icon: PieChart,
      description: "Spending and revenue by category",
      color: "from-chart-3 to-chart-4"
    },
    {
      title: "Monthly Overview",
      icon: Calendar,
      description: "Month-by-month financial comparison",
      color: "from-chart-4 to-chart-5"
    }
  ]

  return (
    <DashboardLayout title="Reports" subtitle="Generate and download financial reports">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <GlassCard variant="hover">
          <GlassCardContent className="p-6 text-center">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-accent" />
            <p className="text-2xl font-bold text-accent">₹{totalIncome.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
          </GlassCardContent>
        </GlassCard>
        <GlassCard variant="hover">
          <GlassCardContent className="p-6 text-center">
            <TrendingDown className="w-8 h-8 mx-auto mb-2 text-destructive" />
            <p className="text-2xl font-bold text-destructive">₹{totalExpense.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Total Expenses</p>
          </GlassCardContent>
        </GlassCard>
        <GlassCard variant="hover">
          <GlassCardContent className="p-6 text-center">
            <BarChart3 className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className={`text-2xl font-bold ${profit >= 0 ? "text-accent" : "text-destructive"}`}>
              ₹{profit.toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground">Net Profit</p>
          </GlassCardContent>
        </GlassCard>
        <GlassCard variant="hover">
          <GlassCardContent className="p-6 text-center">
            <PieChart className="w-8 h-8 mx-auto mb-2 text-chart-4" />
            <p className="text-2xl font-bold text-chart-4">{profitMargin}%</p>
            <p className="text-sm text-muted-foreground">Profit Margin</p>
          </GlassCardContent>
        </GlassCard>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {reportCards.map((report) => {
          const Icon = report.icon
          return (
            <GlassCard key={report.title} variant="hover">
              <GlassCardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${report.color} flex items-center justify-center`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{report.title}</p>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="glass-input border-border hover:bg-secondary/50">
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                </div>
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {/* Category Breakdown */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Category Breakdown</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="space-y-4">
            {Object.entries(categoryBreakdown).map(([category, data]) => {
              const total = data.income + data.expense
              const incomePercent = total > 0 ? (data.income / total) * 100 : 0

              return (
                <div key={category} className="p-4 rounded-xl bg-secondary/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-foreground">{category}</span>
                    <div className="flex gap-4 text-sm">
                      <span className="text-accent">+₹{data.income.toLocaleString()}</span>
                      <span className="text-destructive">-₹{data.expense.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-secondary/50 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-accent to-primary transition-all"
                      style={{ width: `${incomePercent}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </GlassCardContent>
      </GlassCard>
    </DashboardLayout>
  )
}
