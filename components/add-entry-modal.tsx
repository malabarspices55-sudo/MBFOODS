"use client"

import { useState } from "react"
import { X, FileText, DollarSign, Tag, CreditCard } from "lucide-react"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent, GlassCardFooter } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useDashboard, DailyEntry } from "@/lib/dashboard-context"

const categories = [
  "Food Supplies",
  "Utilities",
  "Rent",
  "Staff Salary",
  "Marketing",
  "Equipment",
  "Sales",
  "Online Orders",
  "Catering",
  "Other"
]

const paymentMethods = [
  { id: "cash", label: "Cash", icon: DollarSign },
  { id: "phonepe", label: "PhonePe", icon: CreditCard },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "other", label: "Other", icon: Tag }
]

interface AddEntryModalProps {
  open: boolean
  onClose: () => void
}

export function AddEntryModal({ open, onClose }: AddEntryModalProps) {
  const { entries, setEntries, currentRestaurant } = useDashboard()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    category: "",
    description: "",
    amount: "",
    paymentMethod: "cash" as "cash" | "phonepe" | "card" | "other",
    type: "expense" as "expense" | "income"
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 500))

    const newEntry: DailyEntry = {
      id: `ENT-${String(entries.length + 1).padStart(3, "0")}`,
      restaurantId: currentRestaurant?.id || "REST-001",
      date: new Date(),
      category: formData.category,
      description: formData.description,
      amount: parseFloat(formData.amount),
      paymentMethod: formData.paymentMethod,
      type: formData.type,
      createdBy: "user"
    }

    setEntries(prev => [newEntry, ...prev])
    setFormData({
      category: "",
      description: "",
      amount: "",
      paymentMethod: "cash",
      type: "expense"
    })
    setIsLoading(false)
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <GlassCard className="relative w-full max-w-lg animate-in fade-in zoom-in-95 duration-200">
        <GlassCardHeader className="flex-row items-center justify-between">
          <GlassCardTitle>Add New Entry</GlassCardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8 hover:bg-secondary/50"
          >
            <X className="w-5 h-5" />
          </Button>
        </GlassCardHeader>

        <GlassCardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Entry Type Toggle */}
            <div className="space-y-2">
              <Label className="text-foreground/80">Entry Type</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: "expense" }))}
                  className={`h-12 rounded-xl font-medium transition-all ${
                    formData.type === "expense"
                      ? "bg-destructive/20 text-destructive border border-destructive/30"
                      : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50"
                  }`}
                >
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type: "income" }))}
                  className={`h-12 rounded-xl font-medium transition-all ${
                    formData.type === "income"
                      ? "bg-accent/20 text-accent border border-accent/30"
                      : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50"
                  }`}
                >
                  Income
                </button>
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-foreground/80">Category</Label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                className="w-full h-12 px-4 rounded-xl glass-input text-foreground bg-transparent"
                required
              >
                <option value="" className="bg-background">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-background">{cat}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-foreground/80">Description</Label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="description"
                  placeholder="Enter description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                  required
                />
              </div>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-foreground/80">Amount (₹)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                  required
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <Label className="text-foreground/80">Payment Method</Label>
              <div className="grid grid-cols-4 gap-2">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, paymentMethod: method.id as typeof formData.paymentMethod }))}
                      className={`h-12 rounded-xl flex items-center justify-center gap-1 text-xs font-medium transition-all ${
                        formData.paymentMethod === method.id
                          ? "bg-primary/20 text-primary border border-primary/30"
                          : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{method.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <GlassCardFooter className="px-0 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="glass-input border-border hover:bg-secondary/50"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="ml-auto glass-button text-foreground font-semibold hover:opacity-90"
              >
                {isLoading ? "Adding..." : "Add Entry"}
              </Button>
            </GlassCardFooter>
          </form>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
