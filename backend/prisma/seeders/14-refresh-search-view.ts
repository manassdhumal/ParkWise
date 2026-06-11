import { PrismaService,  } from '../../src/prisma/prisma.service';

const prisma = new PrismaService();

async function refreshSearch() {
  console.log('--- REFRESHING SEARCH_ENTITY_MV ---');
  
  // First, we need to spatially link POIs to LocationNodes
  console.log('Spatially assigning POIs to LocationNodes...');
  await prisma.$executeRawUnsafe(`
    UPDATE "PointOfInterest" p
    SET "locationNodeId" = subquery.id
    FROM (
      SELECT p2.id AS poi_id, l.id
      FROM "PointOfInterest" p2
      JOIN "LocationNode" l ON ST_Intersects(l.boundary::geometry, p2.geom::geometry)
      WHERE p2."locationNodeId" IS NULL
    ) AS subquery
    WHERE p.id = subquery.poi_id;
  `);

  console.log('Refreshing Materialized View...');
  await prisma.$executeRawUnsafe(`REFRESH MATERIALIZED VIEW CONCURRENTLY "SearchEntity_MV";`);
  
  console.log('Search Entity View successfully refreshed.');
}

if (require.main === module) {
  refreshSearch()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
