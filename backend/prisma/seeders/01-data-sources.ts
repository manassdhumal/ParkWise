import { PrismaClient, DataSourceType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding DataSources...');

  const sources = [
    {
      sourceName: 'SYSTEM',
      sourceType: DataSourceType.MANUAL,
      description: 'Internal System Core',
      reliabilityScore: 100,
    },
    {
      sourceName: 'OSM_PUBLIC',
      sourceType: DataSourceType.PUBLIC_DATASET,
      description: 'OpenStreetMap Public Data',
      reliabilityScore: 80,
    },
    {
      sourceName: 'BMC_OPEN_DATA',
      sourceType: DataSourceType.PUBLIC_DATASET,
      description: 'BMC Open Data Portal',
      reliabilityScore: 90,
    },
  ];

  for (const source of sources) {
    await prisma.dataSource.upsert({
      where: { sourceName: source.sourceName },
      update: {},
      create: {
        sourceName: source.sourceName,
        sourceType: source.sourceType,
        description: source.description,
        reliabilityScore: source.reliabilityScore,
        isActive: true,
      },
    });
  }

  console.log('DataSources seeded successfully.');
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
