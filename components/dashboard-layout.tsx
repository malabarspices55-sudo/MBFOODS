"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { TriangleBackground } from "@/components/ui/triangle-background"

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
  subtitle?: string
}

export function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background triangle-pattern gradient-mesh">
      <DashboardSidebar />
      <main className="ml-64 min-h-screen">
        <div className="p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">{title}</h1>
            {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
          </header>
          {children}
        </div>
      </main>
    </div>
  )
}
