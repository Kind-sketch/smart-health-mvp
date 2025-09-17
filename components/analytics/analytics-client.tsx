"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DashboardNavigation } from "@/components/dashboard/dashboard-navigation"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from "recharts"
import { useState, useMemo } from "react"
import { TrendingUp, Activity, Droplets, AlertTriangle, Calendar } from "lucide-react"

interface AnalyticsClientProps {
  stats: any
  healthReportsTimeSeries: any[]
  waterQualityTests: any[]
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

export function AnalyticsClient({ stats, healthReportsTimeSeries, waterQualityTests }: AnalyticsClientProps) {
  const [timeRange, setTimeRange] = useState("30")

  // Process health reports time series data
  const healthTrendsData = useMemo(() => {
    if (!healthReportsTimeSeries.length) return []

    const now = new Date()
    const daysAgo = new Date(now.getTime() - Number.parseInt(timeRange) * 24 * 60 * 60 * 1000)

    const filtered = healthReportsTimeSeries.filter((report) => new Date(report.created_at) >= daysAgo)

    // Group by date
    const grouped = filtered.reduce(
      (acc, report) => {
        const date = new Date(report.created_at).toLocaleDateString()
        if (!acc[date]) {
          acc[date] = { date, total: 0, critical: 0, high: 0, medium: 0, low: 0 }
        }
        acc[date].total++
        acc[date][report.severity]++
        return acc
      },
      {} as Record<string, any>,
    )

    return Object.values(grouped).sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }, [healthReportsTimeSeries, timeRange])

  // Process water quality trends
  const waterQualityTrends = useMemo(() => {
    if (!waterQualityTests.length) return []

    const now = new Date()
    const daysAgo = new Date(now.getTime() - Number.parseInt(timeRange) * 24 * 60 * 60 * 1000)

    return waterQualityTests
      .filter((test) => new Date(test.test_date) >= daysAgo)
      .map((test) => ({
        date: new Date(test.test_date).toLocaleDateString(),
        ph_level: test.ph_level || 0,
        turbidity: test.turbidity || 0,
        bacteria_count: test.bacteria_count || 0,
        quality: test.overall_quality,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }, [waterQualityTests, timeRange])

  // Severity distribution data
  const severityData = stats
    ? [
        { name: "Low", value: stats.healthReports.bySeverity.low, color: COLORS.primary },
        { name: "Medium", value: stats.healthReports.bySeverity.medium, color: COLORS.warning },
        { name: "High", value: stats.healthReports.bySeverity.high, color: COLORS.accent },
        { name: "Critical", value: stats.healthReports.bySeverity.critical, color: COLORS.danger },
      ]
    : []

  // Water source quality distribution
  const waterQualityData = stats
    ? [
        { name: "Safe", value: stats.waterSources.byQuality.safe, color: COLORS.primary },
        { name: "Unsafe", value: stats.waterSources.byQuality.unsafe, color: COLORS.warning },
        { name: "Contaminated", value: stats.waterSources.byQuality.contaminated, color: COLORS.danger },
        { name: "Unknown", value: stats.waterSources.byQuality.unknown, color: COLORS.muted },
      ]
    : []

  // Water source type distribution
  const sourceTypeData = stats
    ? [
        { name: "Well", value: stats.waterSources.byType.well },
        { name: "Borehole", value: stats.waterSources.byType.borehole },
        { name: "Spring", value: stats.waterSources.byType.spring },
        { name: "River", value: stats.waterSources.byType.river },
        { name: "Lake", value: stats.waterSources.byType.lake },
        { name: "Tap", value: stats.waterSources.byType.tap },
      ].filter((item) => item.value > 0)
    : []

  return (
    <div className="flex h-screen bg-background">
      <DashboardNavigation />

      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto p-6 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
              <p className="text-muted-foreground">Comprehensive health and water quality insights</p>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Last 7 days</SelectItem>
                  <SelectItem value="30">Last 30 days</SelectItem>
                  <SelectItem value="90">Last 90 days</SelectItem>
                  <SelectItem value="365">Last year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Key Metrics Cards */}
          {stats && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Health Reports Trend</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.healthReports.recent}</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                    Recent reports this week
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Critical Cases</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{stats.healthReports.bySeverity.critical}</div>
                  <div className="flex items-center text-xs text-muted-foreground">Require immediate attention</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Water Quality Issues</CardTitle>
                  <Droplets className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">
                    {stats.waterSources.byQuality.unsafe + stats.waterSources.byQuality.contaminated}
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">Sources needing attention</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {stats.healthReports.total > 0
                      ? Math.round((stats.healthReports.byStatus.resolved / stats.healthReports.total) * 100)
                      : 0}
                    %
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">Cases successfully resolved</div>
                </CardContent>
              </Card>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {/* Health Reports Trend */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Health Reports Over Time</CardTitle>
                <CardDescription>Daily health report submissions by severity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={healthTrendsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="critical"
                        stackId="1"
                        stroke={COLORS.danger}
                        fill={COLORS.danger}
                      />
                      <Area type="monotone" dataKey="high" stackId="1" stroke={COLORS.accent} fill={COLORS.accent} />
                      <Area
                        type="monotone"
                        dataKey="medium"
                        stackId="1"
                        stroke={COLORS.warning}
                        fill={COLORS.warning}
                      />
                      <Area type="monotone" dataKey="low" stackId="1" stroke={COLORS.primary} fill={COLORS.primary} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Severity Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Health Report Severity Distribution</CardTitle>
                <CardDescription>Breakdown of reports by severity level</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={severityData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {severityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {severityData.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="text-sm">
                        {entry.name}: {entry.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Water Quality Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Water Source Quality Status</CardTitle>
                <CardDescription>Current quality assessment of water sources</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={waterQualityData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {waterQualityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {waterQualityData.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="text-sm">
                        {entry.name}: {entry.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Water Quality Trends */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Water Quality Metrics Over Time</CardTitle>
                <CardDescription>pH levels and turbidity measurements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={waterQualityTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="ph_level"
                        stroke={COLORS.primary}
                        strokeWidth={2}
                        name="pH Level"
                      />
                      <Line
                        type="monotone"
                        dataKey="turbidity"
                        stroke={COLORS.info}
                        strokeWidth={2}
                        name="Turbidity (NTU)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Water Source Types */}
            <Card>
              <CardHeader>
                <CardTitle>Water Source Types</CardTitle>
                <CardDescription>Distribution of water source types</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sourceTypeData} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={60} />
                      <Tooltip />
                      <Bar dataKey="value" fill={COLORS.primary} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Bacteria Count Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Bacteria Contamination Trend</CardTitle>
                <CardDescription>Bacteria count in water quality tests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={waterQualityTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="bacteria_count"
                        stroke={COLORS.danger}
                        fill={COLORS.danger}
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Statistics */}
          {stats && (
            <Card>
              <CardHeader>
                <CardTitle>System Summary</CardTitle>
                <CardDescription>Overall system performance and health indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Health Monitoring</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Total Reports:</span>
                        <span className="font-medium">{stats.healthReports.total}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pending Review:</span>
                        <span className="font-medium text-orange-600">{stats.healthReports.byStatus.pending}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Resolved Cases:</span>
                        <span className="font-medium text-green-600">{stats.healthReports.byStatus.resolved}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Water Quality</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Total Sources:</span>
                        <span className="font-medium">{stats.waterSources.total}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Safe Sources:</span>
                        <span className="font-medium text-green-600">{stats.waterSources.byQuality.safe}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Need Attention:</span>
                        <span className="font-medium text-red-600">
                          {stats.waterSources.byQuality.unsafe + stats.waterSources.byQuality.contaminated}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold">Alert System</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Active Alerts:</span>
                        <span className="font-medium">{stats.alerts.total}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Health Outbreaks:</span>
                        <span className="font-medium text-red-600">{stats.alerts.byType.health_outbreak}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Water Issues:</span>
                        <span className="font-medium text-blue-600">{stats.alerts.byType.water_contamination}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
