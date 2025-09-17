"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { Home, FileText, Droplets, Bell, Settings, LogOut, Menu, X, Activity, Users, BarChart3 } from "lucide-react"

interface User {
  id: string
  email: string
  full_name: string | null
  role: "admin" | "health_worker" | "user"
}

interface DashboardNavigationProps {
  user?: User
  isDemoMode?: boolean
}

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: Home,
  },
  {
    name: "Health Reports",
    href: "/health-reports",
    icon: FileText,
  },
  {
    name: "Water Sources",
    href: "/water-sources",
    icon: Droplets,
  },
  {
    name: "Alerts",
    href: "/alerts",
    icon: Bell,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
]

const adminNavigation = [
  {
    name: "User Management",
    href: "/admin/users",
    icon: Users,
  },
  {
    name: "System Settings",
    href: "/admin/settings",
    icon: Settings,
  },
]

export function DashboardNavigation({ user, isDemoMode = false }: DashboardNavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const getNavHref = (href: string) => {
    if (isDemoMode && user) {
      return `/demo/${user.role}${href === "/" ? "" : href}`
    }
    return href
  }

  const canAccessAdmin = user?.role === "admin"

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-background"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-border">
            <Activity className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg">Smart Health</span>
          </div>

          {isDemoMode && user && (
            <div className="px-4 py-3 bg-muted/50 border-b border-border">
              <div className="text-sm">
                <p className="font-medium">{user.full_name}</p>
                <p className="text-muted-foreground capitalize">{user.role.replace("_", " ")}</p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const href = getNavHref(item.href)
              const isActive = pathname === href
              return (
                <Link
                  key={item.name}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}

            {canAccessAdmin && (
              <>
                <Separator className="my-4" />

                {adminNavigation.map((item) => {
                  const href = getNavHref(item.href)
                  const isActive = pathname === href
                  return (
                    <Link
                      key={item.name}
                      href={href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted",
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  )
                })}
              </>
            )}
          </nav>

          {/* Footer */}
          <div className="px-4 py-4 border-t border-border">
            <Button
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-foreground"
              asChild
            >
              <Link href={isDemoMode ? "/demo" : "/auth/logout"}>
                <LogOut className="h-4 w-4 mr-3" />
                {isDemoMode ? "Switch Role" : "Sign Out"}
              </Link>
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
