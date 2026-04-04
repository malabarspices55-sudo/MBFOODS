"use client"

import { useState } from "react"
import { 
  TrendingUp, 
  TrendingDown, 
  Plus,
  Search,
  Filter,
  Calendar
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useDashboard } from "@/lib/dashboard-context"
import { AddEntryModal } from "@/components/add-entry-modal"

export default function EntriesPage() {
  const { entries } = useDashboard()
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<"all" | "income" | "expense">("all")

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === "all" || entry.type === filterType
    return matchesSearch && matchesType
  })

  // Group entries by date
  const groupedEntries = filteredEntries.reduce((groups, entry) => {
    const date = new Date(entry.date).toDateString()
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(entry)
    return groups
  }, {} as Record<string, typeof entries>)

  return (
    <DashboardLayout title="Daily Entries" subtitle="View and manage all your entries">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search entries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-input pl-11 h-11 text-foreground placeholder:text-muted-foreground/50"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={filterType === "all" ? "default" : "outline"}
              onClick={() => setFilterType("all")}
              className={filterType === "all" ? "glass-button text-foreground" : "glass-input border-border"}
              size="sm"
            >
              All
            </Button>
            <Button
              variant={filterType === "income" ? "default" : "outline"}
              onClick={() => setFilterType("income")}
              className={filterType === "income" ? "bg-accent/20 text-accent border-accent/30" : "glass-input border-border"}
              size="sm"
            >
              Income
            </Button>
            <Button
              variant={filterType === "expense" ? "default" : "outline"}
              onClick={() => setFilterType("expense")}
              className={filterType === "expense" ? "bg-destructive/20 text-destructive border-destructive/30" : "glass-input border-border"}
              size="sm"
            >
              Expense
            </Button>
          </div>
        </div>
        <Button 
          onClick={() => setShowAddModal(true)}
          className="glass-button text-foreground font-semibold hover:opacity-90"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Entry
        </Button>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedEntries).map(([date, dateEntries]) => {
          const totalIncome = dateEntries.filter(e => e.type === "income").reduce((sum, e) => sum + e.amount, 0)
          const totalExpense = dateEntries.filter(e => e.type === "expense").reduce((sum, e) => sum + e.amount, 0)

          return (
            <GlassCard key={date}>
              <GlassCardHeader className="flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <GlassCardTitle className="text-lg">
                      {new Date(date).toLocaleDateString("en-IN", { 
                        weekday: "long", 
                        month: "short", 
                        day: "numeric" 
                      })}
                    </GlassCardTitle>
                    <p className="text-sm text-muted-foreground">{dateEntries.length} entries</p>
                  </div>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-accent">+₹{totalIncome.toLocaleString()}</span>
                  <span className="text-destructive">-₹{totalExpense.toLocaleString()}</span>
                </div>
              </GlassCardHeader>
              <GlassCardContent>
                <div className="space-y-3">
                  {dateEntries.map((entry) => (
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
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {filteredEntries.length === 0 && (
        <GlassCard className="text-center py-12">
          <Filter className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No entries found</p>
        </GlassCard>
      )}

      <AddEntryModal open={showAddModal} onClose={() => setShowAddModal(false)} />
    </DashboardLayout>
  )
}
