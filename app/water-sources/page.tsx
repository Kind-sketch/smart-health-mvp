import { WaterSourcesClient } from "@/components/water-sources/water-sources-client"

export default async function WaterSourcesPage() {
  // Demo/mock data for local run (no Supabase)
  const mockSources = [
    {
      id: "ws1",
      name: "Riverside Well",
      location: "Riverside",
      latitude: 37.7749,
      longitude: -122.4194,
      source_type: "well",
      quality_status: "safe",
      last_tested: new Date().toISOString(),
      ph_level: 7.2,
      turbidity: 2.1,
      bacteria_count: 0,
      chemical_contaminants: [],
      notes: "Stable quality",
      created_at: new Date(Date.now() - 172_800_000).toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "ws2",
      name: "Hilltop Tap",
      location: "Hilltop",
      latitude: 37.75,
      longitude: -122.43,
      source_type: "tap",
      quality_status: "unsafe",
      last_tested: new Date(Date.now() - 86_400_000).toISOString(),
      ph_level: 6.5,
      turbidity: 5.6,
      bacteria_count: 120,
      chemical_contaminants: ["Lead"],
      notes: "Advisory in effect",
      created_at: new Date(Date.now() - 604_800_000).toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "ws3",
      name: "Lakeside Spring",
      location: "Lakeside",
      latitude: 37.78,
      longitude: -122.40,
      source_type: "spring",
      quality_status: "unknown",
      created_at: new Date(Date.now() - 259_200_000).toISOString(),
      updated_at: new Date().toISOString(),
    },
  ]

  const userRole = "user"

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Water Sources</h1>
        <p className="text-muted-foreground">Monitor and manage community water sources and quality</p>
      </div>
      <WaterSourcesClient initialData={mockSources} userRole={userRole} />
    </div>
  )
}
