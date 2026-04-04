"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, ShieldCheck, AlertCircle } from "lucide-react"
import { TriangleBackground } from "@/components/ui/triangle-background"
import { GlassCard, GlassCardHeader, GlassCardContent, GlassCardFooter } from "@/components/ui/glass-card"
import { BrandLogo } from "@/components/brand-logo"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useDashboard } from "@/lib/dashboard-context"

// Super Admin credentials (in production, this would be server-side authentication)
const SUPER_ADMIN_CREDENTIALS = {
  email: "superadmin@mbmetrics.com",
  password: "SuperAdmin@123"
}

export default function SuperAdminLoginPage() {
  const router = useRouter()
  const { setIsLoggedIn, setCurrentRole } = useDashboard()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)
    
    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Validate credentials
    if (email === SUPER_ADMIN_CREDENTIALS.email && password === SUPER_ADMIN_CREDENTIALS.password) {
      setIsLoggedIn(true)
      setCurrentRole("super-admin")
      router.push("/super-admin")
    } else {
      setError("Invalid credentials. Only Super Admin can access this portal.")
    }
    
    setIsLoading(false)
  }

  return (
    <TriangleBackground className="flex items-center justify-center p-4">
      <div className="w-full max-w-md relative z-10">
        <GlassCard className="p-8">
          <GlassCardHeader className="items-center text-center pb-6">
            <BrandLogo size="lg" showTagline />
            <div className="mt-6 flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/30">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Super Admin Portal</span>
            </div>
          </GlassCardHeader>

          <GlassCardContent>
            {error && (
              <div className="mb-4 flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground/80">Admin Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="superadmin@mbmetrics.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-input pl-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground/80">Admin Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="glass-input pl-11 pr-11 h-12 text-foreground placeholder:text-muted-foreground/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 glass-button text-foreground font-semibold hover:opacity-90 transition-all"
              >
                {isLoading ? "Authenticating..." : "Access Super Admin"}
              </Button>
            </form>

            <div className="mt-6 p-4 rounded-xl bg-secondary/20 border border-border/30">
              <p className="text-xs text-muted-foreground mb-2 font-medium">Demo Credentials:</p>
              <div className="space-y-1 text-xs font-mono">
                <p className="text-foreground/70">Email: superadmin@mbmetrics.com</p>
                <p className="text-foreground/70">Password: SuperAdmin@123</p>
              </div>
            </div>
          </GlassCardContent>

          <GlassCardFooter className="justify-center pt-6">
            <button 
              onClick={() => router.push("/")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Back to main login
            </button>
          </GlassCardFooter>
        </GlassCard>
      </div>
    </TriangleBackground>
  )
}
