import { useState, useCallback } from 'react';

interface GeolocationOptions {
  enableHighAccuracy?: boolean;
  maximumAge?: number;
  timeout?: number;
}

interface Position {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp?: number;
}

interface UseGeolocationReturn {
  position: Position | null;
  error: GeolocationError | null;
  loading: boolean;
  getPosition: () => Promise<void>;
}

interface GeolocationError {
  code: number;
  message: string;
}

// Mock location data (New York City)
const MOCK_POSITION: Position = {
  latitude: 40.7128,
  longitude: -74.0060,
  accuracy: 10,
  timestamp: Date.now(),
};

export const useGeolocation = (options?: GeolocationOptions): UseGeolocationReturn => {
  const [position, setPosition] = useState<Position | null>(MOCK_POSITION);
  const [error, setError] = useState<GeolocationError | null>(null);
  const [loading, setLoading] = useState(false);

  const getPosition = useCallback(async () => {
    if (!navigator.geolocation) {
      console.log('Using mock location data (geolocation not supported)');
      setPosition(MOCK_POSITION);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Try to get actual location with a short timeout
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: options?.enableHighAccuracy ?? true,
            maximumAge: options?.maximumAge ?? 30000,
            timeout: options?.timeout ?? 5000, // Short timeout before falling back to mock data
          }
        );
      });

      const newPosition: Position = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
        timestamp: pos.timestamp,
      };

      console.log('Got actual location:', newPosition);
      setPosition(newPosition);
    } catch (err) {
      console.log('Using mock location data (geolocation error):', err);
      // Fall back to mock data on error
      setPosition(MOCK_POSITION);
      
      if (err instanceof Error) {
        setError({
          code: 0,
          message: err.message,
        });
      }
    } finally {
      setLoading(false);
    }
  }, [options]);

  return { position, error, loading, getPosition };
};
