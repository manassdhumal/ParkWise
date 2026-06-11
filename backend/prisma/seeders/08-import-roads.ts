import { PrismaService,  } from '../../src/prisma/prisma.service';
import { fetchFromOverpass, MMR_BBOX } from './utils/overpass';
import { isPointInMMR } from './utils/mmr-polygon';

const prisma = new PrismaService();

async function importRoads() {
  console.log('--- FETCHING ROADS ---');
  
  // Fetch trunk, primary, secondary
  const query = `
    [out:json][timeout:180];
    (
      way["highway"~"trunk|primary|secondary"](${MMR_BBOX});
    );
    out geom;
  `;

  console.log('Querying Overpass API...');
  const data = await fetchFromOverpass(query);
  console.log(`Received ${data.elements.length} road elements.`);

  let imported = 0;
  for (const element of data.elements) {
    if (element.type !== 'way') continue;
    
    const name = element.tags?.name || element.tags?.['name:en'];
    if (!name) continue;

    // Check if at least one node is in MMR
    let inMMR = false;
    for (const node of element.geometry) {
      if (isPointInMMR(node.lon, node.lat)) {
        inMMR = true;
        break;
      }
    }
    if (!inMMR) continue;

    // Build LineString
    const lineString = element.geometry.map((n: any) => `${n.lon} ${n.lat}`).join(', ');
    if (element.geometry.length < 2) continue;

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + element.id;

    // Calculate centroid for quick lat/lon storage
    const lat = element.geometry[0].lat;
    const lon = element.geometry[0].lon;

    try {
      await prisma.$executeRawUnsafe(`
        INSERT INTO "PointOfInterest" (name, slug, category, type, latitude, longitude, geom, "updatedAt")
        VALUES ( 
          $1, 
          $2, 
          'TRANSPORT'::"POICategory", 
          'Road', 
          $3::float,
          $4::float, 
          ST_SetSRID(ST_MakePoint($4::float, $3::float), 4326)::geography,
          NOW()
        )
      `, name, slug, lat, lon);
      imported++;
    } catch(e) {
      // ignore
    }
  }

  console.log(`Imported ${imported} Roads.`);
}

if (require.main === module) {
  importRoads()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
