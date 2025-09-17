"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Search, Filter, MapPin, Droplets, TestTube, AlertTriangle } from "lucide-react"
import { WaterSourceForm } from "./water-source-form"
import { WaterSourceDetails } from "./water-source-details"
import { WaterQualityTestForm } from "./water-quality-test-form"

interface WaterSource {
  id: string
  name: string
  location: string
  latitude: number
  longitude: number
  source_type: "well" | "borehole" | "spring" | "river" | "lake" | "tap"
  quality_status: "safe" | "unsafe" | "contaminated" | "unknown"
  last_tested?: string
  ph_level?: number
  turbidity?: number
  bacteria_count?: number
  chemical_contaminants?: string[]
  notes?: string
  created_at: string
  updated_at: string
}

interface WaterSourcesClientProps {
  initialData: WaterSource[]
  userRole: string
}

export function WaterSourcesClient({ initialData, userRole }: WaterSourcesClientProps) {
  const [sources, setSources] = useState<WaterSource[]>(initialData)
  const [filteredSources, setFilteredSources] = useState<WaterSource[]>(initialData)
  const [searchTerm, setSearchTerm] = useState("")
  const [qualityFilter, setQualityFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isTestFormOpen, setIsTestFormOpen] = useState(false)
  const [selectedSource, setSelectedSource] = useState<WaterSource | null>(null)
  const [selectedSourceForTest, setSelectedSourceForTest] = useState<WaterSource | null>(null)

  const canManageSources = ["admin", "health_worker"].includes(userRole)

  // Filter sources based on search and filters
  useEffect(() => {
    let filtered = sources

    if (searchTerm) {
      filtered = filtered.filter(
        (source) =>
          source.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          source.location.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (qualityFilter !== "all") {
      filtered = filtered.filter((source) => source.quality_status === qualityFilter)
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((source) => source.source_type === typeFilter)
    }

    setFilteredSources(filtered)
  }, [sources, searchTerm, qualityFilter, typeFilter])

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

  const getSourceTypeIcon = (type: string) => {
    switch (type) {
      case "well":
      case "borehole":
        return "🕳️"
      case "spring":
        return "💧"
      case "river":
        return "🏞️"
      case "lake":
        return "🏞️"
      case "tap":
        return "🚰"
      default:
        return "💧"
    }
  }

  const handleSourceCreated = (newSource: WaterSource) => {
    setSources([newSource, ...sources])
    setIsFormOpen(false)
  }

  const handleTestCompleted = () => {
    // Refresh sources data
    window.location.reload()
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={qualityFilter} onValueChange={setQualityFilter}>
              <SelectTrigger className="w-32">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Quality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Quality</SelectItem>
                <SelectItem value="safe">Safe</SelectItem>
                <SelectItem value="unsafe">Unsafe</SelectItem>
                <SelectItem value="contaminated">Contaminated</SelectItem>
                <SelectItem value="unknown">Unknown</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="well">Well</SelectItem>
                <SelectItem value="borehole">Borehole</SelectItem>
                <SelectItem value="spring">Spring</SelectItem>
                <SelectItem value="river">River</SelectItem>
                <SelectItem value="lake">Lake</SelectItem>
                <SelectItem value="tap">Tap</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex gap-2">
          <Dialog open={isTestFormOpen} onOpenChange={setIsTestFormOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <TestTube className="h-4 w-4 mr-2" />
                Add Test
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Record Water Quality Test</DialogTitle>
              </DialogHeader>
              <WaterQualityTestForm
                sources={sources}
                onSuccess={handleTestCompleted}
                onClose={() => setIsTestFormOpen(false)}
              />
            </DialogContent>
          </Dialog>
          {canManageSources && (
            <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  New Source
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add Water Source</DialogTitle>
                </DialogHeader>
                <WaterSourceForm onSuccess={handleSourceCreated} />
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Sources Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredSources.map((source) => (
          <Card
            key={source.id}
            className="cursor-pointer hover:shadow-md transition-shadow border-border"
            onClick={() => setSelectedSource(source)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span className="text-lg">{getSourceTypeIcon(source.source_type)}</span>
                    {source.name}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {source.location}
                  </CardDescription>
                </div>
                <Badge className={getQualityColor(source.quality_status)} variant="outline">
                  {source.quality_status.toUpperCase()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium capitalize">{source.source_type}</span>
                </div>
                {source.last_tested && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Last Tested:</span>
                    <span className="font-medium">{new Date(source.last_tested).toLocaleDateString()}</span>
                  </div>
                )}
                {source.ph_level && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">pH Level:</span>
                    <span className="font-medium">{source.ph_level}</span>
                  </div>
                )}
                {source.bacteria_count !== undefined && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Bacteria:</span>
                    <span className="font-medium">
                      {source.bacteria_count} CFU/ml
                      {source.bacteria_count > 0 && <AlertTriangle className="inline h-3 w-3 ml-1 text-red-500" />}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSources.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Droplets className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No water sources found</h3>
            <p className="text-muted-foreground text-center">
              {searchTerm || qualityFilter !== "all" || typeFilter !== "all"
                ? "Try adjusting your search or filters"
                : "Add your first water source to get started"}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Source Details Dialog */}
      {selectedSource && (
        <WaterSourceDetails
          source={selectedSource}
          isOpen={!!selectedSource}
          onClose={() => setSelectedSource(null)}
          onUpdate={(updatedSource) => {
            setSources(sources.map((s) => (s.id === updatedSource.id ? updatedSource : s)))
            setSelectedSource(null)
          }}
          canEdit={canManageSources}
        />
      )}
    </div>
  )
}
