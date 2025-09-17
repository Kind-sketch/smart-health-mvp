import { DemoHealthReportsPage } from "@/components/demo/demo-health-reports-page"

interface DemoHealthReportsPageProps {
  params: {
    role: string
  }
}

export default function DemoHealthReports({ params }: DemoHealthReportsPageProps) {
  const { role } = params

  if (!["admin", "health_worker", "user"].includes(role)) {
    return <div>Invalid role</div>
  }

  return <DemoHealthReportsPage role={role as "admin" | "health_worker" | "user"} />
}
