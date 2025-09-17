import { AlertsClient } from "@/components/alerts/alerts-client"

export default async function AlertsPage() {
  // Demo/mock data for local run (no Supabase)
  const mockAlerts = [
    {
      id: "a1",
      title: "Cholera Outbreak",
      message: "Increased cases reported near Riverside",
      alert_type: "health_outbreak",
      severity: "high",
      location: "Riverside",
      latitude: 37.7749,
      longitude: -122.4194,
      is_active: true,
      created_at: new Date().toISOString(),
      expires_at: undefined,
      users: { full_name: "Admin User" },
    },
    {
      id: "a2",
      title: "Water Contamination: High Turbidity",
      message: "Water source at Hilltop shows high turbidity levels",
      alert_type: "water_contamination",
      severity: "medium",
      location: "Hilltop",
      is_active: true,
      created_at: new Date(Date.now() - 3600_000).toISOString(),
      users: { full_name: "Health Worker" },
    },
    {
      id: "a3",
      title: "Community Notice",
      message: "Free health screening this weekend at Community Center",
      alert_type: "general",
      severity: "low",
      is_active: false,
      created_at: new Date(Date.now() - 86_400_000).toISOString(),
    },
  ]

  const userRole = "user"

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <div className="flex-1">
          <div className="container mx-auto py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">System Alerts</h1>
              <p className="text-muted-foreground">Monitor and manage community health and safety alerts</p>
            </div>
            <AlertsClient initialData={mockAlerts} userRole={userRole} />
          </div>
        </div>
      </div>
    </div>
  )
}
