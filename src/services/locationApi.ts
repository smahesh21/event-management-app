export interface NearbyPlaces {
  hotels: string[];
  landmarks: string[];
}

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

async function queryOverpass(query: string): Promise<string[]> {
  const response = await fetch(OVERPASS_URL, {
    method: 'POST',
    body: query,
    headers: { 'Content-Type': 'text/plain' },
  });

  if (!response.ok) {
    throw new Error(`Overpass API error: ${response.status}`);
  }

  const data = await response.json();

  return (data.elements as { tags?: { name?: string } }[])
    .filter((el) => el.tags?.name)
    .map((el) => el.tags!.name as string)
    .slice(0, 5);
}

export async function fetchNearbyPlaces(
  lat: number,
  lon: number
): Promise<NearbyPlaces> {
  const radius = 3000; // 3 km

  const hotelQuery = `[out:json][timeout:15];
(
  node["tourism"="hotel"](around:${radius},${lat},${lon});
  way["tourism"="hotel"](around:${radius},${lat},${lon});
  node["amenity"="hotel"](around:${radius},${lat},${lon});
);
out 10;`;

  const landmarkQuery = `[out:json][timeout:15];
(
  node["tourism"~"attraction|museum|viewpoint|artwork"](around:${radius},${lat},${lon});
  node["historic"~"monument|memorial|ruins"](around:${radius},${lat},${lon});
  node["amenity"~"theatre|cinema|place_of_worship"](around:${radius},${lat},${lon});
);
out 10;`;

  const [hotels, landmarks] = await Promise.all([
    queryOverpass(hotelQuery),
    queryOverpass(landmarkQuery),
  ]);

  return { hotels, landmarks };
}
