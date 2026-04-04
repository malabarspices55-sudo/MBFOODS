"use client"

import { useRouter } from "next/navigation"
import { User, Shield, Crown, Settings } from "lucide-react"
import { TriangleBackground } from "@/components/ui/triangle-background"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardDescription, GlassCardContent } from "@/components/ui/glass-card"
import { BrandLogo } from "@/components/brand-logo"
import { useDashboard, UserRole } from "@/lib/dashboard-context"

const roles = [
  {
    id: "super-admin" as UserRole,
    title: "Super Admin",
    description: "Manage all restaurants, create new ones, and configure system settings",
    icon: Settings,
    color: "from-primary to-accent",
    path: "/super-admin"
  },
  {
    id: "admin" as UserRole,
    title: "Admin",
    description: "Manage staff, payments, salaries, and generate financial reports",
    icon: Shield,
    color: "from-accent to-chart-3",
    path: "/admin"
  },
  {
    id: "owner" as UserRole,
    title: "Owner",
    description: "View-only access to financial overview, reports, and staff advances",
    icon: Crown,
    color: "from-chart-4 to-chart-5",
    path: "/owner"
  },
  {
    id: "user" as UserRole,
    title: "Restaurant User",
    description: "Enter daily expenses, cash flow, and manage category-based entries",
    icon: User,
    color: "from-chart-1 to-chart-2",
    path: "/user"
  }
]

export default function SelectRolePage() {
  const router = useRouter()
  const { setCurrentRole, restaurants, setCurrentRestaurant } = useDashboard()

  const handleRoleSelect = (role: UserRole, path: string) => {
    setCurrentRole(role)
    if (role !== "super-admin" && restaurants.length > 0) {
      setCurrentRestaurant(restaurants[0])
    }
    router.push(path)
  }

  return (
    <TriangleBackground className="flex items-center justify-center p-4">
      <div className="w-full max-w-4xl relative z-10">
        <div className="text-center mb-8">
          <BrandLogo size="lg" showTagline className="mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-2">Select Your Role</h1>
          <p className="text-muted-foreground">Choose how you want to access the dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <GlassCard
                key={role.id}
                variant="hover"
                onClick={() => handleRoleSelect(role.id, role.path)}
                className="group cursor-pointer"
              >
                <GlassCardHeader>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <GlassCardTitle className="text-xl">{role.title}</GlassCardTitle>
                  <GlassCardDescription className="text-muted-foreground">
                    {role.description}
                  </GlassCardDescription>
                </GlassCardHeader>
                <GlassCardContent>
                  <div className="flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
                    <span>Access Dashboard</span>
                    <svg 
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
                      viewBox="0 0 100 100"
                    >
                      <polygon points="20,20 80,50 20,80" fill="currentColor" />
                    </svg>
                  </div>
                </GlassCardContent>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </TriangleBackground>
  )
}
