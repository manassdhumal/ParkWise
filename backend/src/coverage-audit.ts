import { PrismaService } from './prisma/prisma.service';

const prisma = new PrismaService();

async function runAudit() {
  console.log('--- LOCATION NODE BY LEVEL ---');
  const nodeGroups = await prisma.locationNode.groupBy({
    by: ['nodeType'],
    _count: {
      id: true
    }
  });
  console.log(nodeGroups);

  console.log('--- POINT OF INTEREST BY CATEGORY ---');
  const poiGroups = await prisma.pointOfInterest.groupBy({
    by: ['category'],
    _count: {
      id: true
    }
  });
  console.log(poiGroups);

  console.log('--- REGION CHECK ---');
  const regions = [
    'Mumbai', 'Navi Mumbai', 'Thane', 'Panvel', 
    'Kalyan', 'Dombivli', 'Mira', 'Bhayandar', 
    'Vasai', 'Virar', 'Ulhasnagar', 'Bhiwandi'
  ];

  for (const region of regions) {
    const count = await prisma.locationNode.count({
      where: {
        name: {
          contains: region,
          mode: 'insensitive'
        }
      }
    });
    console.log(`Region ${region}: ${count} matches`);
  }

  // We should also look at SearchEntity_MV to see exact types available
  console.log('--- RAW TYPES ---');
  const types = await prisma.$queryRaw<any[]>`
    SELECT "type", COUNT(*) as count 
    FROM "PointOfInterest" 
    GROUP BY "type"
    ORDER BY count DESC
  `;
  console.log(types);
}

runAudit().catch(console.error).finally(() => prisma.$disconnect());
