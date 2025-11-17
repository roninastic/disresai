import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useGeolocation } from '../hooks/useGeolocation';

interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp?: number;
}

interface LocationContextType {
  location: Location | null;
  loading: boolean;
  error: string | null;
  updateLocation: () => Promise<void>;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Mock location data for testing
  const mockLocation: Location = {
    latitude: 40.7128,  // New York City coordinates
    longitude: -74.0060,
    accuracy: 10,
    timestamp: Date.now(),
  };

  const [lastUpdate, setLastUpdate] = useState<number>(0);
  const { position, error, loading, getPosition } = useGeolocation({
    enableHighAccuracy: true,
    maximumAge: 30000,
    timeout: 27000,
  });

  // Initialize location on mount
  useEffect(() => {
    const initLocation = async () => {
      try {
        await getPosition();
        setLastUpdate(Date.now());
      } catch (err) {
        console.error('Failed to initialize location:', err);
      }
    };

    initLocation();
  }, [getPosition]);

  const updateLocation = useCallback(async () => {
    try {
      await getPosition();
      setLastUpdate(Date.now());
    } catch (err) {
      console.error('Failed to update location:', err);
    }
  }, [getPosition]);

  // Update location periodically
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      if (now - lastUpdate >= 5 * 60 * 1000) {
        updateLocation();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [lastUpdate, updateLocation]);

  return (
    <LocationContext.Provider
      value={{
        location: position || mockLocation, // Use mock location if real location is not available
        loading,
        error: error?.message || null,
        updateLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};
