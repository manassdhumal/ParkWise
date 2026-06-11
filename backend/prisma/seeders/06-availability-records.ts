import { PrismaClient, AvailabilityRecordType, AvailabilityStatus } from '@prisma/client';

export async function seedAvailabilityRecords(prisma: any) {
  console.log('Seeding AvailabilityRecords...');

  // We need a dummy dataSource
  let defaultSource = await prisma.dataSource.findFirst();
  if (!defaultSource) {
    defaultSource = await prisma.dataSource.create({
      data: { sourceName: 'Seed Dummy Source', sourceType: 'PUBLIC_DATASET', isActive: true }
    });
  }

  const clusters = await prisma.parkingCluster.findMany();
  let availCount = 0;

  for (const cluster of clusters) {
    let occupancy = 50;

    if (cluster.name.includes('BKC')) {
      occupancy = Math.floor(Math.random() * 15) + 80; // 80 to 95%
    } else if (cluster.name.includes('Airport T2')) {
      occupancy = Math.floor(Math.random() * 20) + 50; // 50 to 70%
    } else if (cluster.name.includes('Inorbit Mall')) {
      occupancy = Math.floor(Math.random() * 40) + 40; // 40 to 80%
    } else if (cluster.clusterType === 'STREET') {
      occupancy = Math.floor(Math.random() * 80) + 10; // highly variable 10 to 90%
    }

    let status = AvailabilityStatus.AVAILABLE as any;
    if (occupancy >= 95) status = AvailabilityStatus.FULL as any;
    
    await prisma.availabilityRecord.create({
      data: {
        clusterId: cluster.id,
        dataSourceId: defaultSource.id,
        recordType: AvailabilityRecordType.ACTUAL,
        status,
        occupancyPercentage: occupancy,
        confidenceScore: Math.floor(Math.random() * 20) + 80, // 80 to 100
      }
    });

    availCount++;
  }

  console.log('Successfully seeded ' + availCount + ' AvailabilityRecords.');
  return availCount;
}
