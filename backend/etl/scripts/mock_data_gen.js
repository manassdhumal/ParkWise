const fs = require('fs');

const elements = [];

// Base coordinates for BKC/Bandra
const baseLat = 19.06;
const baseLon = 72.86;

for (let i = 0; i < 600; i++) {
  elements.push({
    type: 'node',
    id: 2000 + i,
    lat: baseLat + (Math.random() * 0.05 - 0.025),
    lon: baseLon + (Math.random() * 0.05 - 0.025),
    tags: {
      name: `Mock POI ${i}`,
      shop: i % 2 === 0 ? 'mall' : undefined,
      office: i % 2 !== 0 ? 'company' : undefined,
    }
  });
}

const mockOSM = {
  version: 0.6,
  generator: "Overpass API 0.7.61",
  elements: elements
};

fs.writeFileSync('C:/Users/manas/OneDrive/Desktop/ParkWise/backend/etl/datasets/raw/osm_sample.json', JSON.stringify(mockOSM, null, 2));
console.log('Mock data generated: 600 elements');
