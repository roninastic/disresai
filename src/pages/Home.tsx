import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  useTheme,
} from '@mui/material';
import {
  Warning as WarningIcon,
  LocationOn as LocationIcon,
  ContactPhone as ContactPhoneIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Logo from '../components/Logo';
import { ROUTES } from '../utils/constants';

const Home = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useAuth();

  const features = [
    {
      title: 'Disaster Detection',
      description: 'Detect and report disasters in your area',
      icon: <WarningIcon sx={{ fontSize: 40 }} />,
      route: ROUTES.DETECTION,
      color: theme.palette.error.main,
    },
    {
      title: 'Emergency Contacts',
      description: 'Quick access to emergency contacts',
      icon: <ContactPhoneIcon sx={{ fontSize: 40 }} />,
      route: ROUTES.CONTACTS,
      color: theme.palette.primary.main,
    },
    {
      title: 'Safety Guidance',
      description: 'Learn how to stay safe during emergencies',
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      route: ROUTES.GUIDANCE,
      color: theme.palette.success.main,
    },
  ];

  return (
    <Box sx={{ pb: 8 }}>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Logo size="small" showText />
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
          Welcome, {user?.name || 'User'}!
        </Typography>
        
        <Typography variant="body1" color="text.secondary">
          Stay safe and informed with our disaster response tools.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {features.map((feature) => (
          <Grid item xs={12} key={feature.title}>
            <Card
              sx={{
                borderRadius: 2,
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                },
              }}
              onClick={() => navigate(feature.route)}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: `${feature.color}15`,
                      color: feature.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 3 }}>
        <Card sx={{ borderRadius: 2, bgcolor: 'primary.main', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <LocationIcon sx={{ fontSize: 40 }} />
              <Typography variant="h6">
                Enable Location Services
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
              Allow location access to get real-time alerts about disasters in your area.
            </Typography>
            <Button
              variant="contained"
              color="inherit"
              sx={{
                color: 'primary.main',
                bgcolor: 'white',
                '&:hover': {
                  bgcolor: 'grey.100',
                },
              }}
            >
              Enable Location
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Home;
