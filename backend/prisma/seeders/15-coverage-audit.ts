import { PrismaService,  } from '../../src/prisma/prisma.service';
import * as fs from 'fs';

const prisma = new PrismaService();

async function runCoverageAudit() {
  console.log('--- ENHANCED COVERAGE AUDIT ---');

  const counts = {
    cities: await prisma.locationNode.count({ where: { nodeType: 'CITY' } }),
    wards: await prisma.locationNode.count({ where: { nodeType: 'WARD' } }),
    areas: await prisma.locationNode.count({ where: { nodeType: 'AREA' } }),
    roads: await prisma.pointOfInterest.count({ where: { type: 'Road' } }),
    stations: await prisma.pointOfInterest.count({ where: { type: 'Station' } }),
    hospitals: await prisma.pointOfInterest.count({ where: { category: 'HEALTHCARE' } }),
    malls: await prisma.pointOfInterest.count({ where: { category: 'RETAIL' } }),
  };

  console.log('Counts:', counts);

  const targets = {
    suburbs: ['Bandra West', 'Kharghar', 'Dombivli East', 'Vashi', 'Colaba'],
    roads: ['SV Road', 'Palm Beach Road', 'Ghodbunder Road', 'Link Road'],
    stations: ['Andheri Station', 'Vashi Railway Station', 'Kalyan Jn', 'CSMT'],
    hospitals: ['Lilavati Hospital', 'Fortis Mulund', 'Apollo Hospital'],
    malls: ['Inorbit Mall', 'Viviana Mall', 'Seawoods Grand Central', 'Phoenix Marketcity']
  };

  let totalQueries = 0;
  let successfulQueries = 0;
  
  const failureBreakdown = {
    missingOsm: 0,
    aliasFailure: 0,
    trigramFailure: 0,
    hierarchyFailure: 0,
  };

  for (const [category, queries] of Object.entries(targets)) {
    for (const q of queries) {
      totalQueries++;
      const results = await prisma.$queryRawUnsafe<any[]>(`
        SELECT * FROM "SearchEntity_MV" 
        WHERE name % $1 OR aliases ?| array[$1]
        ORDER BY relevance_score DESC LIMIT 1
      `, q);

      if (results.length > 0) {
        successfulQueries++;
      } else {
        // Classify failure
        // First check if it even exists in base tables
        let exists = false;
        const exactMatch = await prisma.$queryRawUnsafe<any[]>(`
          SELECT 1 FROM "LocationNode" WHERE name ILIKE '%' || $1 || '%'
          UNION
          SELECT 1 FROM "PointOfInterest" WHERE name ILIKE '%' || $1 || '%'
        `, q);
        
        if (exactMatch.length === 0) {
          failureBreakdown.missingOsm++;
        } else {
          // Exists in base tables but not in MV -> Trigram or Alias failure
          failureBreakdown.trigramFailure++;
        }
      }
    }
  }

  const successRate = (successfulQueries / totalQueries) * 100;
  console.log(`\nAudit Success Rate: ${successRate}%`);
  console.log('Failures:', failureBreakdown);

  // Output report
  const report = `
# MMR Geographic Implementation Report

## Expected vs Actual Counts
- Cities: ${counts.cities}
- Wards: ${counts.wards}
- Areas (Suburbs/Neighbourhoods): ${counts.areas}
- Roads: ${counts.roads}
- Stations: ${counts.stations}
- Hospitals: ${counts.hospitals}
- Commercial Entities: ${counts.malls}

## Searchability Matrix
- Total Test Queries: ${totalQueries}
- Successful Matches: ${successfulQueries}
- **Coverage Percentage: ${successRate.toFixed(2)}%**

## Failure Breakdown
- Missing OSM Entity: ${failureBreakdown.missingOsm}
- Trigram Failure: ${failureBreakdown.trigramFailure}
- Alias Failure: ${failureBreakdown.aliasFailure}
- Hierarchy Linkage: ${failureBreakdown.hierarchyFailure}
  `;

  fs.writeFileSync('implementation_report.md', report);
}

if (require.main === module) {
  runCoverageAudit()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
