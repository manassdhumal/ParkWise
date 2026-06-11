import { Test, TestingModule } from '@nestjs/testing';
import { SearchService } from './src/modules/search/search.service';
import { PrismaModule } from './src/prisma/prisma.module';
import { PrismaService } from './src/prisma/prisma.service';

async function runTests() {
  const moduleRef: TestingModule = await Test.createTestingModule({
    imports: [PrismaModule],
    providers: [SearchService],
  }).compile();

  const searchService = moduleRef.get<SearchService>(SearchService);
  const prisma = moduleRef.get<PrismaService>(PrismaService);

  // Ensure MV is populated
  await prisma.$executeRawUnsafe(`REFRESH MATERIALIZED VIEW "SearchEntity_MV";`);

  const queries = ['BKC', 'VT', 'Inorbit', 'Palm Beach', 'DY Patil', 'Inorbt'];

  console.log('--- Search Autocomplete Tests ---');
  for (const q of queries) {
    const start = Date.now();
    const results = (await searchService.autocomplete(q)) as any[];
    const latency = Date.now() - start;
    
    console.log(`Query: "${q}" | Latency: ${latency}ms | Results: ${results.length}`);
    if (results.length > 0) {
      console.log(`  Top Match: ${results[0].name} (Score: ${results[0].rankingScore})`);
    } else {
      console.log(`  No matches found.`);
    }
  }

  console.log('\n--- Search Resolve Tests ---');
  try {
    const results = (await searchService.autocomplete('BKC')) as any[];
    if (results.length > 0) {
      const topMatch = results[0];
      const start = Date.now();
      const details = await searchService.resolve(topMatch.entityType, topMatch.entityId);
      const latency = Date.now() - start;
      console.log(`Resolved ${topMatch.name} | Latency: ${latency}ms`);
      console.log(`  Coordinates:`, details.coordinates);
    }
  } catch (e) {
    console.error('Resolve Error:', e.message);
  }

  await prisma.$disconnect();
}

runTests().catch(console.error);
