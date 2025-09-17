"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, User, Shield, Stethoscope } from "lucide-react"
import Link from "next/link"

export default function DemoPage() {
  const demoUsers = [
    {
      role: "admin",
      title: "Administrator",
      description: "Full system access - manage all users, sources, reports, and alerts",
      icon: Shield,
      color: "text-red-600",
      bgColor: "bg-red-50 border-red-200",
      features: [
        "Manage all water sources and quality tests",
        "Create and manage system alerts",
        "View all health reports and analytics",
        "User management and role assignment",
        "Full dashboard access",
      ],
    },
    {
      role: "health_worker",
      title: "Health Worker",
      description: "Manage health reports, water sources, and create alerts",
      icon: Stethoscope,
      color: "text-blue-600",
      bgColor: "bg-blue-50 border-blue-200",
      features: [
        "Create and manage water sources",
        "Record water quality tests",
        "Create health-related alerts",
        "View health reports and analytics",
        "Limited user management",
      ],
    },
    {
      role: "user",
      title: "Community User",
      description: "Submit health reports and view public information",
      icon: User,
      color: "text-green-600",
      bgColor: "bg-green-50 border-green-200",
      features: [
        "Submit health reports",
        "View water source information",
        "View active alerts",
        "Basic dashboard access",
        "Personal report history",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold">Smart Health MVP</h1>
          </div>
          <p className="text-xl text-muted-foreground mb-2">Community Health Surveillance System</p>
          <p className="text-muted-foreground">Choose a demo user role to explore the system</p>
        </div>

        {/* Demo User Cards */}
        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {demoUsers.map((user) => {
            const IconComponent = user.icon
            return (
              <Card key={user.role} className={`${user.bgColor} hover:shadow-lg transition-shadow`}>
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-2">
                    <IconComponent className={`h-12 w-12 ${user.color}`} />
                  </div>
                  <CardTitle className="text-xl">{user.title}</CardTitle>
                  <CardDescription className="text-sm">{user.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Key Features:</h4>
                      <ul className="text-xs space-y-1">
                        {user.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link href={`/demo/${user.role}`} className="block">
                      <Button className="w-full" variant={user.role === "admin" ? "default" : "outline"}>
                        Enter as {user.title}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Info */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <h3 className="font-semibold">Demo Mode Information</h3>
              <p className="text-sm text-muted-foreground">
                This demo bypasses authentication to showcase different user roles and permissions. In production, users
                would need to log in with proper credentials.
              </p>
              <div className="pt-4">
                <Link href="/auth/login">
                  <Button variant="outline">Go to Login Page</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
