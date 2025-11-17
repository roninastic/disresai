import { format, formatDistanceToNow } from 'date-fns';

/**
 * Format a date string or timestamp
 */
export const formatDate = (date: string | number | Date, formatStr: string = 'PPpp') => {
  return format(new Date(date), formatStr);
};

/**
 * Get relative time from now (e.g., "2 hours ago")
 */
export const getRelativeTime = (date: string | number | Date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

/**
 * Format file size in bytes to human readable format
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Generate initials from name
 */
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

/**
 * Format phone number
 */
export const formatPhoneNumber = (phoneNumber: string): string => {
  const cleaned = phoneNumber.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  return phoneNumber;
};

/**
 * Calculate distance between two coordinates in kilometers
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

/**
 * Convert degrees to radians
 */
const toRad = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Generate random color based on string
 */
export const stringToColor = (string: string): string => {
  let hash = 0;
  for (let i = 0; i < string.length; i++) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = '#';
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xff;
    color += ('00' + value.toString(16)).substr(-2);
  }
  return color;
};

/**
 * Check if device is mobile
 */
export const isMobileDevice = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

/**
 * Format disaster severity level
 */
export const formatSeverityLevel = (level: string): string => {
  const severityColors = {
    low: '#4caf50',    // Green
    medium: '#ff9800', // Orange
    high: '#f44336',   // Red
    severe: '#d32f2f', // Dark Red
  };

  return severityColors[level.toLowerCase() as keyof typeof severityColors] || '#000000';
};

/**
 * Get emergency service icon color
 */
export const getEmergencyServiceColor = (service: string): string => {
  const serviceColors = {
    police: '#1976d2',    // Blue
    fire: '#d32f2f',      // Red
    ambulance: '#43a047', // Green
    hospital: '#e91e63',  // Pink
  };

  return serviceColors[service.toLowerCase() as keyof typeof serviceColors] || '#000000';
};

/**
 * Format coordinates to readable string
 */
export const formatCoordinates = (latitude: number, longitude: number): string => {
  const lat = Math.abs(latitude).toFixed(6) + '°' + (latitude >= 0 ? 'N' : 'S');
  const lon = Math.abs(longitude).toFixed(6) + '°' + (longitude >= 0 ? 'E' : 'W');
  return `${lat}, ${lon}`;
};
