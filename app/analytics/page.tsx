import { AnalyticsClient } from "@/components/analytics/analytics-client"

export default async function AnalyticsPage() {
  // Local demo mode: skip Supabase and API calls
  return (
    <div className="min-h-screen bg-background">
      <AnalyticsClient stats={null} healthReportsTimeSeries={[]} waterQualityTests={[]} />
    </div>
  )
}
