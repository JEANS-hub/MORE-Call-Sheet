import { useState, useEffect, useCallback } from 'react';
import { geocodeAddress } from '../utils/geocoding';

export interface GeocodingState {
  coordinates: { lat: number; lng: number } | null;
  displayName: string | null;
  loading: boolean;
  error: string | null;
  fromCache: boolean;
}

interface UseGeocodingOptions {
  debounceMs?: number;
  minAddressLength?: number;
  bypassCache?: boolean;
}

/**
 * Hook for geocoding addresses with debouncing, caching, and error handling
 * Follows the app's pattern of memoized callbacks and isolated state
 */
export function useGeocoding(address: string, options: UseGeocodingOptions = {}) {
  const { debounceMs = 800, minAddressLength = 5, bypassCache = false } = options;

  const [state, setState] = useState<GeocodingState>({
    coordinates: null,
    displayName: null,
    loading: false,
    error: null,
    fromCache: false,
  });

  // Memoized reset function following app pattern
  const reset = useCallback(() => {
    setState({
      coordinates: null,
      displayName: null,
      loading: false,
      error: null,
      fromCache: false,
    });
  }, []);

  useEffect(() => {
    // Reset if address is too short
    if (!address || address.length < minAddressLength) {
      reset();
      return;
    }

    // Set loading state
    setState(prev => ({ ...prev, loading: true, error: null }));

    // Debounce the geocoding request
    const timeoutId = setTimeout(async () => {
      const startTime = Date.now();

      try {
        const result = await geocodeAddress(address, { bypassCache });
        const responseTime = Date.now() - startTime;

        // Cache hits are typically < 1ms, API calls are > 500ms
        const fromCache = responseTime < 10;

        if (result) {
          setState({
            coordinates: { lat: result.lat, lng: result.lng },
            displayName: result.displayName,
            loading: false,
            error: null,
            fromCache,
          });
        } else {
          setState({
            coordinates: null,
            displayName: null,
            loading: false,
            error: 'Address not found. Please check spelling and try again.',
            fromCache,
          });
        }
      } catch (err) {
        setState({
          coordinates: null,
          displayName: null,
          loading: false,
          error: 'Network error. Please check your connection.',
          fromCache: false,
        });
      }
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [address, debounceMs, minAddressLength, bypassCache, reset]);

  return state;
}
