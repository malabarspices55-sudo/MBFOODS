"use client"

import { 
  TrendingUp, 
  TrendingDown, 
  Wallet,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Eye
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { useDashboard } from "@/lib/dashboard-context"

export default function OwnerDashboard() {
  const { entries, staff, currentRestaurant } = useDashboard()

  const totalIncome = entries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0)
  const totalExpense = entries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0)
  const profit = totalIncome - totalExpense
  const profitMargin = totalIncome > 0 ? Math.round((profit / totalIncome) * 100) : 0
  const totalAdvances = staff.reduce((sum, s) => sum + s.advances.reduce((a, adv) => a + adv.amount, 0), 0)

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalIncome.toLocaleString()}`,
      icon: TrendingUp,
      change: "+12% vs last month",
      changeType: "up",
      color: "from-accent to-chart-2"
    },
    {
      title: "Total Expenses",
      value: `₹${totalExpense.toLocaleString()}`,
      icon: TrendingDown,
      change: "-5% vs last month",
      changeType: "down",
      color: "from-destructive to-chart-5"
    },
    {
      title: "Net Profit",
      value: `₹${profit.toLocaleString()}`,
      icon: BarChart3,
      change: `${profitMargin}% margin`,
      changeType: profit >= 0 ? "up" : "down",
      color: "from-primary to-accent"
    },
    {
      title: "Staff Advances",
      value: `₹${totalAdvances.toLocaleString()}`,
      icon: Wallet,
      change: `${staff.filter(s => s.advances.length > 0).length} staff with advances`,
      changeType: "neutral",
      color: "from-chart-3 to-chart-4"
    }
  ]

  // Mock monthly data for chart visualization
  const monthlyData = [
    { month: "Jan", income: 320000, expense: 180000 },
    { month: "Feb", income: 350000, expense: 190000 },
    { month: "Mar", income: 380000, expense: 210000 },
    { month: "Apr", income: 420000, expense: 220000 },
    { month: "May", income: 450000, expense: 230000 },
    { month: "Jun", income: totalIncome, expense: totalExpense }
  ]

  const maxValue = Math.max(...monthlyData.map(d => Math.max(d.income, d.expense)))

  return (
    <DashboardLayout 
      title="Owner Dashboard" 
      subtitle={currentRestaurant?.name || "View-only financial overview"}
    >
      {/* View Only Badge */}
      <div className="mb-6 flex items-center gap-2 text-muted-foreground">
        <Eye className="w-4 h-4" />
        <span className="text-sm">View-only access - Financial overview and reports</span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <GlassCard key={stat.title} variant="hover">
              <GlassCardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs ${
                    stat.changeType === "up" ? "text-accent" : 
                    stat.changeType === "down" ? "text-destructive" : 
                    "text-muted-foreground"
                  }`}>
                    {stat.changeType === "up" && <ArrowUpRight className="w-3 h-3" />}
                    {stat.changeType === "down" && <ArrowDownRight className="w-3 h-3" />}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {/* Monthly Overview Chart */}
      <GlassCard className="mb-8">
        <GlassCardHeader>
          <GlassCardTitle>Monthly Overview</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="space-y-4">
            {monthlyData.map((data) => (
              <div key={data.month} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground w-12">{data.month}</span>
                  <div className="flex gap-6">
                    <span className="text-accent">₹{data.income.toLocaleString()}</span>
                    <span className="text-destructive">₹{data.expense.toLocaleString()}</span>
                    <span className={`font-semibold ${data.income - data.expense >= 0 ? "text-accent" : "text-destructive"}`}>
                      ₹{(data.income - data.expense).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1 h-4">
                  <div 
                    className="h-full bg-gradient-to-r from-accent to-chart-2 rounded-l-full transition-all"
                    style={{ width: `${(data.income / maxValue) * 50}%` }}
                  />
                  <div 
                    className="h-full bg-gradient-to-r from-chart-5 to-destructive rounded-r-full transition-all"
                    style={{ width: `${(data.expense / maxValue) * 50}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent" />
              <span className="text-sm text-muted-foreground">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive" />
              <span className="text-sm text-muted-foreground">Expense</span>
            </div>
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Profit/Loss Indicator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle>Profit/Loss Summary</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent>
            <div className={`p-8 rounded-xl text-center ${
              profit >= 0 ? "bg-accent/10 border border-accent/20" : "bg-destructive/10 border border-destructive/20"
            }`}>
              {profit >= 0 ? (
                <TrendingUp className="w-16 h-16 mx-auto mb-4 text-accent" />
              ) : (
                <TrendingDown className="w-16 h-16 mx-auto mb-4 text-destructive" />
              )}
              <p className={`text-4xl font-bold ${profit >= 0 ? "text-accent" : "text-destructive"}`}>
                {profit >= 0 ? "+" : ""}₹{profit.toLocaleString()}
              </p>
              <p className="text-muted-foreground mt-2">
                {profit >= 0 ? "Net Profit This Period" : "Net Loss This Period"}
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <span className={`text-2xl font-semibold ${profit >= 0 ? "text-accent" : "text-destructive"}`}>
                  {profitMargin}%
                </span>
                <span className="text-muted-foreground">profit margin</span>
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle>Quick Stats</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/20">
                <span className="text-muted-foreground">Total Staff</span>
                <span className="font-semibold text-foreground">{staff.length}</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/20">
                <span className="text-muted-foreground">Total Salary Expense</span>
                <span className="font-semibold text-foreground">
                  ₹{staff.reduce((sum, s) => sum + s.salary, 0).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/20">
                <span className="text-muted-foreground">Total Entries</span>
                <span className="font-semibold text-foreground">{entries.length}</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/20">
                <span className="text-muted-foreground">Average Daily Revenue</span>
                <span className="font-semibold text-accent">
                  ₹{Math.round(totalIncome / 30).toLocaleString()}
                </span>
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>
    </DashboardLayout>
  )
}
