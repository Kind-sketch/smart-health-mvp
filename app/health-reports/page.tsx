import { HealthReportsClient } from "@/components/health-reports/health-reports-client"

export default async function HealthReportsPage() {
  // Demo/mock data for local run (no Supabase)
  const mockReports = [
    {
      id: "hr1",
      location: "Riverside",
      latitude: 37.7749,
      longitude: -122.4194,
      symptoms: ["Fever", "Nausea"],
      severity: "high",
      age_group: "ADULT_18_64",
      gender: "FEMALE",
      additional_notes: "Symptoms started 2 days ago",
      status: "pending",
      created_at: new Date().toISOString(),
      users: { full_name: "Jane Doe", email: "jane@example.com" },
    },
    {
      id: "hr2",
      location: "Hilltop",
      symptoms: ["Cough"],
      severity: "medium",
      age_group: "YOUTH_6_17",
      status: "reviewed",
      created_at: new Date(Date.now() - 7200_000).toISOString(),
      users: { full_name: "John Smith", email: "john@example.com" },
    },
    {
      id: "hr3",
      location: "Lakeside",
      symptoms: ["Headache"],
      severity: "low",
      age_group: "ADULT_18_64",
      status: "resolved",
      created_at: new Date(Date.now() - 86_400_000).toISOString(),
      users: { full_name: "Alex Kim", email: "alex@example.com" },
    },
  ]

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Health Reports</h1>
        <p className="text-muted-foreground">Monitor and manage community health reports</p>
      </div>
      <HealthReportsClient initialData={mockReports} />
    </div>
  )
}
