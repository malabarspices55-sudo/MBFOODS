"use client"

import { useState } from "react"
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  CreditCard, 
  DollarSign,
  Plus,
  Receipt
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { useDashboard, DailyEntry } from "@/lib/dashboard-context"
import { AddEntryModal } from "@/components/add-entry-modal"

export default function UserDashboard() {
  const { entries, currentRestaurant } = useDashboard()
  const [showAddModal, setShowAddModal] = useState(false)

  const todayEntries = entries.filter(e => {
    const today = new Date()
    const entryDate = new Date(e.date)
    return entryDate.toDateString() === today.toDateString()
  })

  const totalIncome = todayEntries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0)
  const totalExpense = todayEntries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0)
  const cashTotal = todayEntries.filter(e => e.paymentMethod === "cash" && e.type === "income").reduce((sum, e) => sum + e.amount, 0)
  const phonePeTotal = todayEntries.filter(e => e.paymentMethod === "phonepe" && e.type === "income").reduce((sum, e) => sum + e.amount, 0)

  const stats = [
    {
      title: "Total Income",
      value: `₹${totalIncome.toLocaleString()}`,
      icon: TrendingUp,
      color: "from-accent to-chart-2",
      subtext: "Today"
    },
    {
      title: "Total Expenses",
      value: `₹${totalExpense.toLocaleString()}`,
      icon: TrendingDown,
      color: "from-destructive to-chart-5",
      subtext: "Today"
    },
    {
      title: "Cash Collection",
      value: `₹${cashTotal.toLocaleString()}`,
      icon: Wallet,
      color: "from-primary to-accent",
      subtext: "Today"
    },
    {
      title: "PhonePe Collection",
      value: `₹${phonePeTotal.toLocaleString()}`,
      icon: CreditCard,
      color: "from-chart-3 to-chart-4",
      subtext: "Today"
    }
  ]

  return (
    <DashboardLayout 
      title="Restaurant Dashboard" 
      subtitle={currentRestaurant?.name || "Daily entries and cash flow management"}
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
                  <span className="text-xs text-muted-foreground">{stat.subtext}</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {/* Add Entry Button */}
      <div className="flex justify-end mb-6">
        <Button 
          onClick={() => setShowAddModal(true)}
          className="glass-button text-foreground font-semibold hover:opacity-90"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Entry
        </Button>
      </div>

      {/* Today's Entries */}
      <GlassCard>
        <GlassCardHeader className="flex-row items-center justify-between">
          <GlassCardTitle>{"Today's Entries"}</GlassCardTitle>
          <span className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-IN", { 
              weekday: "long", 
              year: "numeric", 
              month: "long", 
              day: "numeric" 
            })}
          </span>
        </GlassCardHeader>
        <GlassCardContent>
          {todayEntries.length > 0 ? (
            <div className="space-y-3">
              {todayEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        entry.type === "income" 
                          ? "bg-accent/20" 
                          : "bg-destructive/20"
                      }`}
                    >
                      {entry.type === "income" ? (
                        <TrendingUp className="w-5 h-5 text-accent" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-destructive" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{entry.description}</p>
                      <p className="text-sm text-muted-foreground">{entry.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      entry.type === "income" ? "text-accent" : "text-destructive"
                    }`}>
                      {entry.type === "income" ? "+" : "-"}₹{entry.amount.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">{entry.paymentMethod}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Receipt className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No entries for today</p>
              <Button 
                onClick={() => setShowAddModal(true)}
                variant="outline"
                className="mt-4 glass-input border-border hover:bg-secondary/50"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add First Entry
              </Button>
            </div>
          )}
        </GlassCardContent>
      </GlassCard>

      <AddEntryModal open={showAddModal} onClose={() => setShowAddModal(false)} />
    </DashboardLayout>
  )
}
