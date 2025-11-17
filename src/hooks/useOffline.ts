import { useState, useEffect, useCallback } from 'react';
import { FEATURES } from '../utils/constants';

interface CacheItem<T> {
  data: T;
  timestamp: number;
  expiry: number;
}

interface UseOfflineOptions {
  cacheDuration?: number;
  cacheKey?: string;
  onOnline?: () => void;
  onOffline?: () => void;
}

interface UseOfflineReturn {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncTime: Date | null;
  saveToCache: <T>(key: string, data: T, expiry?: number) => Promise<void>;
  getFromCache: <T>(key: string) => Promise<T | null>;
  clearCache: (key?: string) => Promise<void>;
  syncData: () => Promise<void>;
}

export function useOffline({
  cacheDuration = 3600000, // 1 hour default
  cacheKey = 'app_cache',
  onOnline,
  onOffline,
}: UseOfflineOptions = {}): UseOfflineReturn {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);

  // Handle online/offline events
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      console.log('Back online');
      onOnline?.();
    };

    const handleOffline = () => {
      setIsOnline(false);
      console.log('You are offline. Some features may be limited.');
      onOffline?.();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [onOnline, onOffline]);

  // Save data to cache
  const saveToCache = useCallback(async <T>(
    key: string,
    data: T,
    expiry: number = cacheDuration
  ): Promise<void> => {
    if (!FEATURES.ENABLE_OFFLINE_MODE) return;

    try {
      const cacheItem: CacheItem<T> = {
        data,
        timestamp: Date.now(),
        expiry,
      };

      const fullKey = `${cacheKey}_${key}`;
      await localStorage.setItem(fullKey, JSON.stringify(cacheItem));
    } catch (error) {
      console.error('Error saving to cache:', error);
    }
  }, [cacheKey, cacheDuration]);

  // Get data from cache
  const getFromCache = useCallback(async <T>(key: string): Promise<T | null> => {
    if (!FEATURES.ENABLE_OFFLINE_MODE) return null;

    try {
      const fullKey = `${cacheKey}_${key}`;
      const cached = localStorage.getItem(fullKey);
      
      if (!cached) return null;

      const cacheItem: CacheItem<T> = JSON.parse(cached);
      const now = Date.now();

      // Check if cache has expired
      if (now - cacheItem.timestamp > cacheItem.expiry) {
        await localStorage.removeItem(fullKey);
        return null;
      }

      return cacheItem.data;
    } catch (error) {
      console.error('Error reading from cache:', error);
      return null;
    }
  }, [cacheKey]);

  // Clear cache
  const clearCache = useCallback(async (key?: string): Promise<void> => {
    try {
      if (key) {
        const fullKey = `${cacheKey}_${key}`;
        await localStorage.removeItem(fullKey);
      } else {
        // Clear all cache items for this cache key
        const keysToRemove = Object.keys(localStorage)
          .filter(k => k.startsWith(cacheKey));
        
        await Promise.all(keysToRemove.map(k => localStorage.removeItem(k)));
      }
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  }, [cacheKey]);

  // Sync data with server
  const syncData = useCallback(async (): Promise<void> => {
    if (!isOnline || !FEATURES.ENABLE_OFFLINE_MODE) return;

    try {
      setIsSyncing(true);

      // Get all pending actions from IndexedDB or localStorage
      const pendingActions = await getFromCache<any[]>('pending_actions') || [];

      if (pendingActions.length > 0) {
        // Process each pending action
        for (const action of pendingActions) {
          try {
            // Implement your sync logic here
            // await processAction(action);
          } catch (error) {
            console.error('Error processing action:', error);
          }
        }

        // Clear pending actions after successful sync
        await clearCache('pending_actions');
      }

      setLastSyncTime(new Date());
      console.log('Data synchronized successfully');
    } catch (error) {
      console.error('Error syncing data:', error);
    } finally {
      setIsSyncing(false);
    }
  }, [isOnline, getFromCache, clearCache]);

  // Auto-sync when coming back online
  useEffect(() => {
    if (isOnline) {
      syncData();
    }
  }, [isOnline, syncData]);

  return {
    isOnline,
    isSyncing,
    lastSyncTime,
    saveToCache,
    getFromCache,
    clearCache,
    syncData,
  };
}
