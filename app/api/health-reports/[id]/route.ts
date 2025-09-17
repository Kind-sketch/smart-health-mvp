import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const data = await prisma.healthReport.findUnique({
      where: {
        id: id,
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

    if (!data) {
      return NextResponse.json({ error: "Health report not found" }, { status: 404 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    
    // TODO: Add authentication after implementing local auth

    const body = await request.json()
    const { status, additional_notes } = body

    const data = await prisma.healthReport.update({
      where: {
        id: id,
      },
      data: {
        status: status ? status.toUpperCase() : undefined,
        additionalNotes: additional_notes,
        updatedAt: new Date(),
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

    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
