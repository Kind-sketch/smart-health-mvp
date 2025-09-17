import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const water_source_id = searchParams.get("water_source_id")
    const overall_quality = searchParams.get("overall_quality")
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    // Build where clause
    const where: any = {}
    if (water_source_id) {
      where.waterSourceId = water_source_id
    }
    if (overall_quality) {
      where.overallQuality = overall_quality.toUpperCase()
    }

    const data = await prisma.waterQualityTest.findMany({
      where,
      include: {
        waterSource: {
          select: {
            name: true,
            location: true,
          },
        },
        testedBy: {
          select: {
            fullName: true,
          },
        },
      },
      orderBy: {
        testDate: 'desc',
      },
      take: Math.min(limit, 100),
    })

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication after implementing local auth
    
    const body = await request.json()
    const { water_source_id, ph_level, turbidity, bacteria_count, chemical_contaminants, overall_quality, notes } = body

    // Validate required fields
    if (!water_source_id || !overall_quality) {
      return NextResponse.json({ error: "Missing required fields: water_source_id, overall_quality" }, { status: 400 })
    }

    const data = await prisma.waterQualityTest.create({
      data: {
        waterSourceId: water_source_id,
        testedById: "temp-user-id", // TODO: Replace with actual user ID after auth implementation
        phLevel: ph_level ? parseFloat(ph_level) : null,
        turbidity: turbidity ? parseFloat(turbidity) : null,
        bacteriaCount: bacteria_count ? parseInt(bacteria_count) : null,
        chemicalContaminants: chemical_contaminants,
        overallQuality: overall_quality.toUpperCase(),
        notes,
        testDate: new Date(),
      },
      include: {
        waterSource: {
          select: {
            name: true,
            location: true,
          },
        },
        testedBy: {
          select: {
            fullName: true,
          },
        },
      },
    })

    // Update the water source with latest test results
    await prisma.waterSource.update({
      where: {
        id: water_source_id,
      },
      data: {
        qualityStatus: overall_quality.toUpperCase(),
        lastTested: new Date(),
        phLevel: ph_level ? parseFloat(ph_level) : null,
        turbidity: turbidity ? parseFloat(turbidity) : null,
        bacteriaCount: bacteria_count ? parseInt(bacteria_count) : null,
        chemicalContaminants: chemical_contaminants,
      },
    })

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
