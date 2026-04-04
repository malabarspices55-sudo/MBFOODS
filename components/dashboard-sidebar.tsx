"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Store, 
  Users, 
  CreditCard, 
  FileText, 
  Settings, 
  LogOut,
  ChevronRight,
  PlusCircle,
  BarChart3,
  Wallet,
  UserCircle
} from "lucide-react"
import { cn } from "@/lib/utils"
import { BrandLogo } from "@/components/brand-logo"
import { useDashboard, UserRole } from "@/lib/dashboard-context"
import { useRouter } from "next/navigation"

interface NavItem {
  title: string
  href: string
  icon: React.ElementType
  roles: UserRole[]
}

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/super-admin", icon: LayoutDashboard, roles: ["super-admin"] },
  { title: "Restaurants", href: "/super-admin/restaurants", icon: Store, roles: ["super-admin"] },
  { title: "Create Restaurant", href: "/super-admin/restaurants/create", icon: PlusCircle, roles: ["super-admin"] },
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard, roles: ["admin"] },
  { title: "Staff Management", href: "/admin/staff", icon: Users, roles: ["admin"] },
  { title: "Payments", href: "/admin/payments", icon: CreditCard, roles: ["admin"] },
  { title: "Reports", href: "/admin/reports", icon: FileText, roles: ["admin"] },
  { title: "Dashboard", href: "/owner", icon: LayoutDashboard, roles: ["owner"] },
  { title: "Financial Overview", href: "/owner/finance", icon: BarChart3, roles: ["owner"] },
  { title: "Staff Advances", href: "/owner/advances", icon: Wallet, roles: ["owner"] },
  { title: "Dashboard", href: "/user", icon: LayoutDashboard, roles: ["user"] },
  { title: "Daily Entries", href: "/user/entries", icon: FileText, roles: ["user"] },
  { title: "Categories", href: "/user/categories", icon: Store, roles: ["user"] },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { currentRole, currentRestaurant, setCurrentRole, setIsLoggedIn } = useDashboard()

  const filteredNavItems = navItems.filter(item => item.roles.includes(currentRole))

  const handleLogout = () => {
    setCurrentRole(null)
    setIsLoggedIn(false)
    router.push("/")
  }

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-card border-r border-border/30 flex flex-col z-50">
      <div className="p-6 border-b border-border/30">
        <BrandLogo size="sm" />
        {currentRestaurant && currentRole !== "super-admin" && (
          <div className="mt-4 p-3 rounded-xl bg-secondary/30">
            <p className="text-xs text-muted-foreground">Current Restaurant</p>
            <p className="text-sm font-medium text-foreground truncate">{currentRestaurant.name}</p>
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                    isActive 
                      ? "bg-primary/20 text-primary border border-primary/30" 
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="flex-1">{item.title}</span>
                  {isActive && (
                    <svg className="w-4 h-4 text-primary" viewBox="0 0 100 100">
                      <polygon points="20,20 80,50 20,80" fill="currentColor" />
                    </svg>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-border/30">
        <button
          onClick={() => router.push("/select-role")}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all"
        >
          <UserCircle className="w-5 h-5" />
          <span>Switch Role</span>
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-all mt-1"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}
