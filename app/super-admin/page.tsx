"use client"

import { Store, Users, TrendingUp, Activity } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { useDashboard } from "@/lib/dashboard-context"

export default function SuperAdminDashboard() {
  const { restaurants } = useDashboard()

  const activeRestaurants = restaurants.filter(r => r.isActive).length
  const totalRestaurants = restaurants.length

  const stats = [
    {
      title: "Total Restaurants",
      value: totalRestaurants,
      icon: Store,
      change: "+2 this month",
      color: "from-primary to-accent"
    },
    {
      title: "Active Restaurants",
      value: activeRestaurants,
      icon: Activity,
      change: `${Math.round((activeRestaurants / totalRestaurants) * 100)}% active`,
      color: "from-accent to-chart-2"
    },
    {
      title: "Total Users",
      value: 156,
      icon: Users,
      change: "+12 this week",
      color: "from-chart-3 to-chart-4"
    },
    {
      title: "Revenue Growth",
      value: "+23%",
      icon: TrendingUp,
      change: "vs last month",
      color: "from-chart-4 to-chart-5"
    }
  ]

  return (
    <DashboardLayout title="Super Admin Dashboard" subtitle="Manage all restaurants and system settings">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <GlassCard key={stat.title} variant="hover">
              <GlassCardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs text-muted-foreground">{stat.change}</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {/* Recent Restaurants */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Recent Restaurants</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="space-y-4">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: restaurant.themeColor + "30" }}
                  >
                    <Store className="w-5 h-5" style={{ color: restaurant.themeColor }} />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{restaurant.name}</p>
                    <p className="text-sm text-muted-foreground">{restaurant.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">{restaurant.ownerName}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      restaurant.isActive
                        ? "bg-accent/20 text-accent"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {restaurant.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCardContent>
      </GlassCard>
    </DashboardLayout>
  )
}
