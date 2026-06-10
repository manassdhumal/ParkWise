import { PrismaClient } from './generated/prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log("--- VERIFICATION REPORT ---");

  const ext = await prisma.$queryRawUnsafe(`SELECT extname FROM pg_extension WHERE extname = 'postgis';`);
  console.log("\nPostGIS Extension:", ext);

  const idx = await prisma.$queryRawUnsafe(`SELECT indexname, indexdef FROM pg_indexes WHERE indexdef ILIKE '%gist%';`);
  console.log("\nGiST Indexes:", idx);

  const constr = await prisma.$queryRawUnsafe(`SELECT conrelid::regclass, conname, pg_get_constraintdef(oid) FROM pg_constraint WHERE contype = 'c';`);
  console.log("\nCHECK Constraints:", constr);

  const fk = await prisma.$queryRawUnsafe(`SELECT count(*)::int as total FROM pg_constraint WHERE contype = 'f';`);
  console.log("\nForeign Keys count:", fk);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
