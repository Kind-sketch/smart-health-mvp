"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface WaterSourceFormProps {
  onSuccess: (source: any) => void
}

export function WaterSourceForm({ onSuccess }: WaterSourceFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    latitude: "",
    longitude: "",
    source_type: "",
    quality_status: "unknown",
    ph_level: "",
    turbidity: "",
    bacteria_count: "",
    chemical_contaminants: "",
    notes: "",
  })
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/water-sources", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          location: formData.location,
          latitude: Number.parseFloat(formData.latitude),
          longitude: Number.parseFloat(formData.longitude),
          source_type: formData.source_type,
          quality_status: formData.quality_status,
          ph_level: formData.ph_level ? Number.parseFloat(formData.ph_level) : null,
          turbidity: formData.turbidity ? Number.parseFloat(formData.turbidity) : null,
          bacteria_count: formData.bacteria_count ? Number.parseInt(formData.bacteria_count) : null,
          chemical_contaminants: formData.chemical_contaminants
            ? formData.chemical_contaminants.split(",").map((c) => c.trim())
            : null,
          notes: formData.notes || null,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create water source")
      }

      const result = await response.json()
      toast({
        title: "Success",
        description: "Water source created successfully",
      })
      onSuccess(result.data)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create water source",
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
          <Label htmlFor="name">Source Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Community Well A"
            required
          />
        </div>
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
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="latitude">Latitude *</Label>
          <Input
            id="latitude"
            type="number"
            step="any"
            value={formData.latitude}
            onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
            placeholder="-1.2921"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="longitude">Longitude *</Label>
          <Input
            id="longitude"
            type="number"
            step="any"
            value={formData.longitude}
            onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
            placeholder="36.8219"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="source_type">Source Type *</Label>
          <Select
            value={formData.source_type}
            onValueChange={(value) => setFormData({ ...formData, source_type: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select source type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="well">Well</SelectItem>
              <SelectItem value="borehole">Borehole</SelectItem>
              <SelectItem value="spring">Spring</SelectItem>
              <SelectItem value="river">River</SelectItem>
              <SelectItem value="lake">Lake</SelectItem>
              <SelectItem value="tap">Tap</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="quality_status">Quality Status</Label>
          <Select
            value={formData.quality_status}
            onValueChange={(value) => setFormData({ ...formData, quality_status: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="safe">Safe</SelectItem>
              <SelectItem value="unsafe">Unsafe</SelectItem>
              <SelectItem value="contaminated">Contaminated</SelectItem>
              <SelectItem value="unknown">Unknown</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="ph_level">pH Level</Label>
          <Input
            id="ph_level"
            type="number"
            step="0.1"
            min="0"
            max="14"
            value={formData.ph_level}
            onChange={(e) => setFormData({ ...formData, ph_level: e.target.value })}
            placeholder="7.0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="turbidity">Turbidity (NTU)</Label>
          <Input
            id="turbidity"
            type="number"
            step="0.1"
            min="0"
            value={formData.turbidity}
            onChange={(e) => setFormData({ ...formData, turbidity: e.target.value })}
            placeholder="1.5"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bacteria_count">Bacteria Count (CFU/ml)</Label>
          <Input
            id="bacteria_count"
            type="number"
            min="0"
            value={formData.bacteria_count}
            onChange={(e) => setFormData({ ...formData, bacteria_count: e.target.value })}
            placeholder="0"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="chemical_contaminants">Chemical Contaminants</Label>
        <Input
          id="chemical_contaminants"
          value={formData.chemical_contaminants}
          onChange={(e) => setFormData({ ...formData, chemical_contaminants: e.target.value })}
          placeholder="e.g., Lead, Arsenic, Chlorine (comma-separated)"
        />
        <p className="text-xs text-muted-foreground">Separate multiple contaminants with commas</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Additional information about the water source..."
          rows={3}
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Creating Source..." : "Create Water Source"}
      </Button>
    </form>
  )
}
