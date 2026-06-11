import axios from 'axios';

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
export const MMR_BBOX = '18.89,72.77,19.35,73.15'; // Approx MMR bounding box

export async function fetchFromOverpass(query: string, retries = 3): Promise<any> {
  try {
    const response = await axios.post(
      OVERPASS_URL,
      `data=${encodeURIComponent(query)}`,
      {
        headers: { 
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'ParkWise_Backend_Ingestion/1.0 (contact@parkwise.local)'
        },
        timeout: 120000 // 2 minutes
      }
    );
    return response.data;
  } catch (error: any) {
    if (retries > 0) {
      console.log(`Overpass request failed. Retrying... (${retries} retries left). Error: ${error.message}`);
      await new Promise(r => setTimeout(r, 5000));
      return fetchFromOverpass(query, retries - 1);
    }
    throw new Error(`Overpass query failed: ${error.message}`);
  }
}
