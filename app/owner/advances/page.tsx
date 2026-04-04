"use client"

import { 
  Wallet, 
  Users,
  Calendar,
  Eye
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { useDashboard } from "@/lib/dashboard-context"

export default function OwnerAdvancesPage() {
  const { staff } = useDashboard()

  const staffWithAdvances = staff.filter(s => s.advances.length > 0)
  const totalAdvances = staff.reduce((sum, s) => sum + s.advances.reduce((a, adv) => a + adv.amount, 0), 0)

  return (
    <DashboardLayout title="Staff Advances" subtitle="Overview of all pending advances">
      {/* View Only Badge */}
      <div className="mb-6 flex items-center gap-2 text-muted-foreground">
        <Eye className="w-4 h-4" />
        <span className="text-sm">View-only access</span>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard variant="hover">
          <GlassCardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-destructive to-chart-5 flex items-center justify-center">
                <Wallet className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-destructive">₹{totalAdvances.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Total Pending Advances</p>
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard variant="hover">
          <GlassCardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{staffWithAdvances.length}</p>
                <p className="text-sm text-muted-foreground">Staff with Advances</p>
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard variant="hover">
          <GlassCardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-chart-2 flex items-center justify-center">
                <Wallet className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ₹{staffWithAdvances.length > 0 ? Math.round(totalAdvances / staffWithAdvances.length).toLocaleString() : 0}
                </p>
                <p className="text-sm text-muted-foreground">Average Advance</p>
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>

      {/* Staff Advances List */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Advance Details by Staff</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          {staffWithAdvances.length > 0 ? (
            <div className="space-y-6">
              {staffWithAdvances.map((member) => {
                const totalMemberAdvance = member.advances.reduce((a, adv) => a + adv.amount, 0)
                return (
                  <div key={member.id} className="p-4 rounded-xl bg-secondary/20">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                          <span className="text-sm font-semibold text-primary">
                            {member.name.split(" ").map(n => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{member.name}</p>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-destructive">₹{totalMemberAdvance.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Total Advance</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      {member.advances.map((advance, index) => (
                        <div 
                          key={index}
                          className="flex items-center justify-between p-3 rounded-lg bg-background/50"
                        >
                          <div className="flex items-center gap-3">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {new Date(advance.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric"
                              })}
                            </span>
                            <span className="text-sm text-foreground">{advance.reason}</span>
                          </div>
                          <span className="font-semibold text-destructive">₹{advance.amount.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Monthly Salary: ₹{member.salary.toLocaleString()}</span>
                      <span className="text-accent font-semibold">
                        Net Payable: ₹{(member.salary - totalMemberAdvance).toLocaleString()}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Wallet className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No pending advances</p>
            </div>
          )}
        </GlassCardContent>
      </GlassCard>
    </DashboardLayout>
  )
}
