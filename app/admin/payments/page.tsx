"use client"

import { useState } from "react"
import { 
  CreditCard, 
  Wallet, 
  CheckCircle, 
  Clock,
  Download,
  Calendar
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { useDashboard } from "@/lib/dashboard-context"

export default function PaymentsPage() {
  const { staff, entries } = useDashboard()
  const [selectedMonth] = useState(new Date())

  const totalSalaries = staff.reduce((sum, s) => sum + s.salary, 0)
  const totalAdvances = staff.reduce((sum, s) => sum + s.advances.reduce((a, adv) => a + adv.amount, 0), 0)
  const netPayable = totalSalaries - totalAdvances

  const paymentStats = [
    {
      title: "Total Salaries",
      value: `₹${totalSalaries.toLocaleString()}`,
      icon: Wallet,
      color: "from-primary to-accent"
    },
    {
      title: "Total Advances",
      value: `₹${totalAdvances.toLocaleString()}`,
      icon: CreditCard,
      color: "from-destructive to-chart-5"
    },
    {
      title: "Net Payable",
      value: `₹${netPayable.toLocaleString()}`,
      icon: CheckCircle,
      color: "from-accent to-chart-2"
    }
  ]

  return (
    <DashboardLayout title="Payments" subtitle="Salary and payment tracking">
      {/* Month Selector */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-foreground">
              {selectedMonth.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
            </p>
            <p className="text-sm text-muted-foreground">Payment Period</p>
          </div>
        </div>
        <Button className="glass-button text-foreground font-semibold hover:opacity-90">
          <Download className="w-5 h-5 mr-2" />
          Generate PDF
        </Button>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {paymentStats.map((stat) => {
          const Icon = stat.icon
          return (
            <GlassCard key={stat.title} variant="hover">
              <GlassCardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </div>
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {/* Staff Payment Details */}
      <GlassCard>
        <GlassCardHeader className="flex-row items-center justify-between">
          <GlassCardTitle>Salary Breakdown</GlassCardTitle>
          <span className="text-sm text-muted-foreground">{staff.length} staff members</span>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Staff</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Role</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Salary</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Advance</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Net Payable</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member, index) => {
                  const advance = member.advances.reduce((a, adv) => a + adv.amount, 0)
                  const net = member.salary - advance
                  const isPaid = index % 3 === 0 // Mock payment status

                  return (
                    <tr key={member.id} className="border-b border-border/30 hover:bg-secondary/20 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                            <span className="text-xs font-semibold text-primary">
                              {member.name.split(" ").map(n => n[0]).join("")}
                            </span>
                          </div>
                          <span className="font-medium text-foreground">{member.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">{member.role}</td>
                      <td className="py-4 px-4 text-right text-foreground">₹{member.salary.toLocaleString()}</td>
                      <td className="py-4 px-4 text-right text-destructive">
                        {advance > 0 ? `-₹${advance.toLocaleString()}` : "-"}
                      </td>
                      <td className="py-4 px-4 text-right font-semibold text-accent">₹{net.toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <div className="flex justify-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                            isPaid 
                              ? "bg-accent/20 text-accent" 
                              : "bg-chart-4/20 text-chart-4"
                          }`}>
                            {isPaid ? (
                              <>
                                <CheckCircle className="w-3 h-3" />
                                Paid
                              </>
                            ) : (
                              <>
                                <Clock className="w-3 h-3" />
                                Pending
                              </>
                            )}
                          </span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="bg-secondary/20">
                  <td colSpan={2} className="py-4 px-4 font-semibold text-foreground">Total</td>
                  <td className="py-4 px-4 text-right font-semibold text-foreground">₹{totalSalaries.toLocaleString()}</td>
                  <td className="py-4 px-4 text-right font-semibold text-destructive">
                    {totalAdvances > 0 ? `-₹${totalAdvances.toLocaleString()}` : "-"}
                  </td>
                  <td className="py-4 px-4 text-right font-bold text-accent">₹{netPayable.toLocaleString()}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </GlassCardContent>
      </GlassCard>
    </DashboardLayout>
  )
}
