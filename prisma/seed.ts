import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create a temporary user to satisfy foreign key constraints
  const tempUser = await prisma.user.upsert({
    where: { id: 'temp-user-id' },
    update: {},
    create: {
      id: 'temp-user-id',
      email: 'temp@example.com',
      fullName: 'Temporary User',
      role: 'ADMIN',
    },
  })

  console.log('Created temporary user:', tempUser)

  // Create some sample data
  const healthReport = await prisma.healthReport.create({
    data: {
      userId: 'temp-user-id',
      location: 'Sample Location',
      latitude: 12.9716,
      longitude: 77.5946,
      symptoms: 'Sample symptoms for testing',
      severity: 'MEDIUM',
      ageGroup: 'ADULT_18_64',
      gender: 'OTHER',
      status: 'PENDING',
      additionalNotes: 'Sample health report for testing',
    },
  })

  const waterSource = await prisma.waterSource.create({
    data: {
      name: 'Sample Well',
      location: 'Sample Location',
      latitude: 12.9716,
      longitude: 77.5946,
      sourceType: 'WELL',
      qualityStatus: 'SAFE',
      phLevel: 7.2,
      turbidity: 1.5,
      bacteriaCount: 0,
      notes: 'Sample water source for testing',
    },
  })

  const alert = await prisma.alert.create({
    data: {
      title: 'Sample Alert',
      message: 'This is a sample alert for testing purposes',
      alertType: 'GENERAL',
      severity: 'LOW',
      location: 'Sample Location',
      latitude: 12.9716,
      longitude: 77.5946,
      createdBy: 'temp-user-id',
      isActive: true,
    },
  })

  const waterQualityTest = await prisma.waterQualityTest.create({
    data: {
      waterSourceId: waterSource.id,
      testedById: 'temp-user-id',
      phLevel: 7.2,
      turbidity: 1.5,
      bacteriaCount: 0,
      overallQuality: 'SAFE',
      notes: 'Sample water quality test for testing',
    },
  })

  console.log('Created sample data:', { healthReport, waterSource, alert, waterQualityTest })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })