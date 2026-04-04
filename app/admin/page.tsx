"use client"

import { 
  Users, 
  CreditCard, 
  TrendingUp, 
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  FileText
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { useDashboard } from "@/lib/dashboard-context"

export default function AdminDashboard() {
  const { staff, entries, currentRestaurant } = useDashboard()

  const totalSalaries = staff.reduce((sum, s) => sum + s.salary, 0)
  const totalAdvances = staff.reduce((sum, s) => sum + s.advances.reduce((a, adv) => a + adv.amount, 0), 0)
  const monthlyIncome = entries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0)
  const monthlyExpense = entries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0)

  const stats = [
    {
      title: "Total Staff",
      value: staff.length,
      icon: Users,
      change: "+2 this month",
      changeType: "up",
      color: "from-primary to-accent"
    },
    {
      title: "Monthly Salaries",
      value: `₹${totalSalaries.toLocaleString()}`,
      icon: Wallet,
      change: "Due on 1st",
      changeType: "neutral",
      color: "from-accent to-chart-2"
    },
    {
      title: "Pending Advances",
      value: `₹${totalAdvances.toLocaleString()}`,
      icon: CreditCard,
      change: `${staff.filter(s => s.advances.length > 0).length} staff`,
      changeType: "down",
      color: "from-chart-3 to-chart-4"
    },
    {
      title: "Net Profit",
      value: `₹${(monthlyIncome - monthlyExpense).toLocaleString()}`,
      icon: TrendingUp,
      change: `${Math.round(((monthlyIncome - monthlyExpense) / monthlyIncome) * 100)}% margin`,
      changeType: "up",
      color: "from-chart-4 to-chart-5"
    }
  ]

  return (
    <DashboardLayout 
      title="Admin Dashboard" 
      subtitle={currentRestaurant?.name || "Staff management and financial overview"}
    >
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

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Staff Overview */}
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle>Staff Overview</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent>
            <div className="space-y-4">
              {staff.slice(0, 5).map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">
                        {member.name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">₹{member.salary.toLocaleString()}</p>
                    {member.advances.length > 0 && (
                      <p className="text-xs text-destructive">
                        Advance: ₹{member.advances.reduce((a, adv) => a + adv.amount, 0).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCardContent>
        </GlassCard>

        {/* Financial Summary */}
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle>Financial Summary</GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Total Income</span>
                  <TrendingUp className="w-4 h-4 text-accent" />
                </div>
                <p className="text-2xl font-bold text-accent">₹{monthlyIncome.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Total Expenses</span>
                  <ArrowDownRight className="w-4 h-4 text-destructive" />
                </div>
                <p className="text-2xl font-bold text-destructive">₹{monthlyExpense.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Net Profit</span>
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <p className="text-2xl font-bold text-primary">₹{(monthlyIncome - monthlyExpense).toLocaleString()}</p>
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>
    </DashboardLayout>
  )
}
