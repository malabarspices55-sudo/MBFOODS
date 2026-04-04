"use client"

import { DashboardProvider } from "@/lib/dashboard-context"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      {children}
    </DashboardProvider>
  )
}
