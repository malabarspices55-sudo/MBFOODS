"use client"

import * as React from "react"

export type UserRole = "super-admin" | "admin" | "owner" | "user" | null

export interface Restaurant {
  id: string
  name: string
  ownerName: string
  mobile: string
  location: string
  isActive: boolean
  themeColor: string
  createdAt: Date
}

export interface Staff {
  id: string
  name: string
  role: string
  mobile: string
  salary: number
  joinDate: Date
  restaurantId: string
  advances: { amount: number; date: Date; reason: string }[]
}

export interface DailyEntry {
  id: string
  restaurantId: string
  date: Date
  category: string
  description: string
  amount: number
  paymentMethod: "cash" | "phonepe" | "card" | "other"
  type: "expense" | "income"
  createdBy: string
}

interface DashboardContextType {
  currentRole: UserRole
  setCurrentRole: (role: UserRole) => void
  currentRestaurant: Restaurant | null
  setCurrentRestaurant: (restaurant: Restaurant | null) => void
  restaurants: Restaurant[]
  setRestaurants: React.Dispatch<React.SetStateAction<Restaurant[]>>
  staff: Staff[]
  setStaff: React.Dispatch<React.SetStateAction<Staff[]>>
  entries: DailyEntry[]
  setEntries: React.Dispatch<React.SetStateAction<DailyEntry[]>>
  isLoggedIn: boolean
  setIsLoggedIn: (value: boolean) => void
}

const DashboardContext = React.createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = React.useState<UserRole>(null)
  const [currentRestaurant, setCurrentRestaurant] = React.useState<Restaurant | null>(null)
  const [isLoggedIn, setIsLoggedIn] = React.useState(false)
  const [restaurants, setRestaurants] = React.useState<Restaurant[]>([
    {
      id: "REST-001",
      name: "Spice Garden",
      ownerName: "Rahul Kumar",
      mobile: "+91 98765 43210",
      location: "Mumbai, Maharashtra",
      isActive: true,
      themeColor: "#0ea5e9",
      createdAt: new Date("2024-01-15")
    },
    {
      id: "REST-002",
      name: "The Food Studio",
      ownerName: "Priya Sharma",
      mobile: "+91 87654 32109",
      location: "Delhi, NCR",
      isActive: true,
      themeColor: "#10b981",
      createdAt: new Date("2024-02-20")
    },
    {
      id: "REST-003",
      name: "Coastal Flavors",
      ownerName: "Mohammed Ali",
      mobile: "+91 76543 21098",
      location: "Chennai, Tamil Nadu",
      isActive: false,
      themeColor: "#f59e0b",
      createdAt: new Date("2024-03-10")
    }
  ])
  const [staff, setStaff] = React.useState<Staff[]>([
    {
      id: "STAFF-001",
      name: "Amit Singh",
      role: "Chef",
      mobile: "+91 98765 11111",
      salary: 35000,
      joinDate: new Date("2024-01-20"),
      restaurantId: "REST-001",
      advances: [{ amount: 5000, date: new Date("2024-03-01"), reason: "Medical Emergency" }]
    },
    {
      id: "STAFF-002",
      name: "Sunita Devi",
      role: "Server",
      mobile: "+91 98765 22222",
      salary: 18000,
      joinDate: new Date("2024-02-15"),
      restaurantId: "REST-001",
      advances: []
    },
    {
      id: "STAFF-003",
      name: "Rajesh Kumar",
      role: "Manager",
      mobile: "+91 98765 33333",
      salary: 45000,
      joinDate: new Date("2024-01-10"),
      restaurantId: "REST-001",
      advances: [{ amount: 10000, date: new Date("2024-02-15"), reason: "House Rent" }]
    }
  ])
  const [entries, setEntries] = React.useState<DailyEntry[]>([
    {
      id: "ENT-001",
      restaurantId: "REST-001",
      date: new Date(),
      category: "Food Supplies",
      description: "Vegetables and groceries",
      amount: 5500,
      paymentMethod: "cash",
      type: "expense",
      createdBy: "user"
    },
    {
      id: "ENT-002",
      restaurantId: "REST-001",
      date: new Date(),
      category: "Utilities",
      description: "Electricity bill",
      amount: 8200,
      paymentMethod: "phonepe",
      type: "expense",
      createdBy: "user"
    },
    {
      id: "ENT-003",
      restaurantId: "REST-001",
      date: new Date(),
      category: "Sales",
      description: "Daily sales revenue",
      amount: 45000,
      paymentMethod: "cash",
      type: "income",
      createdBy: "user"
    },
    {
      id: "ENT-004",
      restaurantId: "REST-001",
      date: new Date(),
      category: "Sales",
      description: "Online orders",
      amount: 22000,
      paymentMethod: "phonepe",
      type: "income",
      createdBy: "user"
    }
  ])

  return (
    <DashboardContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        currentRestaurant,
        setCurrentRestaurant,
        restaurants,
        setRestaurants,
        staff,
        setStaff,
        entries,
        setEntries,
        isLoggedIn,
        setIsLoggedIn
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = React.useContext(DashboardContext)
  if (context === undefined) {
    throw new Error("useDashboard must be used within a DashboardProvider")
  }
  return context
}
