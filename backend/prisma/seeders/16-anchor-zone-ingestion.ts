import { PrismaService } from '../../src/prisma/prisma.service';
import { fetchFromOverpass } from './utils/overpass';

const prisma = new PrismaService();

const ANCHOR_ZONES = [
  { name: 'Bandra', lat: 19.055, lon: 72.830, radius: 4000 },
  { name: 'Colaba/Fort', lat: 18.925, lon: 72.830, radius: 3000 },
  { name: 'Andheri', lat: 19.115, lon: 72.840, radius: 5000 },
  { name: 'Vashi', lat: 19.075, lon: 72.998, radius: 4000 },
  { name: 'Thane West', lat: 19.200, lon: 72.970, radius: 5000 },
];

async function ingestAnchorZones() {
  console.log('--- FETCHING ANCHOR ZONES ---');
  
  // Ensure OSM data source exists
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

  for (const zone of ANCHOR_ZONES) {
    console.log(`\nProcessing ${zone.name}...`);
    // Ensure LocationNode for this anchor exists
    let locationNode = await prisma.locationNode.findFirst({ where: { name: { contains: zone.name } } });
    if (!locationNode) {
      const slug = zone.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-anchor';
      await prisma.$executeRawUnsafe(`
        INSERT INTO "LocationNode" (id, name, slug, "nodeType", latitude, longitude, geom, boundary, "updatedAt")
        VALUES (
          gen_random_uuid(), 
          $1, 
          $2, 
          'AREA'::"LocationNodeType", 
          $3, 
          $4, 
          ST_SetSRID(ST_MakePoint($4::float, $3::float), 4326)::geography,
          ST_Buffer(ST_SetSRID(ST_MakePoint($4::float, $3::float), 4326)::geography, 1000)::geography,
          NOW()
        )
        ON CONFLICT (slug) DO NOTHING;
      `, zone.name, slug, zone.lat, zone.lon);
      locationNode = await prisma.locationNode.findFirst({ where: { name: zone.name } });
    }

    if (!locationNode) {
      console.log(`Failed to create or find LocationNode for ${zone.name}`);
      continue;
    }

    const radiusDegree = zone.radius / 111000;
    const s = zone.lat - radiusDegree;
    const n = zone.lat + radiusDegree;
    const w = zone.lon - radiusDegree;
    const e = zone.lon + radiusDegree;
    const bbox = `${s},${w},${n},${e}`;

    const query = `
      [out:json][timeout:120];
      (
        way["highway"~"trunk|primary|secondary|tertiary|residential"](${bbox});
        node["railway"~"station"](${bbox});
        node["public_transport"~"station"](${bbox});
        node["amenity"~"hospital|clinic"](${bbox});
        node["shop"~"mall|department_store"](${bbox});
        node["tourism"~"attraction|museum|theme_park"](${bbox});
        node["amenity"~"university|college|school"](${bbox});
      );
      out center;
    `;

    console.log(`Querying Overpass for POIs in ${zone.name}...`);
    try {
      const data = await fetchFromOverpass(query);
      console.log(`Received ${data.elements.length} elements for ${zone.name}`);

      let imported = 0;
      for (const element of data.elements) {
        const lat = element.lat || element.center?.lat;
        const lon = element.lon || element.center?.lon;
        if (!lat || !lon) continue;

        const name = element.tags?.name || element.tags?.['name:en'];
        if (!name) continue;

        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + element.id;

        let category = 'OTHER';
        let type = 'Unknown';
        if (element.tags.highway) { category = 'TRANSPORT'; type = 'Road'; }
        else if (element.tags.railway || element.tags.public_transport) { category = 'TRANSPORT'; type = 'Station'; }
        else if (element.tags.amenity?.match(/hospital|clinic/)) { category = 'HEALTHCARE'; type = 'Hospital'; }
        else if (element.tags.shop) { category = 'RETAIL'; type = 'Commercial'; }
        else if (element.tags.tourism) { category = 'TOURISM'; type = 'Attraction'; }
        else if (element.tags.amenity?.match(/university|college|school/)) { category = 'EDUCATION'; type = 'Education'; }

        try {
          await prisma.$executeRawUnsafe(`
            INSERT INTO "PointOfInterest" (name, slug, category, type, latitude, longitude, geom, "updatedAt", "locationNodeId", "dataSourceId")
            VALUES (
              $1, 
              $2, 
              $3::"POICategory", 
              $4, 
              $5::float, 
              $6::float, 
              ST_SetSRID(ST_MakePoint($6::float, $5::float), 4326)::geography,
              NOW(),
              $7,
              $8
            )
            ON CONFLICT (slug) DO NOTHING;
          `, name, slug, category, type, lat, lon, locationNode.id, dataSource.id);
          imported++;
        } catch(e) {}
      }
      console.log(`Imported ${imported} entities for ${zone.name}`);

      // Small delay between zones
      await new Promise(r => setTimeout(r, 5000));
    } catch (e) {
      console.error(`Failed to ingest ${zone.name}:`, e.message);
    }
  }

  console.log('--- ANCHOR ZONES INGESTION COMPLETE ---');
}

if (require.main === module) {
  ingestAnchorZones()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
}
