import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const location = searchParams.get("location")
    const quality_status = searchParams.get("quality_status")
    const source_type = searchParams.get("source_type")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    // Build where clause
    const where: any = {}
    if (location) {
      where.location = {
        contains: location,
        mode: 'insensitive'
      }
    }
    if (quality_status) {
      where.qualityStatus = quality_status.toUpperCase()
    }
    if (source_type) {
      where.sourceType = source_type.toUpperCase()
    }

    const data = await prisma.waterSource.findMany({
      where,
      select: {
        id: true,
        name: true,
        location: true,
        latitude: true,
        longitude: true,
        sourceType: true,
        qualityStatus: true,
        lastTested: true,
        phLevel: true,
        turbidity: true,
        bacteriaCount: true,
        createdAt: true,
        updatedAt: true,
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
    // TODO: Add authentication and role-based access control after implementing local auth
    
    const body = await request.json()
    const {
      name,
      location,
      latitude,
      longitude,
      source_type,
      quality_status,
      ph_level,
      turbidity,
      bacteria_count,
      chemical_contaminants,
      notes,
    } = body

    // Validate required fields
    if (!name || !location || !latitude || !longitude || !source_type) {
      return NextResponse.json(
        { error: "Missing required fields: name, location, latitude, longitude, source_type" },
        { status: 400 },
      )
    }

    const data = await prisma.waterSource.create({
      data: {
        name,
        location,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        sourceType: source_type.toUpperCase(),
        qualityStatus: quality_status ? quality_status.toUpperCase() : 'UNKNOWN',
        phLevel: ph_level ? parseFloat(ph_level) : null,
        turbidity: turbidity ? parseFloat(turbidity) : null,
        bacteriaCount: bacteria_count ? parseInt(bacteria_count) : null,
        chemicalContaminants: chemical_contaminants,
        notes,
      },
    })

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
