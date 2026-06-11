import { PrismaService } from '../../src/prisma/prisma.service';
import { fetchFromOverpass } from './utils/overpass';

const prisma = new PrismaService();

const MUMBAI_BBOX = '18.89,72.75,19.35,73.15'; // Rough bounding box for Mumbai/Thane/Navi Mumbai

// We will query nwr by name matching
const LANDMARKS = {
  HEALTHCARE: [
    'Lilavati Hospital', 'Hinduja Hospital', 'KEM Hospital', 'Tata Memorial', 
    'Fortis', 'Kokilaben', 'Hiranandani'
  ],
  RETAIL: [
    'Viviana', 'Palladium', 'Phoenix Marketcity', 'R City', 
    'Oberoi Mall', 'Infiniti', 'Seawoods', 'Inorbit'
  ],
  COMMERCIAL: [
    'Bandra Kurla Complex', 'Mindspace', 'Reliance Corporate Park', 
    'Millennium Business Park', 'MIDC'
  ]
};

async function ingestTargetLandmarks() {
  console.log('--- STARTING TARGET LANDMARK INGESTION ---');

  let dataSource = await prisma.dataSource.findUnique({ where: { sourceName: 'OSM' } });
  if (!dataSource) {
    dataSource = await prisma.dataSource.create({
      data: {
        sourceName: 'OSM',
        description: 'OpenStreetMap',
        sourceType: 'API',
        reliabilityScore: 80,
      }
    });
  }

  // We need a fallback location node. We will assign them to the closest LocationNode if possible,
  // or a global MMR node. Let's find any Node.
  const fallbackNode = await prisma.locationNode.findFirst();
  if (!fallbackNode) {
    throw new Error('No LocationNodes found in DB. Cannot insert POIs.');
  }

  const queries = [];
  
  for (const [category, names] of Object.entries(LANDMARKS)) {
    const regex = names.join('|');
    const query = `
      [out:json][timeout:120];
      (
        nwr["name"~"${regex}", i](${MUMBAI_BBOX});
        nwr["alt_name"~"${regex}", i](${MUMBAI_BBOX});
      );
      out center;
    `;
    
    console.log(`Querying ${category} landmarks...`);
    try {
      const data = await fetchFromOverpass(query);
      console.log(`Received ${data.elements.length} elements for ${category}`);

      let imported = 0;
      for (const element of data.elements) {
        const lat = element.lat || element.center?.lat;
        const lon = element.lon || element.center?.lon;
        if (!lat || !lon) continue;

        const name = element.tags?.name || element.tags?.['name:en'] || element.tags?.alt_name;
        if (!name) continue;

        // Skip roads or tiny things if they accidentally match, but for now we trust the name match
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + element.id;

        let dbCategory = 'OTHER';
        if (category === 'HEALTHCARE') dbCategory = 'HEALTHCARE';
        if (category === 'RETAIL') dbCategory = 'RETAIL';
        if (category === 'COMMERCIAL') dbCategory = 'BUSINESS';

        try {
          await prisma.$executeRawUnsafe(`
            INSERT INTO "PointOfInterest" (name, slug, category, type, latitude, longitude, geom, "updatedAt", "locationNodeId", "dataSourceId")
            VALUES (
              $1, 
              $2, 
              $3::"POICategory", 
              'TargetLandmark', 
              $4::float, 
              $5::float, 
              ST_SetSRID(ST_MakePoint($5::float, $4::float), 4326)::geography,
              NOW(),
              $6,
              $7
            )
            ON CONFLICT (slug) DO NOTHING;
          `, name, slug, dbCategory, lat, lon, fallbackNode.id, dataSource.id);
          imported++;
        } catch(e) {}
      }
      console.log(`Imported ${imported} target landmarks for ${category}`);

      // Delay to avoid Overpass limits
      await new Promise(r => setTimeout(r, 5000));
    } catch(e) {
      console.error(`Failed to fetch ${category}:`, e.message);
    }
  }

  console.log('--- TARGET LANDMARK INGESTION COMPLETE ---');
}

if (require.main === module) {
  ingestTargetLandmarks()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
