import { getCachedResult, setCachedResult } from './geocodingCache';

// Using Nominatim (OpenStreetMap's free geocoding service)
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

// Rate limiting: Nominatim requires max 1 request per second
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 1000;

export interface GeocodingResult {
  lat: number;
  lng: number;
  displayName: string;
}

/**
 * Geocode an address using Nominatim API with caching and rate limiting
 * @param address - The address to geocode
 * @param options - Optional configuration
 * @returns GeocodingResult or null if not found
 */
export async function geocodeAddress(
  address: string,
  options: { maxRetries?: number; bypassCache?: boolean } = {}
): Promise<GeocodingResult | null> {
  const { maxRetries = 2, bypassCache = false } = options;

  if (!address.trim()) return null;

  // Check cache first
  if (!bypassCache) {
    const cached = getCachedResult(address);
    if (cached !== undefined) {
      return cached; // May be null (cached negative result)
    }
  }

  // Attempt geocoding with retries
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      // Rate limiting: ensure minimum time between requests
      const now = Date.now();
      const timeSinceLastRequest = now - lastRequestTime;
      if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
        await new Promise(resolve =>
          setTimeout(resolve, MIN_REQUEST_INTERVAL - timeSinceLastRequest)
        );
      }

      lastRequestTime = Date.now();

      // Make the request
      const params = new URLSearchParams({
        q: address,
        format: 'json',
        limit: '1',
      });

      const response = await fetch(`${NOMINATIM_URL}?${params}`, {
        headers: {
          'User-Agent': 'MoreCallSheet/1.0',
        },
      });

      if (!response.ok) {
        // Don't retry on 4xx errors (bad request)
        if (response.status >= 400 && response.status < 500) {
          const result = null;
          setCachedResult(address, result);
          return result;
        }
        // Retry on 5xx errors (server issues)
        if (attempt < maxRetries) continue;
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (data.length === 0) {
        const result = null;
        setCachedResult(address, result);
        return result;
      }

      const result: GeocodingResult = {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        displayName: data[0].display_name,
      };

      setCachedResult(address, result);
      return result;
    } catch (error) {
      console.error(`Geocoding attempt ${attempt + 1} failed:`, error);

      // If this was the last retry, cache the failure and return null
      if (attempt === maxRetries) {
        setCachedResult(address, null);
        return null;
      }

      // Wait before retrying (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
    }
  }

  return null;
}

export function getGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function getOpenStreetMapUrl(lat: number, lng: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;
}
