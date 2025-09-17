import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const data = await prisma.waterSource.findUnique({
      where: {
        id: id,
      },
      include: {
        waterQualityTests: {
          include: {
            testedBy: {
              select: {
                fullName: true,
              },
            },
          },
          orderBy: {
            testDate: 'desc',
          },
        },
      },
    })

    if (!data) {
      return NextResponse.json({ error: "Water source not found" }, { status: 404 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    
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

    // Prepare update data, converting field names and types
    const updateData: any = {
      updatedAt: new Date(),
    }

    if (name !== undefined) updateData.name = name
    if (location !== undefined) updateData.location = location
    if (latitude !== undefined) updateData.latitude = parseFloat(latitude)
    if (longitude !== undefined) updateData.longitude = parseFloat(longitude)
    if (source_type !== undefined) updateData.sourceType = source_type.toUpperCase()
    if (quality_status !== undefined) updateData.qualityStatus = quality_status.toUpperCase()
    if (ph_level !== undefined) updateData.phLevel = parseFloat(ph_level)
    if (turbidity !== undefined) updateData.turbidity = parseFloat(turbidity)
    if (bacteria_count !== undefined) updateData.bacteriaCount = parseInt(bacteria_count)
    if (chemical_contaminants !== undefined) updateData.chemicalContaminants = chemical_contaminants
    if (notes !== undefined) updateData.notes = notes

    const data = await prisma.waterSource.update({
      where: {
        id: id,
      },
      data: updateData,
    })

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
