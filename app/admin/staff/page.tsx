"use client"

import { useState } from "react"
import { 
  Users, 
  Plus, 
  Search, 
  MoreVertical, 
  Edit, 
  Trash2, 
  Wallet,
  Phone,
  Calendar,
  X,
  User,
  DollarSign,
  Briefcase
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent, GlassCardFooter } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useDashboard, Staff } from "@/lib/dashboard-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function StaffManagementPage() {
  const { staff, setStaff, currentRestaurant } = useDashboard()
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showAdvanceModal, setShowAdvanceModal] = useState(false)
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null)

  const filteredStaff = staff.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.role.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const deleteStaff = (id: string) => {
    setStaff(prev => prev.filter(s => s.id !== id))
  }

  const openAdvanceModal = (staffMember: Staff) => {
    setSelectedStaff(staffMember)
    setShowAdvanceModal(true)
  }

  return (
    <DashboardLayout title="Staff Management" subtitle="Manage your restaurant staff">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search staff..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input pl-11 h-11 text-foreground placeholder:text-muted-foreground/50"
          />
        </div>
        <Button 
          onClick={() => setShowAddModal(true)}
          className="glass-button text-foreground font-semibold hover:opacity-90"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Staff
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.map((member) => {
          const totalAdvance = member.advances.reduce((a, adv) => a + adv.amount, 0)
          return (
            <GlassCard key={member.id} variant="hover">
              <GlassCardHeader>
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                    <span className="text-lg font-semibold text-primary">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="glass-card border-border">
                      <DropdownMenuItem className="cursor-pointer">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="cursor-pointer"
                        onClick={() => openAdvanceModal(member)}
                      >
                        <Wallet className="w-4 h-4 mr-2" />
                        Add Advance
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="cursor-pointer text-destructive focus:text-destructive"
                        onClick={() => deleteStaff(member.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <GlassCardTitle className="mt-4">{member.name}</GlassCardTitle>
                <p className="text-sm text-primary">{member.role}</p>
              </GlassCardHeader>
              <GlassCardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{member.mobile}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(member.joinDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span>
                </div>
                <div className="h-px bg-border/50 my-2" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Salary</span>
                  <span className="font-semibold text-foreground">₹{member.salary.toLocaleString()}</span>
                </div>
                {totalAdvance > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Pending Advance</span>
                    <span className="font-semibold text-destructive">₹{totalAdvance.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Net Payable</span>
                  <span className="font-semibold text-accent">₹{(member.salary - totalAdvance).toLocaleString()}</span>
                </div>
              </GlassCardContent>
            </GlassCard>
          )
        })}
      </div>

      {filteredStaff.length === 0 && (
        <GlassCard className="text-center py-12">
          <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No staff found</p>
        </GlassCard>
      )}

      {/* Add Staff Modal */}
      <AddStaffModal 
        open={showAddModal} 
        onClose={() => setShowAddModal(false)} 
      />

      {/* Add Advance Modal */}
      <AddAdvanceModal
        open={showAdvanceModal}
        onClose={() => {
          setShowAdvanceModal(false)
          setSelectedStaff(null)
        }}
        staff={selectedStaff}
      />
    </DashboardLayout>
  )
}

function AddStaffModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { staff, setStaff, currentRestaurant } = useDashboard()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    mobile: "",
    salary: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 500))

    const newStaff: Staff = {
      id: `STAFF-${String(staff.length + 1).padStart(3, "0")}`,
      name: formData.name,
      role: formData.role,
      mobile: formData.mobile,
      salary: parseFloat(formData.salary),
      joinDate: new Date(),
      restaurantId: currentRestaurant?.id || "REST-001",
      advances: []
    }

    setStaff(prev => [...prev, newStaff])
    setFormData({ name: "", role: "", mobile: "", salary: "" })
    setIsLoading(false)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <GlassCard className="relative w-full max-w-lg animate-in fade-in zoom-in-95 duration-200">
        <GlassCardHeader className="flex-row items-center justify-between">
          <GlassCardTitle>Add New Staff</GlassCardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="w-5 h-5" />
          </Button>
        </GlassCardHeader>
        <GlassCardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground/80">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="role" className="text-foreground/80">Role</Label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="role"
                  placeholder="e.g., Chef, Server, Manager"
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                  className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile" className="text-foreground/80">Mobile Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={formData.mobile}
                  onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value }))}
                  className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="salary" className="text-foreground/80">Monthly Salary (₹)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="salary"
                  type="number"
                  placeholder="0"
                  value={formData.salary}
                  onChange={(e) => setFormData(prev => ({ ...prev, salary: e.target.value }))}
                  className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                  required
                />
              </div>
            </div>
            <GlassCardFooter className="px-0 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="glass-input border-border">
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading} className="ml-auto glass-button text-foreground font-semibold">
                {isLoading ? "Adding..." : "Add Staff"}
              </Button>
            </GlassCardFooter>
          </form>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}

function AddAdvanceModal({ open, onClose, staff: selectedStaff }: { open: boolean; onClose: () => void; staff: Staff | null }) {
  const { setStaff } = useDashboard()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    amount: "",
    reason: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedStaff) return
    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 500))

    setStaff(prev => prev.map(s => {
      if (s.id === selectedStaff.id) {
        return {
          ...s,
          advances: [...s.advances, {
            amount: parseFloat(formData.amount),
            date: new Date(),
            reason: formData.reason
          }]
        }
      }
      return s
    }))

    setFormData({ amount: "", reason: "" })
    setIsLoading(false)
    onClose()
  }

  if (!open || !selectedStaff) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <GlassCard className="relative w-full max-w-md animate-in fade-in zoom-in-95 duration-200">
        <GlassCardHeader className="flex-row items-center justify-between">
          <GlassCardTitle>Add Advance for {selectedStaff.name}</GlassCardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="w-5 h-5" />
          </Button>
        </GlassCardHeader>
        <GlassCardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-foreground/80">Amount (₹)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  placeholder="0"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason" className="text-foreground/80">Reason</Label>
              <Input
                id="reason"
                placeholder="e.g., Medical Emergency, House Rent"
                value={formData.reason}
                onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
                className="glass-input h-12 text-foreground placeholder:text-muted-foreground/50"
                required
              />
            </div>
            <GlassCardFooter className="px-0 pt-4">
              <Button type="button" variant="outline" onClick={onClose} className="glass-input border-border">
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading} className="ml-auto glass-button text-foreground font-semibold">
                {isLoading ? "Adding..." : "Add Advance"}
              </Button>
            </GlassCardFooter>
          </form>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
