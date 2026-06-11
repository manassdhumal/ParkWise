import { PrismaService,  } from '../../src/prisma/prisma.service';
import { fetchFromOverpass, MMR_BBOX } from './utils/overpass';
import { isPointInMMR } from './utils/mmr-polygon';

const prisma = new PrismaService();

async function importHealthcare() {
  console.log('--- FETCHING HEALTHCARE ---');
  
  const query = `
    [out:json][timeout:120];
    (
      node["amenity"="hospital"](${MMR_BBOX});
      way["amenity"="hospital"](${MMR_BBOX});
      relation["amenity"="hospital"](${MMR_BBOX});
    );
    out center;
  `;

  console.log('Querying Overpass API...');
  const data = await fetchFromOverpass(query);
  console.log(`Received ${data.elements.length} healthcare elements.`);

  let imported = 0;
  for (const element of data.elements) {
    const lat = element.lat || element.center?.lat;
    const lon = element.lon || element.center?.lon;
    if (!lat || !lon || !isPointInMMR(lon, lat)) continue;

    const name = element.tags?.name || element.tags?.['name:en'];
    if (!name) continue;

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + element.id;

    try {
      await prisma.$executeRawUnsafe(`
        INSERT INTO "PointOfInterest" (name, slug, category, type, latitude, longitude, geom, "updatedAt")
        VALUES ( 
          $1, 
          $2, 
          'HEALTHCARE'::"POICategory", 
          'Hospital', 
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

  console.log(`Imported ${imported} Healthcare Locations.`);
}

if (require.main === module) {
  importHealthcare()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
