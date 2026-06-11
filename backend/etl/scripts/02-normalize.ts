import fs from 'fs';
import path from 'path';

const RAW_PATH = path.join(__dirname, '../datasets/raw/osm_sample.json');
const PROCESSED_PATH = path.join(__dirname, '../datasets/processed/normalized.json');

// Map OSM tags to POICategory
function determineCategory(tags) {
  if (!tags) return 'INFRASTRUCTURE';
  
  if (tags.railway === 'station' || tags.aeroway === 'terminal' || tags.amenity === 'bus_station' || tags['public_transport'] === 'station') {
    return 'TRANSPORT';
  }
  if (tags.shop === 'mall' || tags.building === 'commercial') return 'RETAIL';
  if (tags.office === 'company') return 'BUSINESS';
  if (tags.amenity === 'hospital') return 'HEALTHCARE';
  if (tags.amenity === 'university' || tags.amenity === 'college') return 'EDUCATION';
  if (tags.tourism === 'attraction') return 'TOURISM';
  if (tags.leisure === 'stadium') return 'SPORTS';
  
  return 'INFRASTRUCTURE';
}

function normalize() {
  console.log('Reading raw OSM data...');
  if (!fs.existsSync(RAW_PATH)) {
    console.error(`File not found: ${RAW_PATH}`);
    return;
  }

  const raw = JSON.parse(fs.readFileSync(RAW_PATH, 'utf8'));
  const elements = raw.elements || [];
  
  const normalized: any[] = [];

  for (const el of elements) {
    if (!el.tags || (!el.tags.name && !el.tags.alt_name)) continue; // Skip nameless entities
    
    const lat = el.lat || el.center?.lat;
    const lon = el.lon || el.center?.lon;
    if (!lat || !lon) continue;

    const name = el.tags.name || el.tags.alt_name || 'Unnamed';
    
    // Attempt to extract aliases
    const aliases: any[] = [];
    if (el.tags.alt_name) aliases.push(el.tags.alt_name);
    if (el.tags.short_name) aliases.push(el.tags.short_name);

    normalized.push({
      osm_id: el.id,
      name,
      aliases,
      category: determineCategory(el.tags),
      type: el.tags.shop || el.tags.amenity || el.tags.railway || el.tags.building || 'poi',
      latitude: lat,
      longitude: lon,
      metadata: el.tags
    });
  }

  console.log(`Normalized ${normalized.length} POIs.`);
  fs.writeFileSync(PROCESSED_PATH, JSON.stringify(normalized, null, 2));
  console.log(`Saved to ${PROCESSED_PATH}`);
}

if (require.main === module) {
  normalize();
}

export default normalize;
