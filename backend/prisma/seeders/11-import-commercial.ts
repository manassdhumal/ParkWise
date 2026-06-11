import { PrismaService,  } from '../../src/prisma/prisma.service';
import { fetchFromOverpass, MMR_BBOX } from './utils/overpass';
import { isPointInMMR } from './utils/mmr-polygon';

const prisma = new PrismaService();

async function importCommercial() {
  console.log('--- FETCHING COMMERCIAL HUBS ---');
  
  const query = `
    [out:json][timeout:120];
    (
      node["shop"="mall"](${MMR_BBOX});
      way["shop"="mall"](${MMR_BBOX});
      relation["shop"="mall"](${MMR_BBOX});
      node["building"="commercial"](${MMR_BBOX});
      way["building"="commercial"](${MMR_BBOX});
      relation["building"="commercial"](${MMR_BBOX});
    );
    out center;
  `;

  console.log('Querying Overpass API...');
  const data = await fetchFromOverpass(query);
  console.log(`Received ${data.elements.length} commercial elements.`);

  let imported = 0;
  for (const element of data.elements) {
    const lat = element.lat || element.center?.lat;
    const lon = element.lon || element.center?.lon;
    if (!lat || !lon || !isPointInMMR(lon, lat)) continue;

    const name = element.tags?.name || element.tags?.['name:en'];
    if (!name) continue;

    const type = element.tags.shop === 'mall' ? 'Mall' : 'Business District';
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + element.id;

    try {
      await prisma.$executeRawUnsafe(`
        INSERT INTO "PointOfInterest" (name, slug, category, type, latitude, longitude, geom, "updatedAt")
        VALUES ( 
          $1, 
          $2, 
          'RETAIL'::"POICategory", 
          $3::float,
          $4::float, 
          $5, 
          ST_SetSRID(ST_MakePoint($5, $4), 4326)::geography,
          NOW()
        )
      `, name, slug, type, lat, lon);
      imported++;
    } catch(e) {
      // ignore
    }
  }

  console.log(`Imported ${imported} Commercial Hubs.`);
}

if (require.main === module) {
  importCommercial()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
