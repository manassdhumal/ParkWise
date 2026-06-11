import { Test, TestingModule } from '@nestjs/testing';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { RecommendationModule } from './modules/recommendation/recommendation.module';
import { RecommendationService } from './modules/recommendation/recommendation.service';
import { SearchModule } from './modules/search/search.module';
import { SearchService } from './modules/search/search.service';

import { seedParkingClusters } from '../prisma/seeders/04-parking-clusters';
import { seedParkingRates } from '../prisma/seeders/05-parking-rates';
import { seedAvailabilityRecords } from '../prisma/seeders/06-availability-records';

async function runSeeders() {
  const moduleRef: TestingModule = await Test.createTestingModule({
    imports: [PrismaModule, RecommendationModule, SearchModule]
  }).compile();

  const prisma = moduleRef.get<PrismaService>(PrismaService);
  const searchService = moduleRef.get<SearchService>(SearchService);
  const recommendationService = moduleRef.get<RecommendationService>(RecommendationService);

  console.log('--- STARTING PHASE 4.2.2 EXECUTION ---\n');

  // 1. Run Seeders
  await seedParkingClusters(prisma);
  await seedParkingRates(prisma);
  await seedAvailabilityRecords(prisma);

  console.log('\n--- VALIDATION COUNTS ---');
  const cCount = await prisma.parkingCluster.count();
  const rCount = await prisma.parkingRate.count();
  const aCount = await prisma.availabilityRecord.count();
  
  console.log('ParkingCluster: ' + cCount);
  console.log('ParkingRate: ' + rCount);
  console.log('AvailabilityRecord: ' + aCount);

  console.log('\n--- SMOKE TEST ---');
  const targets = ['Inorbit Mall Vashi', 'BKC', 'Airport T2'];

  for (const target of targets) {
    console.log('[Target: ' + target + ']');
    try {
      const q = 'SELECT id, name, category, latitude, longitude FROM "PointOfInterest" WHERE name % $1 OR aliases ?| array[$1] LIMIT 1';
      const r = await prisma.$queryRawUnsafe<any[]>(q, target);
      if (r.length === 0) {
        console.log('  ❌ No anchor POI found.');
        continue;
      }
      
      const entityId = typeof r[0].id === 'bigint' ? r[0].id.toString() : r[0].id;
      
      const recs: any = await recommendationService.search('POI', entityId);
      
      console.log('  ✓ Status: ' + recs.status);
      if (recs.results && recs.results.length > 0) {
        console.log('  ✓ Top Recommendation: ' + recs.results[0].clusterName);
        console.log('    Reason: ' + recs.results[0].recommendationReason);
        console.log('    Score Breakdown: ', recs.results[0].scoreBreakdown);
      }
    } catch(e: any) {
      console.log('  ❌ Error: ' + e.message);
    }
    console.log('');
  }

  await prisma.$disconnect();
}

runSeeders().catch(console.error);
