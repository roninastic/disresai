import React from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Alert,
} from '@mui/material';
import { useForm } from '../hooks/useForm';
import { useAuth } from '../contexts/AuthContext';
import { VALIDATION_RULES } from '../utils/constants';

interface RegisterFormData {
  email: string;
  password: string;
  name: string;
  phone?: string;
}

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin }) => {
  const { register: registerUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormData>({
    email: '',
    password: '',
    name: '',
    phone: '',
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data.email, data.password, data.name);
    } catch (err) {
      setError('root', {
        type: 'manual',
        message: err instanceof Error ? err.message : 'Registration failed',
      });
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1 }}>
      {errors.root && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errors.root.message}
        </Alert>
      )}

      <TextField
        margin="normal"
        required
        fullWidth
        id="name"
        label="Full Name"
        autoComplete="name"
        autoFocus
        {...register('name', VALIDATION_RULES.NAME)}
        error={!!errors.name}
        helperText={errors.name?.message}
      />

      <TextField
        margin="normal"
        required
        fullWidth
        id="email"
        label="Email Address"
        autoComplete="email"
        {...register('email', VALIDATION_RULES.EMAIL)}
        error={!!errors.email}
        helperText={errors.email?.message}
      />

      <TextField
        margin="normal"
        required
        fullWidth
        label="Password"
        type="password"
        id="password"
        autoComplete="new-password"
        {...register('password', VALIDATION_RULES.PASSWORD)}
        error={!!errors.password}
        helperText={errors.password?.message}
      />

      <TextField
        margin="normal"
        fullWidth
        id="phone"
        label="Phone Number (Optional)"
        autoComplete="tel"
        {...register('phone', VALIDATION_RULES.PHONE)}
        error={!!errors.phone}
        helperText={errors.phone?.message}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
        disabled={isSubmitting}
      >
        {isSubmitting ? <CircularProgress size={24} /> : 'Sign Up'}
      </Button>

      <Typography variant="body2" color="text.secondary" align="center">
        Already have an account?{' '}
        <Typography
          component="span"
          variant="body2"
          color="primary"
          sx={{ cursor: 'pointer', textDecoration: 'underline' }}
          onClick={onSwitchToLogin}
        >
          Sign In
        </Typography>
      </Typography>
    </Box>
  );
};

export default RegisterForm;
