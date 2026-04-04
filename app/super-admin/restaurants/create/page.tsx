"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Store, User, Phone, MapPin, Palette, Copy, Check } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardDescription, GlassCardContent, GlassCardFooter } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useDashboard, Restaurant } from "@/lib/dashboard-context"

const themeColors = [
  { name: "Cyan", value: "#0ea5e9" },
  { name: "Emerald", value: "#10b981" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Blue", value: "#3b82f6" },
]

export default function CreateRestaurantPage() {
  const router = useRouter()
  const { restaurants, setRestaurants } = useDashboard()
  
  const [formData, setFormData] = useState({
    name: "",
    ownerName: "",
    mobile: "",
    location: "",
    themeColor: "#0ea5e9"
  })
  const [copied, setCopied] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const generatedId = `REST-${String(restaurants.length + 1).padStart(3, "0")}`

  const handleCopyId = () => {
    navigator.clipboard.writeText(generatedId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 800))

    const newRestaurant: Restaurant = {
      id: generatedId,
      name: formData.name,
      ownerName: formData.ownerName,
      mobile: formData.mobile,
      location: formData.location,
      themeColor: formData.themeColor,
      isActive: true,
      createdAt: new Date()
    }

    setRestaurants(prev => [...prev, newRestaurant])
    router.push("/super-admin/restaurants")
    setIsLoading(false)
  }

  return (
    <DashboardLayout title="Create Restaurant" subtitle="Add a new restaurant to the system">
      <div className="max-w-2xl">
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle>Restaurant Details</GlassCardTitle>
            <GlassCardDescription>
              Fill in the information below to create a new restaurant
            </GlassCardDescription>
          </GlassCardHeader>

          <GlassCardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Auto-generated ID */}
              <div className="space-y-2">
                <Label className="text-foreground/80">Restaurant ID (Auto-generated)</Label>
                <div className="flex gap-2">
                  <div className="flex-1 h-12 px-4 flex items-center rounded-xl bg-secondary/30 border border-border/30 font-mono text-primary">
                    {generatedId}
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCopyId}
                    className="h-12 w-12 glass-input border-border"
                  >
                    {copied ? <Check className="w-5 h-5 text-accent" /> : <Copy className="w-5 h-5" />}
                  </Button>
                </div>
              </div>

              {/* Restaurant Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground/80">Restaurant Name</Label>
                <div className="relative">
                  <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="name"
                    placeholder="Enter restaurant name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                    required
                  />
                </div>
              </div>

              {/* Owner Name */}
              <div className="space-y-2">
                <Label htmlFor="ownerName" className="text-foreground/80">Owner Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="ownerName"
                    placeholder="Enter owner name"
                    value={formData.ownerName}
                    onChange={(e) => setFormData(prev => ({ ...prev, ownerName: e.target.value }))}
                    className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                    required
                  />
                </div>
              </div>

              {/* Mobile */}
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

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className="text-foreground/80">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="location"
                    placeholder="City, State"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                    required
                  />
                </div>
              </div>

              {/* Theme Color */}
              <div className="space-y-3">
                <Label className="text-foreground/80 flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Theme Color
                </Label>
                <div className="flex flex-wrap gap-3">
                  {themeColors.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, themeColor: color.value }))}
                      className={`w-12 h-12 rounded-xl transition-all ${
                        formData.themeColor === color.value
                          ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                          : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              <GlassCardFooter className="px-0 pt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="glass-input border-border hover:bg-secondary/50"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="ml-auto glass-button text-foreground font-semibold hover:opacity-90"
                >
                  {isLoading ? "Creating..." : "Create Restaurant"}
                </Button>
              </GlassCardFooter>
            </form>
          </GlassCardContent>
        </GlassCard>
      </div>
    </DashboardLayout>
  )
}
