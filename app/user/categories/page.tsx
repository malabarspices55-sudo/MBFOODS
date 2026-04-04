"use client"

import { 
  UtensilsCrossed, 
  Zap, 
  Home, 
  Users, 
  Megaphone, 
  Wrench,
  ShoppingCart,
  Smartphone,
  PartyPopper,
  HelpCircle
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { useDashboard } from "@/lib/dashboard-context"

const categoryIcons: Record<string, React.ElementType> = {
  "Food Supplies": UtensilsCrossed,
  "Utilities": Zap,
  "Rent": Home,
  "Staff Salary": Users,
  "Marketing": Megaphone,
  "Equipment": Wrench,
  "Sales": ShoppingCart,
  "Online Orders": Smartphone,
  "Catering": PartyPopper,
  "Other": HelpCircle
}

const categoryColors: Record<string, string> = {
  "Food Supplies": "from-chart-5 to-destructive",
  "Utilities": "from-chart-4 to-chart-5",
  "Rent": "from-chart-3 to-chart-4",
  "Staff Salary": "from-primary to-accent",
  "Marketing": "from-accent to-chart-2",
  "Equipment": "from-chart-2 to-chart-3",
  "Sales": "from-accent to-chart-2",
  "Online Orders": "from-primary to-chart-1",
  "Catering": "from-chart-4 to-chart-5",
  "Other": "from-muted to-secondary"
}

export default function CategoriesPage() {
  const { entries } = useDashboard()

  // Calculate totals by category
  const categoryTotals = entries.reduce((acc, entry) => {
    if (!acc[entry.category]) {
      acc[entry.category] = { income: 0, expense: 0, count: 0 }
    }
    if (entry.type === "income") {
      acc[entry.category].income += entry.amount
    } else {
      acc[entry.category].expense += entry.amount
    }
    acc[entry.category].count++
    return acc
  }, {} as Record<string, { income: number; expense: number; count: number }>)

  const categories = Object.entries(categoryTotals).map(([name, data]) => ({
    name,
    ...data,
    icon: categoryIcons[name] || HelpCircle,
    color: categoryColors[name] || "from-muted to-secondary"
  }))

  return (
    <DashboardLayout title="Categories" subtitle="Overview of spending and income by category">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = category.icon
          const netAmount = category.income - category.expense
          return (
            <GlassCard key={category.name} variant="hover">
              <GlassCardHeader>
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs text-muted-foreground">{category.count} entries</span>
                </div>
                <GlassCardTitle className="mt-4">{category.name}</GlassCardTitle>
              </GlassCardHeader>
              <GlassCardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Income</span>
                  <span className="text-accent font-medium">+₹{category.income.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Expense</span>
                  <span className="text-destructive font-medium">-₹{category.expense.toLocaleString()}</span>
                </div>
                <div className="h-px bg-border/50" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Net</span>
                  <span className={`font-semibold ${netAmount >= 0 ? "text-accent" : "text-destructive"}`}>
                    {netAmount >= 0 ? "+" : ""}₹{netAmount.toLocaleString()}
                  </span>
                </div>
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {categories.length === 0 && (
        <GlassCard className="text-center py-12">
          <HelpCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No categories with entries yet</p>
        </GlassCard>
      )}
    </DashboardLayout>
  )
}
