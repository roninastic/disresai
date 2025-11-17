// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';
export const API_TIMEOUT = 30000; // 30 seconds

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  THEME_MODE: 'theme_mode',
};

// Routes
export const ROUTES = {
  HOME: '/home',
  LOGIN: '/',
  REGISTER: '/register',
  DETECTION: '/detection',
  PREDICTION: '/prediction',
  DAMAGE_ASSESSMENT: '/damage-assessment',
  CONTACTS: '/contacts',
  GUIDANCE: '/guidance',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL: {
    required: 'Email is required',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Invalid email address',
    },
  },
  PASSWORD: {
    required: 'Password is required',
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters',
    },
    pattern: {
      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      message: 'Password must contain uppercase, lowercase, number and special character',
    },
  },
  NAME: {
    required: 'Name is required',
    minLength: {
      value: 2,
      message: 'Name must be at least 2 characters',
    },
  },
  PHONE: {
    pattern: {
      value: /^\+?[\d\s-]{10,}$/,
      message: 'Invalid phone number',
    },
  },
};

// Time Constants
export const TIME = {
  DEBOUNCE_DELAY: 300,
  THROTTLE_DELAY: 500,
  AUTO_DISMISS_DURATION: 5000,
  REFRESH_INTERVAL: 60000,
  LOCATION_WATCH_TIMEOUT: 30000,
};

// Feature Flags
export const FEATURES = {
  ENABLE_NOTIFICATIONS: true,
  ENABLE_OFFLINE_MODE: true,
  ENABLE_ANALYTICS: process.env.NODE_ENV === 'production',
  ENABLE_ERROR_REPORTING: process.env.NODE_ENV === 'production',
  ENABLE_LOCATION_TRACKING: true,
};

// Default Values
export const DEFAULTS = {
  PAGINATION_LIMIT: 10,
  SEARCH_RADIUS_KM: 5,
  MAP_REFRESH_INTERVAL: 30000,
  CACHE_DURATION: 3600000, // 1 hour
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error occurred. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'An unexpected error occurred. Please try again later.',
  LOCATION_PERMISSION: 'Location permission is required for this feature.',
  CAMERA_PERMISSION: 'Camera permission is required for this feature.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully',
  CONTACT_ADDED: 'Emergency contact added successfully',
  REPORT_SUBMITTED: 'Disaster report submitted successfully',
  IMAGE_UPLOADED: 'Image uploaded successfully',
};
