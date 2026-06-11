import fs from 'fs';
import path from 'path';

const DEDUPED_PATH = path.join(__dirname, '../datasets/processed/deduped.json');
const ALIASED_PATH = path.join(__dirname, '../datasets/processed/aliased.json');
const OVERRIDES_PATH = path.join(__dirname, '../datasets/overrides/alias-dictionary.json');

function generateSlug(name: string, index: number) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + index;
}

function getAcronym(name: string) {
  const words = name.split(/\s+/);
  if (words.length > 1) {
    const acronym = words.map(w => w[0]).join('').toUpperCase();
    if (acronym.length >= 2 && acronym.length <= 5 && /^[A-Z]+$/.test(acronym)) {
      return acronym;
    }
  }
  return null;
}

function processAliases() {
  console.log('Reading deduped POIs...');
  if (!fs.existsSync(DEDUPED_PATH)) {
    console.error(`File not found: ${DEDUPED_PATH}`);
    return;
  }

  const raw = JSON.parse(fs.readFileSync(DEDUPED_PATH, 'utf8'));
  
  let overrides = {};
  if (fs.existsSync(OVERRIDES_PATH)) {
    overrides = JSON.parse(fs.readFileSync(OVERRIDES_PATH, 'utf8'));
  }

  const processed: any[] = [];
  const slugs = new Set();
  
  let aliasCount = 0;

  for (let i = 0; i < raw.length; i++) {
    const entity = raw[i];
    
    // Generate deterministic slug
    let slug = generateSlug(entity.name, i);
    while (slugs.has(slug)) {
      slug += '-' + Math.floor(Math.random() * 1000);
    }
    slugs.add(slug);
    entity.slug = slug;

    // Generate acronym alias
    const acr = getAcronym(entity.name);
    if (acr && !entity.aliases.includes(acr)) {
      entity.aliases.push(acr);
    }

    // Manual overrides
    if (overrides[entity.name]) {
      overrides[entity.name].forEach(a => {
        if (!entity.aliases.includes(a)) entity.aliases.push(a);
      });
    }

    if (entity.aliases.length > 0) aliasCount++;
    
    processed.push(entity);
  }

  console.log(`Generated aliases. ${aliasCount} out of ${processed.length} POIs have aliases.`);
  fs.writeFileSync(ALIASED_PATH, JSON.stringify(processed, null, 2));
  console.log(`Saved to ${ALIASED_PATH}`);
}

if (require.main === module) {
  processAliases();
}

export default processAliases;
