import { Test, TestingModule } from '@nestjs/testing';
import { PrismaModule } from './src/prisma/prisma.module';
import { PrismaService } from './src/prisma/prisma.service';

async function runTests() {
  const moduleRef: TestingModule = await Test.createTestingModule({
    imports: [PrismaModule]
  }).compile();

  const prisma = moduleRef.get<PrismaService>(PrismaService);

  const targets = [
    'Airport T2',
    'BKC',
    'Inorbit Mall Vashi',
    'DY Patil Stadium',
    'Palm Beach Road',
    'CST',
    'Andheri Station'
  ];

  const results: any[] = [];
  for (const t of targets) {
    const q = 'SELECT id, name, category, latitude, longitude FROM "PointOfInterest" WHERE name % $1 OR aliases ?| array[$1] LIMIT 1';
    const r = await prisma.$queryRawUnsafe<any[]>(q, t);
    if (r.length > 0) {
      results.push({ target: t, poi: r[0] });
    }
  }

  console.log('--- FOUND POIs ---');
  console.log(JSON.stringify(results, (key, value) =>
    typeof value === 'bigint' ? value.toString() : value
  , 2));

  await prisma.$disconnect();
}

runTests().catch(console.error);
