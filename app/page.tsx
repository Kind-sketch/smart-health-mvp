import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Droplets, FileText, Users } from "lucide-react"

export default function HomePage() {
  const mockStats = {
    totalReports: 45,
    activeAlerts: 3,
    waterSources: 24,
    pendingReports: 8,
  }

  const mockReports = [
    {
      id: "1",
      location: "Downtown Health Center",
      severity: "high",
      created_at: "2024-01-15T10:30:00Z",
      symptoms: ["fever", "cough", "fatigue"],
      reporter: "John Doe",
    },
    {
      id: "2",
      location: "Riverside Community",
      severity: "medium",
      created_at: "2024-01-14T14:20:00Z",
      symptoms: ["headache", "nausea"],
      reporter: "Jane Smith",
    },
    {
      id: "3",
      location: "Market District",
      severity: "low",
      created_at: "2024-01-13T09:15:00Z",
      symptoms: ["mild fever"],
      reporter: "Mike Johnson",
    },
  ]

  const mockAlerts = [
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
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
      case "critical":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Smart Health Dashboard</h1>
            <p className="text-muted-foreground">Community Health Surveillance System</p>
          </div>
          <Badge variant="secondary" className="px-3 py-1">
            Demo Mode
          </Badge>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.totalReports}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.activeAlerts}</div>
              <p className="text-xs text-muted-foreground">Requires attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Water Sources</CardTitle>
              <Droplets className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.waterSources}</div>
              <p className="text-xs text-muted-foreground">Being monitored</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockStats.pendingReports}</div>
              <p className="text-xs text-muted-foreground">Awaiting review</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Health Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Health Reports</CardTitle>
              <CardDescription>Latest community health reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium">{report.location}</p>
                    <p className="text-sm text-muted-foreground">Reported by {report.reporter}</p>
                    <p className="text-xs text-muted-foreground">{new Date(report.created_at).toLocaleDateString()}</p>
                  </div>
                  <Badge className={getSeverityColor(report.severity)}>{report.severity}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Active Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Active Alerts</CardTitle>
              <CardDescription>Current health and safety alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockAlerts.map((alert) => (
                <div key={alert.id} className="p-3 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{alert.title}</h4>
                    <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">📍 {alert.location}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and navigation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="h-20 flex flex-col gap-2">
                <FileText className="h-6 w-6" />
                Submit Health Report
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                <Droplets className="h-6 w-6" />
                Check Water Quality
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2 bg-transparent">
                <AlertTriangle className="h-6 w-6" />
                View All Alerts
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
