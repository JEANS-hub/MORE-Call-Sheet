import type { GeocodingResult } from './geocoding';

interface CacheEntry {
  result: GeocodingResult | null;
  timestamp: number;
}

const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes
const cache = new Map<string, CacheEntry>();

/**
 * Simple cache key generator - normalizes address for consistent caching
 */
function getCacheKey(address: string): string {
  return address.toLowerCase().trim().replace(/\s+/g, ' ');
}

/**
 * Get cached geocoding result if available and not expired
 */
export function getCachedResult(address: string): GeocodingResult | null | undefined {
  const key = getCacheKey(address);
  const entry = cache.get(key);

  if (!entry) {
    return undefined; // Not in cache
  }

  const age = Date.now() - entry.timestamp;
  if (age > CACHE_DURATION) {
    cache.delete(key);
    return undefined; // Expired
  }

  return entry.result; // May be null (cached negative result)
}

/**
 * Store geocoding result in cache
 */
export function setCachedResult(address: string, result: GeocodingResult | null): void {
  const key = getCacheKey(address);
  cache.set(key, {
    result,
    timestamp: Date.now(),
  });
}

/**
 * Clear all cached results
 */
export function clearCache(): void {
  cache.clear();
}

/**
 * Get cache statistics (useful for debugging)
 */
export function getCacheStats() {
  const now = Date.now();
  let activeCount = 0;
  let expiredCount = 0;

  for (const entry of cache.values()) {
    const age = now - entry.timestamp;
    if (age > CACHE_DURATION) {
      expiredCount++;
    } else {
      activeCount++;
    }
  }

  return {
    total: cache.size,
    active: activeCount,
    expired: expiredCount,
  };
}
