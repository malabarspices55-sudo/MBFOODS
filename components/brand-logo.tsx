"use client"

import { cn } from "@/lib/utils"

interface BrandLogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
  showCredit?: boolean
}

export function BrandLogo({ 
  className, 
  size = "md",
  showTagline = false,
  showCredit = false
}: BrandLogoProps) {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl"
  }

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="flex items-center gap-2">
        {/* Triangle logo mark */}
        <div className="relative">
          <svg 
            className={cn(
              "text-primary",
              size === "sm" && "w-6 h-6",
              size === "md" && "w-8 h-8",
              size === "lg" && "w-12 h-12"
            )}
            viewBox="0 0 100 100"
          >
            <defs>
              <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(0.7 0.18 200)" />
                <stop offset="100%" stopColor="oklch(0.65 0.2 160)" />
              </linearGradient>
            </defs>
            <polygon points="50,5 95,90 5,90" fill="url(#logoGradient)" />
            <polygon points="50,25 75,75 25,75" fill="oklch(0.08 0.02 250)" opacity="0.3" />
          </svg>
        </div>
        <span className={cn(
          "font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent",
          sizeClasses[size]
        )}>
          MB Metrics
        </span>
      </div>
      {showTagline && (
        <p className="text-muted-foreground text-sm mt-1">AI in Your Hands</p>
      )}
      {showCredit && (
        <p className="text-muted-foreground/60 text-xs mt-2">
          by Navab Kalathil & Shaiban Raza
        </p>
      )}
    </div>
  )
}
