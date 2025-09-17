"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { MapPin, Calendar, User, FileText, Edit, Save, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface HealthReportDetailsProps {
  report: any
  isOpen: boolean
  onClose: () => void
  onUpdate: (updatedReport: any) => void
}

export function HealthReportDetails({ report, isOpen, onClose, onUpdate }: HealthReportDetailsProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [editData, setEditData] = useState({
    status: report.status,
    additional_notes: report.additional_notes || "",
  })
  const { toast } = useToast()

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

  const handleSave = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/health-reports/${report.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editData),
      })

      if (!response.ok) {
        throw new Error("Failed to update report")
      }

      const result = await response.json()
      toast({
        title: "Success",
        description: "Report updated successfully",
      })
      onUpdate(result.data)
      setIsEditing(false)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update report",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setEditData({
      status: report.status,
      additional_notes: report.additional_notes || "",
    })
    setIsEditing(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Health Report Details
            </DialogTitle>
            <div className="flex gap-2">
              {!isEditing ? (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSave} disabled={isLoading}>
                    <Save className="h-4 w-4 mr-2" />
                    {isLoading ? "Saving..." : "Save"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                {report.location}
              </div>
              <div className="flex gap-2">
                <Badge className={getSeverityColor(report.severity)} variant="outline">
                  {report.severity.toUpperCase()}
                </Badge>
                <Badge className={getStatusColor(isEditing ? editData.status : report.status)} variant="outline">
                  {(isEditing ? editData.status : report.status).toUpperCase()}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Reported: {new Date(report.created_at).toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>
                  {report.age_group}
                  {report.gender && ` • ${report.gender}`}
                </span>
              </div>
            </div>

            {(report.latitude || report.longitude) && (
              <div className="text-sm text-muted-foreground">
                Coordinates: {report.latitude}, {report.longitude}
              </div>
            )}
          </div>

          <Separator />

          {/* Symptoms */}
          <div className="space-y-2">
            <h3 className="font-semibold">Symptoms</h3>
            <div className="flex flex-wrap gap-2">
              {report.symptoms.map((symptom: string, index: number) => (
                <Badge key={index} variant="secondary">
                  {symptom}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Status Update */}
          {isEditing ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={editData.status} onValueChange={(value) => setEditData({ ...editData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  value={editData.additional_notes}
                  onChange={(e) => setEditData({ ...editData, additional_notes: e.target.value })}
                  placeholder="Add notes about the report status or follow-up actions..."
                  rows={4}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <h3 className="font-semibold">Notes</h3>
              <p className="text-sm text-muted-foreground">
                {report.additional_notes || "No additional notes provided."}
              </p>
            </div>
          )}

          {/* Reporter Information */}
          {report.users && (
            <>
              <Separator />
              <div className="space-y-2">
                <h3 className="font-semibold">Reported By</h3>
                <div className="text-sm">
                  <p className="font-medium">{report.users.full_name}</p>
                  <p className="text-muted-foreground">{report.users.email}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
