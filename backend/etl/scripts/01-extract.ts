import fs from 'fs';
import path from 'path';
import axios from 'axios';

const CONFIG_PATH = path.join(__dirname, '../config/regions.json');
const OUTPUT_PATH = path.join(__dirname, '../datasets/raw/osm_sample.json');

async function extract() {
  console.log('Reading regions config...');
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  
  // For the sample run, we will use a small bounding box (Bandra Kurla Complex / Bandra)
  // Format: [South, West, North, East] -> Overpass needs [South, West, North, East] or [S,W,N,E]
  // Overpass bbox format: (south, west, north, east)
  // Bounding box for a small part of Mumbai (BKC & Bandra)
  const sampleBbox = [19.0500, 72.8200, 19.0700, 72.8800];
  const [s, w, n, e] = sampleBbox;
  const bboxStr = `${s},${w},${n},${e}`;

  console.log(`Using Sample Bounding Box: ${bboxStr}`);

  const filters = config.mmr.overpassFilters;
  
  // Build Overpass QL query
  // We want nodes, ways, and relations matching these tags inside the bbox.
  // Then we use center to convert ways/relations to points.
  let query = `[out:json][timeout:25];\n(\n`;
  for (const filter of filters) {
    const [k, v] = filter.split('=');
    query += `  node["${k}"="${v}"](${bboxStr});\n`;
    query += `  way["${k}"="${v}"](${bboxStr});\n`;
    query += `  relation["${k}"="${v}"](${bboxStr});\n`;
  }
  query += `);\nout center;`;

  console.log('Executing Overpass API Query...');
  
  try {
    const response = await axios({
      method: 'post',
      url: 'https://overpass-api.de/api/interpreter',
      data: query,
      headers: { 'Content-Type': 'text/plain' }
    });

    const data = response.data;
    console.log(`Received ${data.elements.length} elements from OSM.`);
    
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(data, null, 2));
    console.log(`Saved raw data to ${OUTPUT_PATH}`);
  } catch (error) {
    console.error('Extraction failed:', error.message);
  }
}

if (require.main === module) {
  extract().catch(console.error);
}

export default extract;
