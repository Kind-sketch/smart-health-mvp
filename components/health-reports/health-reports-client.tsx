"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Search, Filter, MapPin, Calendar, User, AlertTriangle } from "lucide-react"
import { HealthReportForm } from "./health-report-form"
import { HealthReportDetails } from "./health-report-details"

interface HealthReport {
  id: string
  location: string
  latitude?: number
  longitude?: number
  symptoms: string[]
  severity: "low" | "medium" | "high" | "critical"
  age_group: string
  gender?: string
  additional_notes?: string
  status: "pending" | "reviewed" | "resolved"
  created_at: string
  users?: {
    full_name: string
    email: string
  }
}

interface HealthReportsClientProps {
  initialData: HealthReport[]
}

export function HealthReportsClient({ initialData }: HealthReportsClientProps) {
  const [reports, setReports] = useState<HealthReport[]>(initialData)
  const [filteredReports, setFilteredReports] = useState<HealthReport[]>(initialData)
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedReport, setSelectedReport] = useState<HealthReport | null>(null)

  // Filter reports based on search and filters
  useEffect(() => {
    let filtered = reports

    if (searchTerm) {
      filtered = filtered.filter(
        (report) =>
          report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          report.symptoms.some((symptom) => symptom.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    if (severityFilter !== "all") {
      filtered = filtered.filter((report) => report.severity === severityFilter)
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((report) => report.status === statusFilter)
    }

    setFilteredReports(filtered)
  }, [reports, searchTerm, severityFilter, statusFilter])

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
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "reviewed":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const handleReportCreated = (newReport: HealthReport) => {
    setReports([newReport, ...reports])
    setIsFormOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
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
          </div>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              New Report
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Health Report</DialogTitle>
            </DialogHeader>
            <HealthReportForm onSuccess={handleReportCreated} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Reports Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredReports.map((report) => (
          <Card
            key={report.id}
            className="cursor-pointer hover:shadow-md transition-shadow border-border"
            onClick={() => setSelectedReport(report)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {report.location}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {new Date(report.created_at).toLocaleDateString()}
                  </CardDescription>
                </div>
                <div className="flex flex-col gap-1">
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
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Symptoms:</p>
                  <div className="flex flex-wrap gap-1">
                    {report.symptoms.slice(0, 3).map((symptom, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {symptom}
                      </Badge>
                    ))}
                    {report.symptoms.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{report.symptoms.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {report.age_group}
                    {report.gender && ` • ${report.gender}`}
                  </div>
                  {report.severity === "critical" && <AlertTriangle className="h-4 w-4 text-red-500" />}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No reports found</h3>
            <p className="text-muted-foreground text-center">
              {searchTerm || severityFilter !== "all" || statusFilter !== "all"
                ? "Try adjusting your search or filters"
                : "Create your first health report to get started"}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Report Details Dialog */}
      {selectedReport && (
        <HealthReportDetails
          report={selectedReport}
          isOpen={!!selectedReport}
          onClose={() => setSelectedReport(null)}
          onUpdate={(updatedReport) => {
            setReports(reports.map((r) => (r.id === updatedReport.id ? updatedReport : r)))
            setSelectedReport(null)
          }}
        />
      )}
    </div>
  )
}
