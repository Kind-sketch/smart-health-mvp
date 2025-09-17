import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)

    // Get optimized statistics using database queries
    const [
      healthReportsTotal,
      healthReportsBySeverity,
      healthReportsByStatus,
      recentHealthReports,
      waterSourcesTotal,
      waterSourcesByQuality,
      waterSourcesByType,
      activeAlerts,
      alertsBySeverity,
      alertsByType
    ] = await Promise.all([
      // Health Reports Stats
      prisma.healthReport.count(),
      prisma.healthReport.groupBy({
        by: ['severity'],
        _count: true
      }),
      prisma.healthReport.groupBy({
        by: ['status'],
        _count: true
      }),
      prisma.healthReport.count({
        where: {
          createdAt: {
            gte: weekAgo
          }
        }
      }),
      // Water Sources Stats
      prisma.waterSource.count(),
      prisma.waterSource.groupBy({
        by: ['qualityStatus'],
        _count: true
      }),
      prisma.waterSource.groupBy({
        by: ['sourceType'],
        _count: true
      }),
      // Alerts Stats
      prisma.alert.count({
        where: { isActive: true }
      }),
      prisma.alert.groupBy({
        by: ['severity'],
        where: { isActive: true },
        _count: true
      }),
      prisma.alert.groupBy({
        by: ['alertType'],
        where: { isActive: true },
        _count: true
      })
    ])

    // Build stats object
    const stats = {
      healthReports: {
        total: healthReportsTotal,
        bySeverity: {
          low: healthReportsBySeverity.find(s => s.severity === 'LOW')?._count || 0,
          medium: healthReportsBySeverity.find(s => s.severity === 'MEDIUM')?._count || 0,
          high: healthReportsBySeverity.find(s => s.severity === 'HIGH')?._count || 0,
          critical: healthReportsBySeverity.find(s => s.severity === 'CRITICAL')?._count || 0,
        },
        byStatus: {
          pending: healthReportsByStatus.find(s => s.status === 'PENDING')?._count || 0,
          reviewed: healthReportsByStatus.find(s => s.status === 'REVIEWED')?._count || 0,
          resolved: healthReportsByStatus.find(s => s.status === 'RESOLVED')?._count || 0,
        },
        recent: recentHealthReports,
      },
      waterSources: {
        total: waterSourcesTotal,
        byQuality: {
          safe: waterSourcesByQuality.find(s => s.qualityStatus === 'SAFE')?._count || 0,
          unsafe: waterSourcesByQuality.find(s => s.qualityStatus === 'UNSAFE')?._count || 0,
          contaminated: waterSourcesByQuality.find(s => s.qualityStatus === 'CONTAMINATED')?._count || 0,
          unknown: waterSourcesByQuality.find(s => s.qualityStatus === 'UNKNOWN')?._count || 0,
        },
        byType: {
          well: waterSourcesByType.find(s => s.sourceType === 'WELL')?._count || 0,
          borehole: waterSourcesByType.find(s => s.sourceType === 'BOREHOLE')?._count || 0,
          spring: waterSourcesByType.find(s => s.sourceType === 'SPRING')?._count || 0,
          river: waterSourcesByType.find(s => s.sourceType === 'RIVER')?._count || 0,
          lake: waterSourcesByType.find(s => s.sourceType === 'LAKE')?._count || 0,
          tap: waterSourcesByType.find(s => s.sourceType === 'TAP')?._count || 0,
        },
      },
      alerts: {
        total: activeAlerts,
        bySeverity: {
          low: alertsBySeverity.find(s => s.severity === 'LOW')?._count || 0,
          medium: alertsBySeverity.find(s => s.severity === 'MEDIUM')?._count || 0,
          high: alertsBySeverity.find(s => s.severity === 'HIGH')?._count || 0,
          critical: alertsBySeverity.find(s => s.severity === 'CRITICAL')?._count || 0,
        },
        byType: {
          health_outbreak: alertsByType.find(s => s.alertType === 'HEALTH_OUTBREAK')?._count || 0,
          water_contamination: alertsByType.find(s => s.alertType === 'WATER_CONTAMINATION')?._count || 0,
          general: alertsByType.find(s => s.alertType === 'GENERAL')?._count || 0,
        },
      },
    }

    const res = NextResponse.json({ data: stats })
    res.headers.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=30")
    return res
  } catch (error) {
    console.error('Dashboard stats error:', error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
