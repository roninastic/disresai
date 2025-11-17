import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  useTheme,
  Button,
} from '@mui/material';
import {
  Brightness4 as DarkIcon,
  Brightness7 as LightIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useThemeContext } from '../contexts/ThemeContext';
import NotificationCenter from './NotificationCenter';
import LocationDisplay from './LocationDisplay';
import Logo from './Logo';
import Welcome from '../pages/Welcome';
import Home from '../pages/Home';
import DisasterDetection from '../pages/DisasterDetection';
import DisasterPrediction from '../pages/DisasterPrediction';
import DamageAssessment from '../pages/DamageAssessment';
import EmergencyContacts from '../pages/EmergencyContacts';
import SafetyGuidance from '../pages/SafetyGuidance';
import { ROUTES } from '../utils/constants';

const Navigation: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const { toggleTheme } = useThemeContext();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="*" element={<Welcome />} />
      </Routes>
    );
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed">
        <Toolbar>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexGrow: 1,
              gap: 1,
              cursor: 'pointer',
            }}
            onClick={() => navigate(ROUTES.HOME)}
          >
            <Logo size="small" />
            <Typography variant="h6" component="div">
              Emergency Detection AI
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              color="inherit"
              onClick={() => navigate(ROUTES.DETECTION)}
            >
              Detection
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate(ROUTES.PREDICTION)}
            >
              Prediction
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate(ROUTES.DAMAGE_ASSESSMENT)}
            >
              Damage Assessment
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate(ROUTES.GUIDANCE)}
            >
              Guidance
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate(ROUTES.CONTACTS)}
            >
              Contacts
            </Button>

            <LocationDisplay />
            <NotificationCenter />

            <IconButton color="inherit" onClick={toggleTheme}>
              {theme.palette.mode === 'dark' ? <LightIcon /> : <DarkIcon />}
            </IconButton>

            <IconButton color="inherit" onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ mt: 8, p: 3 }}>
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.DETECTION} element={<DisasterDetection />} />
          <Route path={ROUTES.PREDICTION} element={<DisasterPrediction />} />
          <Route path={ROUTES.DAMAGE_ASSESSMENT} element={<DamageAssessment />} />
          <Route path={ROUTES.CONTACTS} element={<EmergencyContacts />} />
          <Route path={ROUTES.GUIDANCE} element={<SafetyGuidance />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Box>
    </Box>
  );
};

export default Navigation;
