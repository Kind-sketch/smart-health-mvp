"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { MapPin, Calendar, Droplets, TestTube, Edit, AlertTriangle, CheckCircle } from "lucide-react"

interface WaterSourceDetailsProps {
  source: any
  isOpen: boolean
  onClose: () => void
  onUpdate: (updatedSource: any) => void
  canEdit: boolean
}

export function WaterSourceDetails({ source, isOpen, onClose, onUpdate, canEdit }: WaterSourceDetailsProps) {
  const [tests, setTests] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (isOpen && source) {
      fetchTests()
    }
  }, [isOpen, source])

  const fetchTests = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/water-quality-tests?water_source_id=${source.id}&limit=10`)
      if (response.ok) {
        const result = await response.json()
        setTests(result.data)
      }
    } catch (error) {
      console.error("Failed to fetch tests:", error)
    } finally {
      setIsLoading(false)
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

  const getQualityIcon = (quality: string) => {
    switch (quality) {
      case "safe":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "unsafe":
      case "contaminated":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <TestTube className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <Droplets className="h-5 w-5" />
              {source.name}
            </DialogTitle>
            {canEdit && (
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                {source.location}
              </div>
              <Badge className={getQualityColor(source.quality_status)} variant="outline">
                {getQualityIcon(source.quality_status)}
                <span className="ml-1">{source.quality_status.toUpperCase()}</span>
              </Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Type:</span>
                <p className="font-medium capitalize">{source.source_type}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Coordinates:</span>
                <p className="font-medium">
                  {source.latitude}, {source.longitude}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Created:</span>
                <p className="font-medium">{new Date(source.created_at).toLocaleDateString()}</p>
              </div>
              {source.last_tested && (
                <div>
                  <span className="text-muted-foreground">Last Tested:</span>
                  <p className="font-medium">{new Date(source.last_tested).toLocaleDateString()}</p>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Current Quality Metrics */}
          <div className="space-y-4">
            <h3 className="font-semibold">Current Quality Metrics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {source.ph_level && (
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{source.ph_level}</p>
                      <p className="text-sm text-muted-foreground">pH Level</p>
                    </div>
                  </CardContent>
                </Card>
              )}
              {source.turbidity && (
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold">{source.turbidity}</p>
                      <p className="text-sm text-muted-foreground">Turbidity (NTU)</p>
                    </div>
                  </CardContent>
                </Card>
              )}
              {source.bacteria_count !== undefined && (
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold flex items-center justify-center gap-1">
                        {source.bacteria_count}
                        {source.bacteria_count > 0 && <AlertTriangle className="h-4 w-4 text-red-500" />}
                      </p>
                      <p className="text-sm text-muted-foreground">Bacteria (CFU/ml)</p>
                    </div>
                  </CardContent>
                </Card>
              )}
              {source.chemical_contaminants && source.chemical_contaminants.length > 0 && (
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-red-600">{source.chemical_contaminants.length}</p>
                      <p className="text-sm text-muted-foreground">Contaminants</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Chemical Contaminants */}
          {source.chemical_contaminants && source.chemical_contaminants.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <h3 className="font-semibold">Chemical Contaminants</h3>
                <div className="flex flex-wrap gap-2">
                  {source.chemical_contaminants.map((contaminant: string, index: number) => (
                    <Badge key={index} variant="destructive">
                      {contaminant}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Notes */}
          {source.notes && (
            <>
              <Separator />
              <div className="space-y-2">
                <h3 className="font-semibold">Notes</h3>
                <p className="text-sm text-muted-foreground">{source.notes}</p>
              </div>
            </>
          )}

          {/* Recent Tests */}
          <Separator />
          <div className="space-y-4">
            <h3 className="font-semibold">Recent Quality Tests</h3>
            {isLoading ? (
              <p className="text-muted-foreground">Loading tests...</p>
            ) : tests.length > 0 ? (
              <div className="space-y-3">
                {tests.slice(0, 5).map((test: any) => (
                  <Card key={test.id}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardDescription className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {new Date(test.test_date).toLocaleDateString()}
                        </CardDescription>
                        <Badge className={getQualityColor(test.overall_quality)} variant="outline">
                          {test.overall_quality.toUpperCase()}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        {test.ph_level && (
                          <div>
                            <span className="text-muted-foreground">pH:</span>
                            <span className="ml-1 font-medium">{test.ph_level}</span>
                          </div>
                        )}
                        {test.turbidity && (
                          <div>
                            <span className="text-muted-foreground">Turbidity:</span>
                            <span className="ml-1 font-medium">{test.turbidity} NTU</span>
                          </div>
                        )}
                        {test.bacteria_count !== undefined && (
                          <div>
                            <span className="text-muted-foreground">Bacteria:</span>
                            <span className="ml-1 font-medium">{test.bacteria_count} CFU/ml</span>
                          </div>
                        )}
                      </div>
                      {test.notes && <p className="text-sm text-muted-foreground mt-2">{test.notes}</p>}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No quality tests recorded yet.</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
