import { Test, TestingModule } from '@nestjs/testing';
import { RecommendationService } from './src/modules/recommendation/recommendation.service';
import { SearchService } from './src/modules/search/search.service';
import { PrismaModule } from './src/prisma/prisma.module';
import { PrismaService } from './src/prisma/prisma.service';

async function runTests() {
  const moduleRef: TestingModule = await Test.createTestingModule({
    imports: [PrismaModule],
    providers: [RecommendationService, SearchService],
  }).compile();

  const searchService = moduleRef.get<SearchService>(SearchService);
  const recommendationService = moduleRef.get<RecommendationService>(RecommendationService);
  const prisma = moduleRef.get<PrismaService>(PrismaService);

  const targets = ['Inorbit Mall Vashi', 'BKC', 'DY Patil Stadium', 'Palm Beach', 'Airport T2'];

  console.log('--- Recommendation Engine Benchmarks ---\n');

  for (const target of targets) {
    console.log(`[Target: ${target}]`);
    
    // 1. Resolve
    let entityType, entityId, name;
    try {
      const searchRes = (await searchService.autocomplete(target)) as any[];
      if (searchRes.length === 0) {
        console.log(`  ❌ No destination found for ${target}\n`);
        continue;
      }
      entityType = searchRes[0].entityType;
      entityId = searchRes[0].entityId;
      name = searchRes[0].name;
    } catch(e: any) {
      console.log(`  ❌ Autocomplete error: ${e.message}\n`);
      continue;
    }

    console.log(`  ✓ Resolved Destination: ${name} (${entityType})`);

    // 2. Recommendation
    const startTime = Date.now();
    try {
      const recs: any = await recommendationService.search(entityType, entityId);
      const totalTime = Date.now() - startTime;
      
      console.log(`  ✓ Total Latency: ${totalTime}ms`);
      console.log(`  ✓ Result Status: ${recs.status}`);
      
      if (recs.results && recs.results.length > 0) {
        console.log(`  ✓ Top 2 Clusters Found:`);
        recs.results.slice(0, 2).forEach((r: any, idx: number) => {
          console.log(`    ${idx + 1}. ${r.clusterName}`);
          console.log(`       Score: ${r.score} (Dist: ${r.distanceMeters}m | Avail: ${r.availability} | Price: ${r.price} | Rel: ${r.reliability})`);
        });
      }
    } catch(e: any) {
      console.log(`  ❌ Recommendation error: ${e.message}`);
    }
    console.log('\n');
  }

  await prisma.$disconnect();
}

runTests().catch(console.error);
