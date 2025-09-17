"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface WaterQualityTestFormProps {
  sources: any[]
  onSuccess: () => void
  onClose: () => void
}

export function WaterQualityTestForm({ sources, onSuccess, onClose }: WaterQualityTestFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    water_source_id: "",
    ph_level: "",
    turbidity: "",
    bacteria_count: "",
    chemical_contaminants: "",
    overall_quality: "",
    notes: "",
  })
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/water-quality-tests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          water_source_id: formData.water_source_id,
          ph_level: formData.ph_level ? Number.parseFloat(formData.ph_level) : null,
          turbidity: formData.turbidity ? Number.parseFloat(formData.turbidity) : null,
          bacteria_count: formData.bacteria_count ? Number.parseInt(formData.bacteria_count) : null,
          chemical_contaminants: formData.chemical_contaminants
            ? formData.chemical_contaminants.split(",").map((c) => c.trim())
            : null,
          overall_quality: formData.overall_quality,
          notes: formData.notes || null,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to record test")
      }

      toast({
        title: "Success",
        description: "Water quality test recorded successfully",
      })
      onSuccess()
      onClose()
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to record water quality test",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="water_source_id">Water Source *</Label>
        <Select
          value={formData.water_source_id}
          onValueChange={(value) => setFormData({ ...formData, water_source_id: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select water source" />
          </SelectTrigger>
          <SelectContent>
            {sources.map((source) => (
              <SelectItem key={source.id} value={source.id}>
                {source.name} - {source.location}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
        <Label htmlFor="overall_quality">Overall Quality Assessment *</Label>
        <Select
          value={formData.overall_quality}
          onValueChange={(value) => setFormData({ ...formData, overall_quality: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select quality assessment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="safe">Safe</SelectItem>
            <SelectItem value="unsafe">Unsafe</SelectItem>
            <SelectItem value="contaminated">Contaminated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Test Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Additional observations or test conditions..."
          rows={3}
        />
      </div>

      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading || !formData.water_source_id || !formData.overall_quality}
          className="flex-1"
        >
          {isLoading ? "Recording Test..." : "Record Test"}
        </Button>
      </div>
    </form>
  )
}
