import React from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  MyLocation as LocationIcon,
  LocationOff as LocationOffIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useLocation } from '../contexts/LocationContext';

const LocationDisplay: React.FC = () => {
  const { location, loading, error, updateLocation } = useLocation();

  const handleRefresh = () => {
    updateLocation().catch(err => {
      console.error('Failed to update location:', err);
    });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <CircularProgress size={20} color="inherit" />
        <Typography variant="body2" color="inherit">
          Getting location...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <LocationOffIcon color="error" />
        <Typography variant="body2" color="inherit">
          {error}
        </Typography>
        <IconButton
          color="inherit"
          size="small"
          onClick={handleRefresh}
          aria-label="retry location"
        >
          <RefreshIcon />
        </IconButton>
      </Box>
    );
  }

  if (!location) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <LocationOffIcon />
        <Typography variant="body2" color="inherit">
          No location
        </Typography>
        <IconButton
          color="inherit"
          size="small"
          onClick={handleRefresh}
          aria-label="get location"
        >
          <RefreshIcon />
        </IconButton>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Tooltip title={`${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`}>
        <LocationIcon color="success" />
      </Tooltip>
      <Typography variant="body2" color="inherit">
        Location active
      </Typography>
      <IconButton
        color="inherit"
        size="small"
        onClick={handleRefresh}
        aria-label="refresh location"
      >
        <RefreshIcon />
      </IconButton>
    </Box>
  );
};

export default LocationDisplay;
