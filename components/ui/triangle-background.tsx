"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TriangleBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  showMesh?: boolean
}

export function TriangleBackground({ 
  className, 
  showMesh = true,
  children, 
  ...props 
}: TriangleBackgroundProps) {
  return (
    <div 
      className={cn(
        "min-h-screen bg-background triangle-pattern relative overflow-hidden",
        showMesh && "gradient-mesh",
        className
      )}
      {...props}
    >
      {/* Floating triangles decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg 
          className="absolute top-20 left-10 w-32 h-32 text-primary/10 animate-pulse"
          viewBox="0 0 100 100"
        >
          <polygon points="50,10 90,90 10,90" fill="currentColor" />
        </svg>
        <svg 
          className="absolute top-40 right-20 w-24 h-24 text-accent/10 animate-pulse delay-300"
          viewBox="0 0 100 100"
        >
          <polygon points="50,10 90,90 10,90" fill="currentColor" />
        </svg>
        <svg 
          className="absolute bottom-32 left-1/4 w-20 h-20 text-primary/5 animate-pulse delay-500"
          viewBox="0 0 100 100"
        >
          <polygon points="50,10 90,90 10,90" fill="currentColor" />
        </svg>
        <svg 
          className="absolute bottom-20 right-1/3 w-28 h-28 text-accent/8 animate-pulse delay-700"
          viewBox="0 0 100 100"
        >
          <polygon points="50,10 90,90 10,90" fill="currentColor" />
        </svg>
      </div>
      {children}
    </div>
  )
}
