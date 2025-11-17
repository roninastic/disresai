import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { notificationsAPI } from '../services/api';
import { Notification, NotificationPreferences, NotificationContextType } from '../types';

export const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  setNotifications: () => {},
  markAsRead: async () => {},
  getPreferences: async () => ({
    email: false,
    sms: false,
    push: false,
    notification_types: {}
  }),
  preferences: {
    email: false,
    sms: false,
    push: false,
    notification_types: {}
  },
  updatePreferences: async () => {}
});

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    email: false,
    sms: false,
    push: false,
    notification_types: {}
  });

  const fetchNotifications = async () => {
    try {
      const response = await notificationsAPI.getHistory();
      // Cast the response data to ensure it matches our Notification type
      const typedNotifications = response.data.map((n: any): Notification => ({
        id: n.id,
        type: n.type,
        title: n.title,
        message: n.message,
        timestamp: n.timestamp,
        read: n.read
      }));
      setNotifications(typedNotifications);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  const getPreferences = async (): Promise<NotificationPreferences> => {
    try {
      const response = await notificationsAPI.getPreferences();
      const prefs = response.data;
      setPreferences(prefs);
      return prefs;
    } catch (error) {
      console.error('Failed to fetch preferences:', error);
      return preferences;
    }
  };

  const updatePreferences = async (newPrefs: Partial<NotificationPreferences>) => {
    try {
      const response = await notificationsAPI.updatePreferences(newPrefs);
      setPreferences(response.data);
    } catch (error) {
      console.error('Failed to update preferences:', error);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await notificationsAPI.markAsRead(id);
      setNotifications(prev =>
        prev.map(n => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  useEffect(() => {
    fetchNotifications();
    getPreferences();
  }, []);

  return (
    <NotificationContext.Provider 
      value={{ 
        notifications, 
        setNotifications, 
        markAsRead, 
        getPreferences,
        preferences,
        updatePreferences
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
