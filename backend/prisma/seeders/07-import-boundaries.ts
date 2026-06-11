import { PrismaService } from '../../src/prisma/prisma.service';
import { LocationNodeType } from '@prisma/client';
import { fetchFromOverpass, MMR_BBOX } from './utils/overpass';
import { isPointInMMR } from './utils/mmr-polygon';

const prisma = new PrismaService();

async function importBoundaries() {
  console.log('--- FETCHING BOUNDARIES ---');
  
  // place=city, place=town, place=suburb, place=neighbourhood
  const query = `
    [out:json][timeout:120];
    (
      node["place"~"city|town|suburb|neighbourhood"](${MMR_BBOX});
      way["place"~"city|town|suburb|neighbourhood"](${MMR_BBOX});
      relation["place"~"city|town|suburb|neighbourhood"](${MMR_BBOX});
    );
    out center;
  `;

  console.log('Querying Overpass API...');
  const data = await fetchFromOverpass(query);
  console.log(`Received ${data.elements.length} boundary elements.`);

  let imported = 0;
  for (const element of data.elements) {
    const lat = element.lat || element.center?.lat;
    const lon = element.lon || element.center?.lon;
    if (!lat || !lon) continue;
    
    if (!isPointInMMR(lon, lat)) continue;

    const name = element.tags?.name || element.tags?.['name:en'];
    if (!name) continue;

    const place = element.tags.place;
    let nodeType = LocationNodeType.AREA;
    if (place === 'city' || place === 'town') nodeType = LocationNodeType.CITY;

    // Approximate a Polygon around the centroid
    // For a city, ~5km radius. For an area, ~1km radius.
    const radiusDegree = nodeType === LocationNodeType.CITY ? 0.05 : 0.01;
    
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    try {
      await prisma.$executeRawUnsafe(`
        INSERT INTO "LocationNode" (id, name, slug, "nodeType", latitude, longitude, geom, boundary, "updatedAt")
        VALUES (
          gen_random_uuid(), 
          $1, 
          $2, 
          $3::"LocationNodeType", 
          $4, 
          $5, 
          ST_SetSRID(ST_MakePoint($5, $4), 4326)::geography,
          ST_Buffer(ST_SetSRID(ST_MakePoint($5, $4), 4326)::geography, ${radiusDegree * 111000})::geography,
          NOW()
        )
        ON CONFLICT (slug) DO NOTHING;
      `, name, slug, nodeType, lat, lon);
      imported++;
    } catch(e) {
      // ignore
    }
  }

  console.log(`Imported ${imported} Boundary LocationNodes.`);
}

if (require.main === module) {
  importBoundaries()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
