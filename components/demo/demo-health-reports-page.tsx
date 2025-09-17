"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Calendar, User, FileText, Search, Filter, Plus } from "lucide-react"
import { DashboardNavigation } from "@/components/dashboard/dashboard-navigation"
import { useState } from "react"

interface DemoHealthReportsPageProps {
  role: "admin" | "health_worker" | "user"
}

export function DemoHealthReportsPage({ role }: DemoHealthReportsPageProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const mockUser = {
    id: `demo-${role}-id`,
    email: `${role}@smarthealth.demo`,
    full_name: role === "admin" ? "Admin User" : role === "health_worker" ? "Health Worker" : "Community User",
    role: role,
  }

  // Generate mock reports based on role
  const generateMockReports = () => {
    const baseReports = [
      {
        id: "1",
        location: "Downtown Health Center",
        severity: "critical",
        status: "pending",
        symptoms: ["fever", "cough", "difficulty breathing", "fatigue"],
        age_group: "18-64",
        gender: "female",
        created_at: new Date().toISOString(),
        users: { full_name: "Sarah Johnson" },
        additional_notes: "Patient reports severe symptoms lasting 3 days",
      },
      {
        id: "2",
        location: "Riverside Community",
        severity: "high",
        status: "reviewed",
        symptoms: ["fever", "headache", "nausea"],
        age_group: "65+",
        gender: "male",
        created_at: new Date(Date.now() - 86400000).toISOString(),
        users: { full_name: "Robert Chen" },
        additional_notes: "Elderly patient with pre-existing conditions",
      },
      {
        id: "3",
        location: "Market District",
        severity: "medium",
        status: "resolved",
        symptoms: ["mild fever", "sore throat"],
        age_group: "6-17",
        gender: "other",
        created_at: new Date(Date.now() - 172800000).toISOString(),
        users: { full_name: "Alex Rivera" },
        additional_notes: "Symptoms improved after 2 days",
      },
      {
        id: "4",
        location: "School District",
        severity: "low",
        status: "pending",
        symptoms: ["runny nose", "mild cough"],
        age_group: "0-5",
        gender: "male",
        created_at: new Date(Date.now() - 259200000).toISOString(),
        users: { full_name: "Maria Garcia" },
        additional_notes: "Child showing mild cold symptoms",
      },
      {
        id: "5",
        location: "Industrial Area",
        severity: "high",
        status: "reviewed",
        symptoms: ["skin rash", "eye irritation", "respiratory issues"],
        age_group: "18-64",
        gender: "female",
        created_at: new Date(Date.now() - 345600000).toISOString(),
        users: { full_name: "Jennifer Kim" },
        additional_notes: "Possible environmental exposure",
      },
    ]

    // Filter based on role permissions
    if (role === "user") {
      return baseReports.filter((report) => report.users.full_name === mockUser.full_name).slice(0, 2)
    } else if (role === "health_worker") {
      return baseReports.slice(0, 4)
    }
    return baseReports
  }

  const mockReports = generateMockReports()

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "reviewed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const canCreateReports = true // All users can create reports
  const canManageReports = ["admin", "health_worker"].includes(role)

  return (
    <div className="min-h-screen bg-background">
      {/* Demo Banner */}
      <div className="bg-primary/10 border-b border-primary/20 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">DEMO MODE</div>
            <span className="text-sm">
              Health Reports - <strong className="capitalize">{role.replace("_", " ")}</strong> View
            </span>
          </div>
          <a href="/demo" className="text-sm text-primary hover:text-primary/80 underline underline-offset-4">
            Switch Role
          </a>
        </div>
      </div>

      <div className="flex h-screen bg-background">
        <DashboardNavigation user={mockUser} isDemoMode={true} />

        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold text-foreground">Health Reports</h1>
                <p className="text-muted-foreground">
                  {role === "user"
                    ? "View and manage your health reports"
                    : "Monitor and manage community health reports"}
                </p>
              </div>
              {canCreateReports && (
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  New Report
                </Button>
              )}
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search by location or symptoms..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={severityFilter} onValueChange={setSeverityFilter}>
                    <SelectTrigger className="w-32">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                  {canManageReports && (
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="reviewed">Reviewed</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>
            </div>

            {/* Reports Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockReports.map((report) => (
                <Card key={report.id} className="cursor-pointer hover:shadow-md transition-shadow border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <FileText className="h-5 w-5" />
                          Report #{report.id}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {report.location}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge className={getSeverityColor(report.severity)} variant="outline">
                          {report.severity.toUpperCase()}
                        </Badge>
                        <Badge className={getStatusColor(report.status)} variant="outline">
                          {report.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span>{report.users.full_name}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="capitalize">
                          {report.age_group}, {report.gender}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {new Date(report.created_at).toLocaleDateString()}
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Symptoms:</span>
                        <div className="mt-1">
                          {report.symptoms.slice(0, 3).join(", ")}
                          {report.symptoms.length > 3 && ` +${report.symptoms.length - 3} more`}
                        </div>
                      </div>
                      {report.additional_notes && (
                        <div className="text-sm">
                          <span className="font-medium">Notes:</span>
                          <p className="mt-1 text-muted-foreground">{report.additional_notes}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {mockReports.length === 0 && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No health reports found</h3>
                  <p className="text-muted-foreground text-center">
                    {role === "user"
                      ? "You haven't submitted any health reports yet"
                      : "No health reports match your current filters"}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
