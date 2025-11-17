// User Type
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

// Disaster Report Type
export interface DisasterReport {
  id: string;
  type: string;
  description: string;
  location: {
    latitude: number;
    longitude: number;
  };
  urgency: 'low' | 'medium' | 'high';
  timestamp: string;
  user_email: string;
  status: string;
}

// Analysis Result Type
export interface AnalysisResult {
  damageType: string;
  confidence: number;
  recommendations: string[];
}

// Damage Assessment Result Type
export interface DamageAssessmentResult {
  damage_type: string;
  probability: number;
  detailed_assessment: {
    recommendations: string[];
  };
}

// Notification Preferences Type
export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  notification_types: {
    [key: string]: boolean;
  };
}

// Notification Type
export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

// Emergency Contact Type
export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

// Safety Guidelines Type
export interface SafetyGuidelines {
  id: string;
  type: string;
  guidelines: string[];
}

// Emergency Service Type
export interface EmergencyService {
  id: string;
  name: string;
  contact: string;
  type: string;
}

// Safety Status Type
export interface SafetyStatus {
  status: string;
  message: string;
}

// Weather Data Type
export interface WeatherData {
  temperature: number;
  humidity: number;
  pressure: number;
}

// Notification Context Type
export interface NotificationContextType {
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  markAsRead: (id: string) => Promise<void>;
  getPreferences: () => Promise<NotificationPreferences>;
  preferences: NotificationPreferences;
  updatePreferences: (prefs: Partial<NotificationPreferences>) => Promise<void>;
}

// Prediction API Type
export interface PredictionAPI {
  getWeatherData: (location: string) => Promise<any>;
  predictDisaster: (data: {
    temperature: number;
    humidity: number;
    pressure: number;
  }) => Promise<any>;
}
