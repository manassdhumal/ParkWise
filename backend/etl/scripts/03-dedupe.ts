import fs from 'fs';
import path from 'path';
import * as turf from '@turf/turf';
import jaroWinkler from 'jaro-winkler';

const PROCESSED_PATH = path.join(__dirname, '../datasets/processed/normalized.json');
const DEDUPED_PATH = path.join(__dirname, '../datasets/processed/deduped.json');

function dedupe() {
  console.log('Reading normalized POIs...');
  if (!fs.existsSync(PROCESSED_PATH)) {
    console.error(`File not found: ${PROCESSED_PATH}`);
    return;
  }

  const raw = JSON.parse(fs.readFileSync(PROCESSED_PATH, 'utf8'));
  const deduped: any[] = [];
  const processedIndices = new Set();

  for (let i = 0; i < raw.length; i++) {
    if (processedIndices.has(i)) continue;

    const baseEntity = raw[i];
    processedIndices.add(i);

    let mergedAliases = new Set(baseEntity.aliases);

    // Look for duplicates
    for (let j = i + 1; j < raw.length; j++) {
      if (processedIndices.has(j)) continue;

      const compareEntity = raw[j];

      // Distance check (50 meters)
      const from = turf.point([baseEntity.longitude, baseEntity.latitude]);
      const to = turf.point([compareEntity.longitude, compareEntity.latitude]);
      const distance = turf.distance(from, to, { units: 'meters' });

      // String similarity check
      const similarity = jaroWinkler(baseEntity.name.toLowerCase(), compareEntity.name.toLowerCase());

      if (distance < 50 && similarity > 0.85) {
        // Mark as duplicate
        processedIndices.add(j);
        
        // Merge metadata (keep richest)
        if (compareEntity.name.length > baseEntity.name.length) {
          mergedAliases.add(baseEntity.name);
          baseEntity.name = compareEntity.name;
        } else {
          mergedAliases.add(compareEntity.name);
        }
        
        compareEntity.aliases.forEach(a => mergedAliases.add(a));
      }
    }

    // Ensure name isn't in aliases
    mergedAliases.delete(baseEntity.name);
    baseEntity.aliases = Array.from(mergedAliases);
    
    deduped.push(baseEntity);
  }

  console.log(`Deduplicated. Reduced from ${raw.length} to ${deduped.length} POIs.`);
  fs.writeFileSync(DEDUPED_PATH, JSON.stringify(deduped, null, 2));
  console.log(`Saved to ${DEDUPED_PATH}`);
}

if (require.main === module) {
  dedupe();
}

export default dedupe;
