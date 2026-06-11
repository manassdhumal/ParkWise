import { PrismaClient, LocationNodeType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding LocationNode Hierarchy...');

  // 1. Country
  const india = await prisma.locationNode.upsert({
    where: { slug: 'india' },
    update: {},
    create: {
      name: 'India',
      slug: 'india',
      nodeType: LocationNodeType.COUNTRY,
    },
  });

  // 2. State
  const maharashtra = await prisma.locationNode.upsert({
    where: { slug: 'maharashtra' },
    update: {},
    create: {
      name: 'Maharashtra',
      slug: 'maharashtra',
      nodeType: LocationNodeType.STATE,
      parentId: india.id,
    },
  });

  // 3. Major Cities (MMR)
  const cities = [
    { name: 'Mumbai', slug: 'mumbai' },
    { name: 'Navi Mumbai', slug: 'navi-mumbai' },
    { name: 'Thane', slug: 'thane' },
    { name: 'Kalyan-Dombivli', slug: 'kalyan-dombivli' },
    { name: 'Mira-Bhayandar', slug: 'mira-bhayandar' },
    { name: 'Vasai-Virar', slug: 'vasai-virar' },
    { name: 'Ulhasnagar', slug: 'ulhasnagar' },
    { name: 'Bhiwandi-Nizampur', slug: 'bhiwandi-nizampur' },
    { name: 'Panvel', slug: 'panvel' },
  ];

  const cityNodes = {};
  for (const city of cities) {
    cityNodes[city.slug] = await prisma.locationNode.upsert({
      where: { slug: city.slug },
      update: {},
      create: {
        name: city.name,
        slug: city.slug,
        nodeType: LocationNodeType.CITY,
        parentId: maharashtra.id,
      },
    });
  }

  // 4. Sample Wards/Zones for Mumbai & Navi Mumbai
  const zones = [
    { name: 'H/West Ward', slug: 'h-west-ward', parent: cityNodes['mumbai'].id },
    { name: 'Vashi Zone', slug: 'vashi-zone', parent: cityNodes['navi-mumbai'].id },
  ];

  const zoneNodes = {};
  for (const zone of zones) {
    zoneNodes[zone.slug] = await prisma.locationNode.upsert({
      where: { slug: zone.slug },
      update: {},
      create: {
        name: zone.name,
        slug: zone.slug,
        nodeType: LocationNodeType.REGION, // Or AREA depending on mapping
        parentId: zone.parent,
      },
    });
  }

  // 5. Sample Areas
  const areas = [
    { name: 'Bandra West', slug: 'bandra-west', parent: zoneNodes['h-west-ward'].id },
    { name: 'Sector 17 Vashi', slug: 'sector-17-vashi', parent: zoneNodes['vashi-zone'].id },
  ];

  for (const area of areas) {
    await prisma.locationNode.upsert({
      where: { slug: area.slug },
      update: {},
      create: {
        name: area.name,
        slug: area.slug,
        nodeType: LocationNodeType.AREA,
        parentId: area.parent,
      },
    });
  }

  console.log('LocationNode Hierarchy seeded successfully.');
}

if (require.main === module) {
  main()
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}

export default main;
