"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Store, Plus, Search, MoreVertical, Edit, Trash2, Power, ToggleLeft, ToggleRight, AlertTriangle } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { GlassCard, GlassCardHeader, GlassCardTitle, GlassCardContent } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { useDashboard } from "@/lib/dashboard-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function RestaurantsPage() {
  const router = useRouter()
  const { restaurants, setRestaurants } = useDashboard()
  const [searchQuery, setSearchQuery] = useState("")
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all")

  const filteredRestaurants = restaurants.filter((r) => {
    const matchesSearch = 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.ownerName.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesFilter = 
      filter === "all" ||
      (filter === "active" && r.isActive) ||
      (filter === "inactive" && !r.isActive)
    
    return matchesSearch && matchesFilter
  })

  const toggleRestaurantStatus = (id: string) => {
    setRestaurants(prev =>
      prev.map(r =>
        r.id === id ? { ...r, isActive: !r.isActive } : r
      )
    )
  }

  const deleteRestaurant = (id: string) => {
    setRestaurants(prev => prev.filter(r => r.id !== id))
    setDeleteConfirm(null)
  }

  const activeCount = restaurants.filter(r => r.isActive).length
  const inactiveCount = restaurants.filter(r => !r.isActive).length

  return (
    <DashboardLayout title="Restaurants" subtitle="Manage all restaurants in the system">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`p-4 rounded-xl transition-all ${
            filter === "all" 
              ? "bg-primary/20 border-2 border-primary" 
              : "bg-secondary/20 border border-border/30 hover:bg-secondary/40"
          }`}
        >
          <p className="text-2xl font-bold text-foreground">{restaurants.length}</p>
          <p className="text-sm text-muted-foreground">Total Restaurants</p>
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`p-4 rounded-xl transition-all ${
            filter === "active" 
              ? "bg-accent/20 border-2 border-accent" 
              : "bg-secondary/20 border border-border/30 hover:bg-secondary/40"
          }`}
        >
          <p className="text-2xl font-bold text-accent">{activeCount}</p>
          <p className="text-sm text-muted-foreground">Active</p>
        </button>
        <button
          onClick={() => setFilter("inactive")}
          className={`p-4 rounded-xl transition-all ${
            filter === "inactive" 
              ? "bg-destructive/20 border-2 border-destructive" 
              : "bg-secondary/20 border border-border/30 hover:bg-secondary/40"
          }`}
        >
          <p className="text-2xl font-bold text-destructive">{inactiveCount}</p>
          <p className="text-sm text-muted-foreground">Inactive</p>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search restaurants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input pl-11 h-11 text-foreground placeholder:text-muted-foreground/50"
          />
        </div>
        <Link href="/super-admin/restaurants/create">
          <Button className="glass-button text-foreground font-semibold hover:opacity-90">
            <Plus className="w-5 h-5 mr-2" />
            Add Restaurant
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRestaurants.map((restaurant) => (
          <GlassCard key={restaurant.id} variant="hover">
            <GlassCardHeader>
              <div className="flex items-start justify-between">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: restaurant.themeColor + "30" }}
                >
                  <Store className="w-6 h-6" style={{ color: restaurant.themeColor }} />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="glass-card border-border">
                    <DropdownMenuItem 
                      className="cursor-pointer"
                      onClick={() => router.push(`/super-admin/restaurants/${restaurant.id}/edit`)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Details
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      className="cursor-pointer"
                      onClick={() => toggleRestaurantStatus(restaurant.id)}
                    >
                      {restaurant.isActive ? (
                        <>
                          <ToggleLeft className="w-4 h-4 mr-2" />
                          Deactivate
                        </>
                      ) : (
                        <>
                          <ToggleRight className="w-4 h-4 mr-2" />
                          Activate
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={() => setDeleteConfirm(restaurant.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <GlassCardTitle className="mt-4">{restaurant.name}</GlassCardTitle>
            </GlassCardHeader>
            <GlassCardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Owner</span>
                <span className="text-foreground">{restaurant.ownerName}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Location</span>
                <span className="text-foreground">{restaurant.location}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">ID</span>
                <span className="font-mono text-primary">{restaurant.id}</span>
              </div>
              
              {/* Active/Inactive Toggle */}
              <div className="flex items-center justify-between text-sm pt-2 border-t border-border/30">
                <div className="flex items-center gap-2">
                  <Power className={`w-4 h-4 ${restaurant.isActive ? "text-accent" : "text-destructive"}`} />
                  <span className={restaurant.isActive ? "text-accent font-medium" : "text-destructive font-medium"}>
                    {restaurant.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <Switch
                  checked={restaurant.isActive}
                  onCheckedChange={() => toggleRestaurantStatus(restaurant.id)}
                  className="data-[state=checked]:bg-accent"
                />
              </div>
              
              {/* Theme Color Display */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Theme Color</span>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-6 h-6 rounded-lg border border-border/50"
                    style={{ backgroundColor: restaurant.themeColor }}
                  />
                  <span className="text-xs font-mono text-muted-foreground">{restaurant.themeColor}</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-3 border-t border-border/30">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full glass-input border-border hover:bg-secondary/50"
                  onClick={() => router.push(`/super-admin/restaurants/${restaurant.id}/edit`)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Restaurant
                </Button>
              </div>
            </GlassCardContent>
          </GlassCard>
        ))}
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent className="glass-card border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Are you sure you want to delete this restaurant? This action cannot be undone 
              and will remove all associated data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => deleteConfirm && deleteRestaurant(deleteConfirm)}
            >
              Delete Restaurant
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {filteredRestaurants.length === 0 && (
        <GlassCard className="text-center py-12">
          <Store className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No restaurants found</p>
        </GlassCard>
      )}
    </DashboardLayout>
  )
}
