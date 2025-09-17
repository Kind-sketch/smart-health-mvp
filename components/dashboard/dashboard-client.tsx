"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Activity,
  AlertTriangle,
  Droplets,
  FileText,
  MapPin,
  Calendar,
  Bell,
  ArrowRight,
  BarChart3,
} from "lucide-react"
import Link from "next/link"
import { DashboardNavigation } from "./dashboard-navigation"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

interface DashboardStats {
  healthReports: {
    total: number
    bySeverity: {
      low: number
      medium: number
      high: number
      critical: number
    }
    byStatus: {
      pending: number
      reviewed: number
      resolved: number
    }
    recent: number
  }
  waterSources: {
    total: number
    byQuality: {
      safe: number
      unsafe: number
      contaminated: number
      unknown: number
    }
    byType: {
      well: number
      borehole: number
      spring: number
      river: number
      lake: number
      tap: number
    }
  }
  alerts: {
    total: number
    bySeverity: {
      low: number
      medium: number
      high: number
      critical: number
    }
    byType: {
      health_outbreak: number
      water_contamination: number
      general: number
    }
  }
}

interface SimpleStats {
  totalReports: number
  activeAlerts: number
  waterSources: number
  pendingReports: number
}

interface User {
  id: string
  email: string
  full_name: string | null
  role: "admin" | "health_worker" | "user"
}

interface DashboardClientProps {
  user?: User
  stats?: DashboardStats | SimpleStats | null
  recentReports?: any[]
  activeAlerts?: any[]
  waterSources?: any[]
  isDemoMode?: boolean
}

const COLORS = {
  primary: "#15803d",
  secondary: "#84cc16",
  accent: "#ec4899",
  warning: "#f59e0b",
  danger: "#ef4444",
  info: "#06b6d4",
  muted: "#6b7280",
}

