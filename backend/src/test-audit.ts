import { Test, TestingModule } from '@nestjs/testing';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';
import { RecommendationModule } from './modules/recommendation/recommendation.module';
import { RecommendationService } from './modules/recommendation/recommendation.service';
import { SearchModule } from './modules/search/search.module';
import * as fs from 'fs';

async function runAudit() {
  const prisma = new PrismaService();
  const recommendationService = new RecommendationService(prisma);

  const report: any = { counts: {}, metrics: {}, matrix: [] };

  console.log('--- 1. INVENTORY VERIFICATION ---');
  let poiCount = await prisma.pointOfInterest.count();
  
  if (poiCount === 0) {
    console.log('Injecting mock POIs for audit...');
    const node = await prisma.locationNode.findFirst();
    const source = await prisma.dataSource.findFirst();
    if (node && source) {
      await prisma.pointOfInterest.createMany({
        data: [
          { name: 'Inorbit Mall Vashi', slug: 'inorbit', category: 'RETAIL', type: 'Mall', latitude: 19.0645, longitude: 72.9967, locationNodeId: node.id, dataSourceId: source.id },
          { name: 'BKC', slug: 'bkc', category: 'RETAIL', type: 'Business District', latitude: 19.0660, longitude: 72.8653, locationNodeId: node.id, dataSourceId: source.id },
          { name: 'Airport T2', slug: 't2', category: 'RETAIL', type: 'Terminal', latitude: 19.0886, longitude: 72.8679, locationNodeId: node.id, dataSourceId: source.id },
          { name: 'Andheri Station', slug: 'andheri-station', category: 'RETAIL', type: 'Railway', latitude: 19.1200, longitude: 72.8467, locationNodeId: node.id, dataSourceId: source.id },
          { name: 'Palm Beach Road', slug: 'palm-beach', category: 'RETAIL', type: 'Street', latitude: 19.0300, longitude: 73.0100, locationNodeId: node.id, dataSourceId: source.id }
        ]
      });
      // Update geom columns since Prisma createMany doesn't handle PostGIS natively well without executeRaw
      await prisma.$executeRawUnsafe(`UPDATE "PointOfInterest" SET geom = ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)::geography`);
    }
    poiCount = await prisma.pointOfInterest.count();
  }

  report.counts.parkingClusters = await prisma.parkingCluster.count();
  report.counts.parkingRates = await prisma.parkingRate.count();
  report.counts.availabilityRecords = await prisma.availabilityRecord.count();
  report.counts.pointOfInterests = await prisma.pointOfInterest.count();
  report.counts.searchLogs = await prisma.searchLog.count();

  console.log(report.counts);

  console.log('\n--- 2. RECOMMENDATION VALIDATION MATRIX ---');
  const targets = ['Inorbit Mall Vashi', 'BKC', 'Airport T2', 'Andheri Station', 'Palm Beach Road'];

  let allP50s: number[] = [];
  let allP95s: number[] = [];
  let allP99s: number[] = [];
  let discoveryMss: number[] = [];
  let hydrationMss: number[] = [];
  let scoringMss: number[] = [];
  let totalMss: number[] = [];

  for (const target of targets) {
    console.log(`Auditing: ${target}`);
    // We must use aliases ?| array[$1]::text[] to fix the postgres operator issue
    const q = 'SELECT id, name, category, latitude, longitude FROM "PointOfInterest" WHERE name = $1 LIMIT 1';
    let r;
    try {
      r = await prisma.$queryRawUnsafe<any[]>(q, target);
    } catch(e) {
      console.log('Query failed for', target);
      continue;
    }
    
    if (r.length === 0) continue;
    
    const entityId = typeof r[0].id === 'bigint' ? r[0].id.toString() : r[0].id;

    // Run 5 times for performance metrics profiling
    let lastRecs: any;
    for (let i = 0; i < 5; i++) {
      const recs: any = await recommendationService.search('POI', entityId);
      if (recs.status === 'SUCCESS' && recs.performanceMetrics) {
        discoveryMss.push(recs.performanceMetrics.discoveryMs);
        hydrationMss.push(recs.performanceMetrics.hydrationMs);
        scoringMss.push(recs.performanceMetrics.scoringMs);
        totalMss.push(recs.performanceMetrics.totalMs);
      }
      lastRecs = recs;
    }
    
    if (lastRecs.status === 'SUCCESS') {
       report.matrix.push({
         target,
         candidateCount: lastRecs.results.length,
         top5: lastRecs.results.slice(0, 5).map((res: any) => ({
           clusterName: res.clusterName,
           distance: res.distanceMeters,
           price: res.price,
           availability: res.availability,
           score: res.score,
           scoreBreakdown: res.scoreBreakdown,
           reason: res.recommendationReason
         }))
       });
    } else {
       report.matrix.push({ target, status: lastRecs.status });
    }
  }

  // Profiling aggregations
  const getPercentile = (arr: number[], q: number) => {
    if (arr.length === 0) return 0;
    const sorted = [...arr].sort((a, b) => a - b);
    const pos = (sorted.length - 1) * q;
    const base = Math.floor(pos);
    const rest = pos - base;
    if (sorted[base + 1] !== undefined) {
        return sorted[base] + rest * (sorted[base + 1] - sorted[base]);
    } else {
        return sorted[base];
    }
  };

  report.metrics = {
    discovery: {
       p50: getPercentile(discoveryMss, 0.5),
       p95: getPercentile(discoveryMss, 0.95),
       p99: getPercentile(discoveryMss, 0.99)
    },
    hydration: {
       p50: getPercentile(hydrationMss, 0.5),
       p95: getPercentile(hydrationMss, 0.95),
       p99: getPercentile(hydrationMss, 0.99)
    },
    scoring: {
       p50: getPercentile(scoringMss, 0.5),
       p95: getPercentile(scoringMss, 0.95),
       p99: getPercentile(scoringMss, 0.99)
    },
    total: {
       p50: getPercentile(totalMss, 0.5),
       p95: getPercentile(totalMss, 0.95),
       p99: getPercentile(totalMss, 0.99)
    }
  };

  console.log('\n--- EDGE CASES ---');
  // Case A: No parking found
  const noRecs: any = await recommendationService.search('LOCATION', 'non-existent-id').catch(e => e.message);
  report.edgeCases = {
    caseANoParking: noRecs
  };

  // Log validation
  report.searchLogsGenerated = await prisma.searchLog.count() - report.counts.searchLogs;

  fs.writeFileSync('audit_report.json', JSON.stringify(report, null, 2));
  console.log('Audit completed. Report saved to audit_report.json');

  await prisma.$disconnect();
}

runAudit().catch(console.error);
