import { PrismaClient, RateType, VerificationStatus } from '@prisma/client';

export async function seedParkingRates(prisma: any) {
  console.log('Seeding ParkingRates...');

  const clusters = await prisma.parkingCluster.findMany();
  let ratesCount = 0;

  for (const cluster of clusters) {
    let basePrice = 50;
    let isFree = false;

    if (cluster.name.includes('Airport T2')) {
      basePrice = Math.floor(Math.random() * 350) + 150; // 150 to 500
    } else if (cluster.name.includes('BKC') || cluster.name.includes('Corporate')) {
      basePrice = Math.floor(Math.random() * 200) + 50; // 50 to 250
    } else if (cluster.name.includes('Inorbit Mall')) {
      basePrice = Math.floor(Math.random() * 80) + 20; // 20 to 100
    } else if (cluster.name.includes('Palm Beach') || cluster.clusterType === 'STREET') {
      basePrice = 0;
      isFree = true;
    } else {
      basePrice = Math.floor(Math.random() * 80) + 20;
    }

    await prisma.parkingRate.create({
      data: {
        clusterId: cluster.id,
        rateType: RateType.HOURLY,
        basePrice: isFree ? 0 : basePrice,
        currency: 'INR',
        isFree,
        isActive: true,
        verificationStatus: cluster.verificationStatus,
      }
    });

    ratesCount++;
  }

  console.log('Successfully seeded ' + ratesCount + ' ParkingRates.');
  return ratesCount;
}
