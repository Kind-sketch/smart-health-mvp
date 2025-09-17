import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const location = searchParams.get("location")
    const severity = searchParams.get("severity")
    const status = searchParams.get("status")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    // Build where clause
    const where: any = {}
    if (location) {
      where.location = {
        contains: location,
        mode: 'insensitive'
      }
    }
    if (severity) {
      where.severity = severity.toUpperCase()
    }
    if (status) {
      where.status = status.toUpperCase()
    }

    const data = await prisma.healthReport.findMany({
      where,
      select: {
        id: true,
        location: true,
        latitude: true,
        longitude: true,
        symptoms: true,
        severity: true,
        ageGroup: true,
        gender: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            fullName: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: Math.min(limit, 100), // Cap at 100 records
    })

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication back after implementing local auth
    // For now, we'll use a default user ID or create anonymous reports
    
    const body = await request.json()
    const { location, latitude, longitude, symptoms, severity, age_group, gender, additional_notes } = body

    // Validate required fields
    if (!location || !symptoms || !severity || !age_group) {
      return NextResponse.json(
        { error: "Missing required fields: location, symptoms, severity, age_group" },
        { status: 400 },
      )
    }

    const data = await prisma.healthReport.create({
      data: {
        userId: "temp-user-id", // TODO: Replace with actual user ID after auth implementation
        location,
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        symptoms,
        severity: severity.toUpperCase(),
        ageGroup: age_group.toUpperCase(),
        gender: gender ? gender.toUpperCase() : null,
        additionalNotes: additional_notes,
        status: 'PENDING',
      },
      include: {
        user: {
          select: {
            fullName: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
