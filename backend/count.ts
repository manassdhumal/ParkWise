import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function count() {
  const c = await prisma.parkingCluster.count();
  const s = await prisma.parkingSpot.count();
  const r = await prisma.parkingRate.count();
  const a = await prisma.availabilityRecord.count();
  console.log('--- Inventory Audit ---');
  console.log('ParkingCluster:', c);
  console.log('ParkingSpot:', s);
  console.log('ParkingRate:', r);
  console.log('AvailabilityRecord:', a);
  await prisma.$disconnect();
}

count().catch(console.error);
