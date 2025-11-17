import React from 'react';
import {
  Box,
  Container,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Paper,
} from '@mui/material';
import {
  Phone as PhoneIcon,
  LocalPolice as PoliceIcon,
  LocalFireDepartment as FireIcon,
  LocalHospital as HospitalIcon,
  Call as CallIcon,
} from '@mui/icons-material';

const EmergencyContacts: React.FC = () => {
  const handleCall = (phoneNumber: string) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 6 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Emergency Contacts
        </Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          Keep important emergency contact numbers readily available. Add personal emergency contacts for quick access during critical situations.
        </Typography>
      </Box>

      <List>
        <Paper sx={{ mb: 2 }}>
          <ListItem>
            <ListItemIcon>
              <PhoneIcon color="error" />
            </ListItemIcon>
            <ListItemText
              primary="Emergency Services"
              secondary="911"
              secondaryTypographyProps={{
                component: 'span',
                variant: 'body1',
                color: 'error.main',
                fontWeight: 'bold',
              }}
            />
            <IconButton
              edge="end"
              color="primary"
              onClick={() => handleCall('911')}
            >
              <CallIcon />
            </IconButton>
          </ListItem>
        </Paper>

        <Paper sx={{ mb: 2 }}>
          <ListItem>
            <ListItemIcon>
              <PoliceIcon color="primary" />
            </ListItemIcon>
            <ListItemText
              primary="Local Police"
              secondary="(555) 123-4567"
              secondaryTypographyProps={{
                component: 'span',
                variant: 'body1',
              }}
            />
            <IconButton
              edge="end"
              color="primary"
              onClick={() => handleCall('5551234567')}
            >
              <CallIcon />
            </IconButton>
          </ListItem>
        </Paper>

        <Paper sx={{ mb: 2 }}>
          <ListItem>
            <ListItemIcon>
              <FireIcon color="error" />
            </ListItemIcon>
            <ListItemText
              primary="Fire Department"
              secondary="(555) 765-4321"
              secondaryTypographyProps={{
                component: 'span',
                variant: 'body1',
              }}
            />
            <IconButton
              edge="end"
              color="primary"
              onClick={() => handleCall('5557654321')}
            >
              <CallIcon />
            </IconButton>
          </ListItem>
        </Paper>

        <Paper sx={{ mb: 2 }}>
          <ListItem>
            <ListItemIcon>
              <HospitalIcon color="info" />
            </ListItemIcon>
            <ListItemText
              primary="Local Hospital"
              secondary="(555) 987-6543"
              secondaryTypographyProps={{
                component: 'span',
                variant: 'body1',
              }}
            />
            <IconButton
              edge="end"
              color="primary"
              onClick={() => handleCall('5559876543')}
            >
              <CallIcon />
            </IconButton>
          </ListItem>
        </Paper>
      </List>
    </Container>
  );
};

export default EmergencyContacts;
