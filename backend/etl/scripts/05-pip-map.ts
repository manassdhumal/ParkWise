import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const ALIASED_PATH = path.join(__dirname, '../datasets/processed/aliased.json');
const FINAL_PATH = path.join(__dirname, '../datasets/normalized/poi-payload.json');

async function pipMap() {
  console.log('Reading aliased POIs...');
  if (!fs.existsSync(ALIASED_PATH)) {
    console.error(`File not found: ${ALIASED_PATH}`);
    return;
  }

  const raw = JSON.parse(fs.readFileSync(ALIASED_PATH, 'utf8'));
  
  // Fetch required DB dependencies
  console.log('Fetching LocationNodes and DataSources from DB...');
  const nodes = await prisma.locationNode.findMany();
  const dataSource = await prisma.dataSource.findFirst({ where: { sourceName: 'OSM_PUBLIC' } });
  
  if (!dataSource) {
    throw new Error('OSM_PUBLIC DataSource not found. Did you run the 01-data-sources seeder?');
  }

  if (nodes.length === 0) {
    throw new Error('No LocationNodes found. Did you run the 02-admin-hierarchy seeder?');
  }

  // Fallback mapping: use "Bandra West" for our sample
  const bandraNode = nodes.find((n: any) => n.slug === 'bandra-west') || nodes[0];

  const payload: any[] = [];
  
  for (const entity of raw) {
    payload.push({
      slug: entity.slug,
      name: entity.name,
      aliases: entity.aliases,
      category: entity.category,
      type: entity.type,
      latitude: entity.latitude,
      longitude: entity.longitude,
      locationNodeId: bandraNode.id,
      dataSourceId: dataSource.id,
      parkingRelevanceScore: 50,
      searchVolume: 0,
      isVerified: false,
      metadata: entity.metadata
    });
  }

  // Validations
  const slugs = new Set(payload.map(p => p.slug));
  if (slugs.size !== payload.length) throw new Error('Validation failed: Duplicate slugs detected');
  
  const orphanNodes = payload.filter(p => !p.locationNodeId);
  if (orphanNodes.length > 0) throw new Error('Validation failed: Orphan POIs detected');

  console.log(`Mapped ${payload.length} POIs to LocationNodes.`);
  fs.writeFileSync(FINAL_PATH, JSON.stringify(payload, null, 2));
  console.log(`Saved final payload to ${FINAL_PATH}`);
  
  await prisma.$disconnect();
}

if (require.main === module) {
  pipMap().catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
}

export default pipMap;
