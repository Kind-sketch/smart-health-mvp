"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"

interface HealthReportFormProps {
  onSuccess: (report: any) => void
}

const COMMON_SYMPTOMS = [
  "Fever",
  "Cough",
  "Headache",
  "Nausea",
  "Vomiting",
  "Diarrhea",
  "Fatigue",
  "Body aches",
  "Sore throat",
  "Difficulty breathing",
  "Skin rash",
  "Abdominal pain",
]

export function HealthReportForm({ onSuccess }: HealthReportFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    location: "",
    latitude: "",
    longitude: "",
    symptoms: [] as string[],
    customSymptom: "",
    severity: "",
    age_group: "",
    gender: "",
    additional_notes: "",
  })
  const { toast } = useToast()

  const handleSymptomChange = (symptom: string, checked: boolean) => {
    if (checked) {
      setFormData({ ...formData, symptoms: [...formData.symptoms, symptom] })
    } else {
      setFormData({ ...formData, symptoms: formData.symptoms.filter((s) => s !== symptom) })
    }
  }

  const addCustomSymptom = () => {
    if (formData.customSymptom.trim() && !formData.symptoms.includes(formData.customSymptom.trim())) {
      setFormData({
        ...formData,
        symptoms: [...formData.symptoms, formData.customSymptom.trim()],
        customSymptom: "",
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/health-reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          location: formData.location,
          latitude: formData.latitude ? Number.parseFloat(formData.latitude) : null,
          longitude: formData.longitude ? Number.parseFloat(formData.longitude) : null,
          symptoms: formData.symptoms,
          severity: formData.severity,
          age_group: formData.age_group,
          gender: formData.gender || null,
          additional_notes: formData.additional_notes || null,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create health report")
      }

      const result = await response.json()
      toast({
        title: "Success",
        description: "Health report created successfully",
      })
      onSuccess(result.data)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create health report",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location">Location *</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="e.g., Downtown District"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="latitude">Latitude</Label>
            <Input
              id="latitude"
              type="number"
              step="any"
              value={formData.latitude}
              onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
              placeholder="-1.2921"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="longitude">Longitude</Label>
            <Input
              id="longitude"
              type="number"
              step="any"
              value={formData.longitude}
              onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
              placeholder="36.8219"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Symptoms *</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {COMMON_SYMPTOMS.map((symptom) => (
            <div key={symptom} className="flex items-center space-x-2">
              <Checkbox
                id={symptom}
                checked={formData.symptoms.includes(symptom)}
                onCheckedChange={(checked) => handleSymptomChange(symptom, checked as boolean)}
              />
              <Label htmlFor={symptom} className="text-sm">
                {symptom}
              </Label>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-2">
          <Input
            value={formData.customSymptom}
            onChange={(e) => setFormData({ ...formData, customSymptom: e.target.value })}
            placeholder="Add custom symptom"
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCustomSymptom())}
          />
          <Button type="button" variant="outline" onClick={addCustomSymptom}>
            Add
          </Button>
        </div>
        {formData.symptoms.length === 0 && <p className="text-sm text-red-500">Please select at least one symptom</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="severity">Severity *</Label>
          <Select value={formData.severity} onValueChange={(value) => setFormData({ ...formData, severity: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="age_group">Age Group *</Label>
          <Select value={formData.age_group} onValueChange={(value) => setFormData({ ...formData, age_group: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select age group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-5">0-5 years</SelectItem>
              <SelectItem value="6-17">6-17 years</SelectItem>
              <SelectItem value="18-64">18-64 years</SelectItem>
              <SelectItem value="65+">65+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="gender">Gender</Label>
          <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="additional_notes">Additional Notes</Label>
        <Textarea
          id="additional_notes"
          value={formData.additional_notes}
          onChange={(e) => setFormData({ ...formData, additional_notes: e.target.value })}
          placeholder="Any additional information about the symptoms or circumstances..."
          rows={3}
        />
      </div>

      <Button type="submit" disabled={isLoading || formData.symptoms.length === 0} className="w-full">
        {isLoading ? "Creating Report..." : "Create Health Report"}
      </Button>
    </form>
  )
}
