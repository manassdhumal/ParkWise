const { Client } = require('pg');

async function main() {
  const client = new Client({
    connectionString: "postgresql://postgres.qdhremukyfryswfuchno:*ParkWise2026%23@aws-1-ap-south-1.pooler.supabase.com:5432/postgres"
  });

  await client.connect();

  console.log("\n--- VERIFICATION REPORT ---");

  const ext = await client.query(`SELECT extname FROM pg_extension WHERE extname = 'postgis';`);
  console.log("\nPostGIS Extension:", ext.rows);

  const idx = await client.query(`SELECT indexname, indexdef FROM pg_indexes WHERE indexdef ILIKE '%gist%';`);
  console.log("\nGiST Indexes:", idx.rows);

  const constr = await client.query(`SELECT conrelid::regclass as table, conname, pg_get_constraintdef(oid) as def FROM pg_constraint WHERE contype = 'c';`);
  console.log("\nCHECK Constraints:", constr.rows);

  const fk = await client.query(`SELECT count(*)::int as total FROM pg_constraint WHERE contype = 'f';`);
  console.log("\nForeign Keys count:", fk.rows);

  await client.end();
}

main().catch(console.error);
