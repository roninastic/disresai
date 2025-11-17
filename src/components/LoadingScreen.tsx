import React from 'react';
import { Box, CircularProgress, Typography, useTheme } from '@mui/material';
import Logo from './Logo';

interface LoadingScreenProps {
  message?: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ message = 'Loading...' }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.palette.background.default,
        zIndex: theme.zIndex.modal + 1,
      }}
    >
      <Box sx={{ mb: 4 }}>
        <Logo size="large" />
      </Box>
      <CircularProgress
        size={48}
        thickness={4}
        sx={{
          mb: 2,
          color: theme.palette.primary.main,
        }}
      />
      <Typography
        variant="h6"
        sx={{
          color: theme.palette.text.secondary,
          textAlign: 'center',
          maxWidth: '80%',
        }}
      >
        {message}
      </Typography>
    </Box>
  );
};

export default LoadingScreen;