export function DashboardClient({
  user,
  stats,
  recentReports = [],
  activeAlerts = [],
  waterSources = [],
  isDemoMode = false,
}: DashboardClientProps) {
  const isFullStats = (stats: any): stats is DashboardStats => {
    return stats && stats.healthReports && typeof stats.healthReports === "object"
  }

  const getMockData = (role: string) => {
    const baseMultiplier = role === "admin" ? 1 : role === "health_worker" ? 0.7 : 0.3

    return {
      recentReports: [
        {
          id: "1",
          location: "Downtown Health Center",
          severity: "high",
          created_at: new Date().toISOString(),
          symptoms: ["fever", "cough", "fatigue"],
          users: { full_name: "John Doe" },
        },
        {
          id: "2",
          location: "Riverside Community",
          severity: "medium",
          created_at: new Date(Date.now() - 86400000).toISOString(),
          symptoms: ["headache", "nausea"],
          users: { full_name: "Jane Smith" },
        },
        {
          id: "3",
          location: "Market District",
          severity: "low",
          created_at: new Date(Date.now() - 172800000).toISOString(),
          symptoms: ["mild fever"],
          users: { full_name: "Mike Johnson" },
        },
      ].slice(0, Math.ceil(3 * baseMultiplier)),

      activeAlerts: [
        {
          id: "1",
          title: "Water Contamination Alert",
          message: "High bacteria levels detected in Well #3",
          severity: "critical",
          location: "North District",
        },
        {
          id: "2",
          title: "Health Advisory",
          message: "Increased flu cases reported",
          severity: "medium",
          location: "City Center",
        },
      ].slice(0, Math.ceil(2 * baseMultiplier)),

      waterSources: [
        {
          id: "1",
          name: "Community Well #1",
          location: "North District",
          quality_status: "contaminated",
        },
        {
          id: "2",
          name: "Spring Water Source",
          location: "East Hills",
          quality_status: "unsafe",
        },
      ].slice(0, Math.ceil(2 * baseMultiplier)),
    }
  }

  const mockData = isDemoMode && user ? getMockData(user.role) : null
  const displayReports = isDemoMode ? mockData?.recentReports || [] : recentReports
  const displayAlerts = isDemoMode ? mockData?.activeAlerts || [] : activeAlerts
  const displayWaterSources = isDemoMode ? mockData?.waterSources || [] : waterSources

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case "safe":
        return "bg-green-100 text-green-800 border-green-200"
      case "unsafe":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "contaminated":
        return "bg-red-100 text-red-800 border-red-200"
      case "unknown":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const severityChartData = isFullStats(stats)
    ? [
        { name: "Low", value: stats.healthReports.bySeverity.low, color: COLORS.primary },
        { name: "Medium", value: stats.healthReports.bySeverity.medium, color: COLORS.warning },
        { name: "High", value: stats.healthReports.bySeverity.high, color: COLORS.accent },
        { name: "Critical", value: stats.healthReports.bySeverity.critical, color: COLORS.danger },
      ]
    : isDemoMode && user
      ? [
          { name: "Low", value: Math.ceil(10 * (user.role === "admin" ? 1 : 0.7)), color: COLORS.primary },
          { name: "Medium", value: Math.ceil(8 * (user.role === "admin" ? 1 : 0.7)), color: COLORS.warning },
          { name: "High", value: Math.ceil(5 * (user.role === "admin" ? 1 : 0.7)), color: COLORS.accent },
          { name: "Critical", value: Math.ceil(2 * (user.role === "admin" ? 1 : 0.7)), color: COLORS.danger },
        ]
      : []

  const waterQualityChartData = isFullStats(stats)
    ? [
        { name: "Safe", value: stats.waterSources.byQuality.safe },
        { name: "Unsafe", value: stats.waterSources.byQuality.unsafe },
        { name: "Contaminated", value: stats.waterSources.byQuality.contaminated },
        { name: "Unknown", value: stats.waterSources.byQuality.unknown },
      ]
    : isDemoMode && user
      ? [
          { name: "Safe", value: Math.ceil(15 * (user.role === "admin" ? 1 : 0.8)) },
          { name: "Unsafe", value: Math.ceil(4 * (user.role === "admin" ? 1 : 0.8)) },
          { name: "Contaminated", value: Math.ceil(2 * (user.role === "admin" ? 1 : 0.8)) },
          { name: "Unknown", value: Math.ceil(3 * (user.role === "admin" ? 1 : 0.8)) },
        ]
      : []

  return (
    <div className="flex h-screen bg-background">
      <DashboardNavigation user={user} isDemoMode={isDemoMode} />

      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Health Surveillance Dashboard</h1>
              <p className="text-muted-foreground">Monitor community health and water quality in real-time</p>
              {isDemoMode && user && (
                <p className="text-sm text-primary">
                  Welcome, {user.full_name} ({user.role.replace("_", " ")}) - Demo Mode
                </p>
              )}
              {/* Authentication access link for demo mode */}
              {isDemoMode && (
                <div className="flex items-center gap-4 text-sm">
                  <Link href="/auth/login" className="text-primary hover:underline">
                    Sign In with Account
                  </Link>
                  <span className="text-muted-foreground">•</span>
                  <Link href="/demo" className="text-primary hover:underline">
                    Switch Demo Role
                  </Link>
                </div>
              )}
            </div>
            <Button variant="outline" asChild>
              <Link href={isDemoMode ? `/demo/${user?.role}/analytics` : "/analytics"}>
                <BarChart3 className="h-4 w-4 mr-2" />
                View Analytics
              </Link>
            </Button>
          </div>

          {/* Key Metrics */}
          {stats && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Health Reports</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {isFullStats(stats) ? stats.healthReports.total : (stats as SimpleStats).totalReports}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {isFullStats(stats) ? `${stats.healthReports.recent} new this week` : "Recent activity"}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Water Sources</CardTitle>
                  <Droplets className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {isFullStats(stats) ? stats.waterSources.total : (stats as SimpleStats).waterSources}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {isFullStats(stats) ? `${stats.waterSources.byQuality.safe} safe sources` : "Monitored sources"}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
                  <Bell className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {isFullStats(stats) ? stats.alerts.total : (stats as SimpleStats).activeAlerts}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {isFullStats(stats)
                      ? `${stats.alerts.bySeverity.critical + stats.alerts.bySeverity.high} high priority`
                      : "Current alerts"}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {isFullStats(stats) ? stats.healthReports.byStatus.pending : (stats as SimpleStats).pendingReports}
                  </div>
                  <p className="text-xs text-muted-foreground">Require attention</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Charts Row */}
          {(stats || isDemoMode) && (
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Health Report Severity</CardTitle>
                  <CardDescription>Distribution of report severity levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={severityChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {severityChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Water Source Quality</CardTitle>
                  <CardDescription>Quality status of monitored water sources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={waterQualityChartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill={COLORS.primary} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Recent Health Reports */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Health Reports</CardTitle>
                    <CardDescription>Latest community health submissions</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={isDemoMode ? `/demo/${user?.role}/health-reports` : "/health-reports"}>
                      View All
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {displayReports.length > 0 ? (
                    displayReports.map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{report.location}</span>
                            <Badge className={getSeverityColor(report.severity)} variant="outline">
                              {report.severity}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {new Date(report.created_at).toLocaleDateString()}
                            {report.users?.full_name && (
                              <>
                                <span>•</span>
                                <span>{report.users.full_name}</span>
                              </>
                            )}
                          </div>
                          <div className="text-sm">
                            Symptoms: {report.symptoms.slice(0, 3).join(", ")}
                            {report.symptoms.length > 3 && ` +${report.symptoms.length - 3} more`}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No recent health reports</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Active Alerts */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Active Alerts</CardTitle>
                    <CardDescription>Current system alerts</CardDescription>
                  </div>
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {displayAlerts.length > 0 ? (
                    displayAlerts.map((alert) => (
                      <div key={alert.id} className="p-3 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-sm">{alert.title}</h4>
                          <Badge className={getSeverityColor(alert.severity)} variant="outline">
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{alert.message}</p>
                        {alert.location && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {alert.location}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No active alerts</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Water Quality Issues */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Water Quality Issues</CardTitle>
                    <CardDescription>Sources requiring attention</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={isDemoMode ? `/demo/${user?.role}/water-sources` : "/water-sources"}>
                      View All
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {displayWaterSources.length > 0 ? (
                    displayWaterSources.map((source) => (
                      <div key={source.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Droplets className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{source.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {source.location}
                          </div>
                        </div>
                        <Badge className={getQualityColor(source.quality_status)} variant="outline">
                          {source.quality_status}
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No water quality issues</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            {(isFullStats(stats) || isDemoMode) && (
              <Card>
                <CardHeader>
                  <CardTitle>System Overview</CardTitle>
                  <CardDescription>Key metrics at a glance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Critical Health Reports</span>
                      <span className="font-medium text-red-600">
                        {isFullStats(stats)
                          ? stats.healthReports.bySeverity.critical
                          : isDemoMode && user
                            ? Math.ceil(2 * (user.role === "admin" ? 1 : 0.7))
                            : 0}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Contaminated Water Sources</span>
                      <span className="font-medium text-red-600">
                        {isFullStats(stats)
                          ? stats.waterSources.byQuality.contaminated
                          : isDemoMode && user
                            ? Math.ceil(2 * (user.role === "admin" ? 1 : 0.8))
                            : 0}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Unsafe Water Sources</span>
                      <span className="font-medium text-yellow-600">
                        {isFullStats(stats)
                          ? stats.waterSources.byQuality.unsafe
                          : isDemoMode && user
                            ? Math.ceil(4 * (user.role === "admin" ? 1 : 0.8))
                            : 0}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Health Outbreaks</span>
                      <span className="font-medium text-orange-600">
                        {isFullStats(stats)
                          ? stats.alerts.byType.health_outbreak
                          : isDemoMode && user
                            ? Math.ceil(1 * (user.role === "admin" ? 1 : 0.7))
                            : 0}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Water Contamination Alerts</span>
                      <span className="font-medium text-red-600">
                        {isFullStats(stats)
                          ? stats.alerts.byType.water_contamination
                          : isDemoMode && user
                            ? Math.ceil(1 * (user.role === "admin" ? 1 : 0.7))
                            : 0}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
