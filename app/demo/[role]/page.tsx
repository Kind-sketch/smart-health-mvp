import { redirect } from "next/navigation"
import { DashboardClient } from "@/components/dashboard/dashboard-client"

interface DemoRolePageProps {
  params: {
    role: string
  }
}

export default async function DemoRolePage({ params }: DemoRolePageProps) {
  const { role } = params

  // Validate role
  if (!["admin", "health_worker", "user"].includes(role)) {
    redirect("/demo")
  }

  // Mock user data for demo
  const mockUser = {
    id: `demo-${role}-id`,
    email: `${role}@smarthealth.demo`,
    full_name: role === "admin" ? "Admin User" : role === "health_worker" ? "Health Worker" : "Community User",
    role: role as "admin" | "health_worker" | "user",
  }

  // Mock stats data
  const mockStats = {
    totalReports: role === "admin" ? 156 : role === "health_worker" ? 89 : 12,
    activeAlerts: role === "admin" ? 8 : role === "health_worker" ? 5 : 3,
    waterSources: role === "admin" ? 24 : role === "health_worker" ? 18 : 24,
    pendingReports: role === "admin" ? 12 : role === "health_worker" ? 8 : 2,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Demo Banner */}
      <div className="bg-primary/10 border-b border-primary/20 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">DEMO MODE</div>
            <span className="text-sm">
              Viewing as: <strong className="capitalize">{role.replace("_", " ")}</strong>({mockUser.full_name})
            </span>
          </div>
          <a href="/demo" className="text-sm text-primary hover:text-primary/80 underline underline-offset-4">
            Switch Role
          </a>
        </div>
      </div>

      <DashboardClient user={mockUser} stats={mockStats} isDemoMode={true} />
    </div>
  )
}
