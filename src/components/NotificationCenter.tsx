import React, { useState } from 'react';
import {
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Typography,
  Box,
  Switch,
  FormControlLabel,
  Divider
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Settings as SettingsIcon
} from '@mui/icons-material';
import { useNotification } from '../hooks/useNotification';
import { NotificationPreferences, Notification } from '../types';

const NotificationCenter: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { notifications, preferences, updatePreferences, markAsRead } = useNotification();
  const unreadCount = notifications.filter((n: Notification) => !n.read).length;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationClick = (id: string) => {
    markAsRead(id);
    handleClose();
  };

  const handleNotificationTypeToggle = (type: keyof NotificationPreferences['notification_types']) => {
    updatePreferences({
      notification_types: {
        ...preferences.notification_types,
        [type]: !preferences.notification_types[type]
      }
    });
  };

  return (
    <>
      <IconButton
        color="inherit"
        onClick={handleClick}
        aria-label={`${unreadCount} unread notifications`}
      >
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: { width: 360, maxHeight: 500 }
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">Notifications</Typography>
          <IconButton size="small" onClick={() => {}}>
            <SettingsIcon />
          </IconButton>
        </Box>

        <Divider />

        {notifications.length > 0 ? (
          notifications.map((notification: Notification) => (
            <MenuItem
              key={notification.id}
              onClick={() => handleNotificationClick(notification.id)}
              sx={{
                opacity: notification.read ? 0.7 : 1,
                backgroundColor: notification.read ? 'transparent' : 'action.hover',
                py: 1.5
              }}
            >
              <Box sx={{ width: '100%' }}>
                <Typography variant="subtitle2" gutterBottom>
                  {notification.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {notification.message}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                  {new Date(notification.timestamp).toLocaleString()}
                </Typography>
              </Box>
            </MenuItem>
          ))
        ) : (
          <Box sx={{ p: 2, textAlign: 'center' }}>
            <Typography color="text.secondary">No notifications</Typography>
          </Box>
        )}

        <Divider />

        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Notification Settings
          </Typography>
          {Object.entries(preferences.notification_types).map(([type, enabled]) => (
            <FormControlLabel
              key={type}
              control={
                <Switch
                  size="small"
                  checked={enabled}
                  onChange={() => handleNotificationTypeToggle(type as keyof NotificationPreferences['notification_types'])}
                />
              }
              label={type.charAt(0).toUpperCase() + type.slice(1)}
            />
          ))}
        </Box>
      </Menu>
    </>
  );
};

export default NotificationCenter;
