import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const alert_type = searchParams.get("alert_type")
    const severity = searchParams.get("severity")
    const is_active = searchParams.get("is_active")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    // Build where clause
    const where: any = {}
    if (alert_type) {
      where.alertType = alert_type.toUpperCase()
    }
    if (severity) {
      where.severity = severity.toUpperCase()
    }
    if (is_active !== null) {
      where.isActive = is_active === "true"
    }

    const data = await prisma.alert.findMany({
      where,
      include: {
        createdBy: {
          select: {
            fullName: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
    })

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication and role-based access control after implementing local auth
    
    const body = await request.json()
    const { title, message, alert_type, severity, location, latitude, longitude, expires_at } = body

    // Validate required fields
    if (!title || !message || !alert_type || !severity) {
      return NextResponse.json(
        { error: "Missing required fields: title, message, alert_type, severity" },
        { status: 400 },
      )
    }

    const data = await prisma.alert.create({
      data: {
        title,
        message,
        alertType: alert_type.toUpperCase(),
        severity: severity.toUpperCase(),
        location,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        expiresAt: expires_at ? new Date(expires_at) : null,
        createdById: "temp-user-id", // TODO: Replace with actual user ID after auth implementation
        isActive: true,
      },
      include: {
        createdBy: {
          select: {
            fullName: true,
          },
        },
      },
    })

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
