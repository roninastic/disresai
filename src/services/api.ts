import axios from 'axios';
import { 
  User, 
  DisasterReport, 
  AnalysisResult, 
  NotificationPreferences, 
  EmergencyContact, 
  SafetyGuidelines, 
  EmergencyService, 
  WeatherData, 
  SafetyStatus,
  Notification 
} from '../types';

// Create an Axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized access - redirecting to login');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post<{ token: string; user: User }>('/auth/login', { email, password }),

  register: (data: { email: string; password: string; name: string }) =>
    api.post<{ message: string }>('/auth/register', data),

  getProfile: () =>
    api.get<User>('/auth/profile'),
};

// Disasters API
export const disastersAPI = {
  reportDisaster: (data: Omit<DisasterReport, 'id' | 'user_email' | 'timestamp' | 'status'>) =>
    api.post<DisasterReport>('/disasters/report', data),

  analyzeImage: (image: File) => {
    const formData = new FormData();
    formData.append('image', image);
    return api.post<AnalysisResult>('/disasters/analyze-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  getReports: (status?: string, type?: string) =>
    api.get<DisasterReport[]>('/disasters/reports', {
      params: { status, type },
    }),

  getReport: (reportId: number) =>
    api.get<DisasterReport>(`/disasters/reports/${reportId}`),

  getSafetyStatus: () =>
    api.get<SafetyStatus>('/disasters/safety-status'),
};

// Predictions API
export const predictionsAPI = {
  getWeatherData: (location: string) =>
    api.get<WeatherData>(`/predictions/weather`, { params: { location } }),
  
  predictDisaster: (data: {
    temperature: number;
    humidity: number;
    pressure: number;
    wind_speed: number;
    precipitation: number;
    location_type: string;
  }) => api.post<any>('/predictions/predict', data),
};

// Notifications API
export const notificationsAPI = {
  getPreferences: () =>
    api.get<NotificationPreferences>('/notifications/preferences'),

  updatePreferences: (preferences: Partial<NotificationPreferences>) =>
    api.post<NotificationPreferences>('/notifications/preferences', preferences),

  getHistory: () =>
    api.get<Notification[]>('/notifications/history'),

  markAsRead: (id: string) =>
    api.post<void>(`/notifications/${id}/read`),
};

// Emergency API
export const emergencyAPI = {
  getContacts: () =>
    api.get<EmergencyContact[]>('/emergency/contacts'),

  addContact: (contact: Omit<EmergencyContact, 'id'>) =>
    api.post<EmergencyContact>('/emergency/contacts', contact),

  updateContact: (id: number, contact: Partial<EmergencyContact>) =>
    api.put<EmergencyContact>(`/emergency/contacts/${id}`, contact),

  deleteContact: (id: number) =>
    api.delete<EmergencyContact>(`/emergency/contacts/${id}`),

  getGuidelines: (disasterType: string) =>
    api.get<SafetyGuidelines>(`/emergency/guidelines/${disasterType}`),

  getEmergencyServices: () =>
    api.get<EmergencyService[]>('/emergency/emergency-services'),
};

export default api;
