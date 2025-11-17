import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', showText = true }) => {
  const theme = useTheme();

  const sizes = {
    small: {
      iconSize: 24,
      fontSize: '1rem',
    },
    medium: {
      iconSize: 36,
      fontSize: '1.5rem',
    },
    large: {
      iconSize: 48,
      fontSize: '2rem',
    },
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
      }}
    >
      <WarningAmberIcon
        sx={{
          fontSize: sizes[size].iconSize,
          color: theme.palette.primary.main,
        }}
      />
      {showText && (
        <Typography
          variant="h6"
          sx={{
            fontSize: sizes[size].fontSize,
            fontWeight: 700,
            color: theme.palette.primary.main,
            letterSpacing: '-0.5px',
          }}
        >
          DisasterAI
        </Typography>
      )}
    </Box>
  );
};

export default Logo;
