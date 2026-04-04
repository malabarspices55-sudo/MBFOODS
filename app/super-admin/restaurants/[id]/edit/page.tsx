"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { Store, User, Phone, MapPin, Palette, ArrowLeft, Save, Power } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardDescription, GlassCardContent, GlassCardFooter } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useDashboard } from "@/lib/dashboard-context"

const themeColors = [
  { name: "Cyan", value: "#0ea5e9" },
  { name: "Emerald", value: "#10b981" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Indigo", value: "#6366f1" },
  { name: "Pink", value: "#ec4899" },
  { name: "Teal", value: "#14b8a6" },
  { name: "Orange", value: "#f97316" },
]

export default function EditRestaurantPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { restaurants, setRestaurants } = useDashboard()
  
  const restaurant = restaurants.find(r => r.id === resolvedParams.id)
  
  const [formData, setFormData] = useState({
    name: "",
    ownerName: "",
    mobile: "",
    location: "",
    themeColor: "#0ea5e9",
    isActive: true
  })
  const [isLoading, setIsLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (restaurant) {
      setFormData({
        name: restaurant.name,
        ownerName: restaurant.ownerName,
        mobile: restaurant.mobile,
        location: restaurant.location,
        themeColor: restaurant.themeColor,
        isActive: restaurant.isActive
      })
    }
  }, [restaurant])

  if (!restaurant) {
    return (
      <DashboardLayout title="Restaurant Not Found" subtitle="The requested restaurant does not exist">
        <GlassCard className="text-center py-12">
          <Store className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">Restaurant not found</p>
          <Button onClick={() => router.push("/super-admin/restaurants")} variant="outline">
            Back to Restaurants
          </Button>
        </GlassCard>
      </DashboardLayout>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise(resolve => setTimeout(resolve, 800))

    setRestaurants(prev =>
      prev.map(r =>
        r.id === resolvedParams.id
          ? { ...r, ...formData }
          : r
      )
    )
    
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
    setIsLoading(false)
  }

  const toggleStatus = () => {
    setFormData(prev => ({ ...prev, isActive: !prev.isActive }))
  }

  return (
    <DashboardLayout 
      title={`Edit ${restaurant.name}`} 
      subtitle={`Restaurant ID: ${restaurant.id}`}
    >
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/super-admin/restaurants")}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Restaurants
        </Button>
      </div>

      <div className="max-w-2xl">
        <GlassCard>
          <GlassCardHeader>
            <div className="flex items-center justify-between">
              <div>
                <GlassCardTitle>Restaurant Details</GlassCardTitle>
                <GlassCardDescription>
                  Modify the restaurant information and settings
                </GlassCardDescription>
              </div>
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: formData.themeColor + "30" }}
              >
                <Store className="w-6 h-6" style={{ color: formData.themeColor }} />
              </div>
            </div>
          </GlassCardHeader>

          <GlassCardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Status Toggle */}
              <div className="p-4 rounded-xl bg-secondary/20 border border-border/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Power className={`w-5 h-5 ${formData.isActive ? "text-accent" : "text-destructive"}`} />
                    <div>
                      <p className="font-medium text-foreground">Restaurant Status</p>
                      <p className="text-sm text-muted-foreground">
                        {formData.isActive ? "Restaurant is currently active" : "Restaurant is currently inactive"}
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={formData.isActive}
                    onCheckedChange={toggleStatus}
                    className="data-[state=checked]:bg-accent"
                  />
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
                <div className="grid grid-cols-5 gap-3">
                  {themeColors.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, themeColor: color.value }))}
                      className={`w-full aspect-square rounded-xl transition-all relative group ${
                        formData.themeColor === color.value
                          ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-105"
                          : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    >
                      <span className="absolute inset-x-0 -bottom-6 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity truncate">
                        {color.name}
                      </span>
                    </button>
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
                  className={`ml-auto font-semibold transition-all ${
                    saved 
                      ? "bg-accent text-white" 
                      : "glass-button text-foreground hover:opacity-90"
                  }`}
                >
                  {isLoading ? (
                    "Saving..."
                  ) : saved ? (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Saved!
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </GlassCardFooter>
            </form>
          </GlassCardContent>
        </GlassCard>
      </div>
    </DashboardLayout>
  )
}
