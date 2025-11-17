import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeContextProvider } from './contexts/ThemeContext';
import { LocationProvider } from './contexts/LocationContext';
import { NotificationProvider } from './contexts/NotificationContext';
import Navigation from './components/Navigation';
import ErrorBoundary from './components/ErrorBoundary';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeContextProvider>
        <CssBaseline />
        <Router>
          <AuthProvider>
            <LocationProvider>
              <NotificationProvider>
                <Navigation />
              </NotificationProvider>
            </LocationProvider>
          </AuthProvider>
        </Router>
      </ThemeContextProvider>
    </ErrorBoundary>
  );
};

export default App;
