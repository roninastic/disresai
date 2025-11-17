import React, { useState } from 'react';
import {
  Container,
  Box,
  Paper,
  Typography,
  useTheme,
} from '@mui/material';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import Logo from '../components/Logo';

const Welcome: React.FC = () => {
  const theme = useTheme();
  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleSwitchToRegister = () => setIsLoginMode(false);
  const handleSwitchToLogin = () => setIsLoginMode(true);

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          mt: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Logo size="large" />
        <Typography component="h1" variant="h5" sx={{ mt: 2 }}>
          Emergency Detection AI
        </Typography>
        <Paper
          elevation={3}
          sx={{
            mt: 3,
            p: 4,
            width: '100%',
            borderRadius: 2,
            backgroundColor: theme.palette.background.paper,
          }}
        >
          {isLoginMode ? (
            <LoginForm onSwitchToRegister={handleSwitchToRegister} />
          ) : (
            <RegisterForm onSwitchToLogin={handleSwitchToLogin} />
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default Welcome;
