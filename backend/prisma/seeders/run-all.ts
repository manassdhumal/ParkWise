import { execSync } from 'child_process';

const scripts = [
  '07-import-boundaries.ts',
  '08-import-roads.ts',
  '09-import-transport.ts',
  '10-import-healthcare.ts',
  '11-import-commercial.ts',
  '12-import-tourism.ts',
  '13-import-education.ts',
  '14-refresh-search-view.ts',
  '15-coverage-audit.ts'
];

console.log('Starting execution of all modular seeders...');

for (const script of scripts) {
  console.log(`\n\n>>> Running ${script}...`);
  try {
    execSync(`npx tsx -r dotenv/config prisma/seeders/${script}`, { stdio: 'inherit' });
  } catch (err) {
    console.error(`Script ${script} failed. Continuing to next to avoid complete block...`);
  }
}

console.log('\n\n--- ALL SCRIPTS COMPLETED ---');
