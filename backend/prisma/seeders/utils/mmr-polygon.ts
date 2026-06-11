import * as turf from '@turf/turf';

// Simplified MMR boundary polygon (approximate for clipping purposes)
// Starting from North-West (Palghar coast) to North-East to South-East to South-West (Colaba)
const mmrCoordinates = [
  [
    [72.75, 19.30], // North West (Vasai/Virar coast)
    [73.15, 19.30], // North East (Bhiwandi/Kalyan rural)
    [73.20, 18.90], // South East (Panvel/Khopoli border)
    [72.80, 18.85], // South West (Colaba tip / Alibaug border)
    [72.75, 19.30], // Close polygon
  ]
];

export const mmrPolygon = turf.polygon(mmrCoordinates);

export function isPointInMMR(longitude: number, latitude: number): boolean {
  try {
    const pt = turf.point([longitude, latitude]);
    return turf.booleanPointInPolygon(pt, mmrPolygon);
  } catch (e) {
    return false; // Safely exclude invalid coordinates
  }
}
