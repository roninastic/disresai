import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  SelectChangeEvent,
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useLocation } from '../contexts/LocationContext';
import { getWeatherData } from '../services/weather';
import { predictionsAPI } from '../services/api';

interface FormData {
  temperature: string;
  humidity: string;
  pressure: string;
  wind_speed: string;
  precipitation: string;
  location_type: string;
}

interface PredictionResult {
  prediction: string;
  probability: number;
  details: {
    [key: string]: number;
  };
}

const DisasterPrediction: React.FC = () => {
  const theme = useTheme();
  const { location } = useLocation();
  const [loading, setLoading] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [formData, setFormData] = useState<FormData>({
    temperature: '',
    humidity: '',
    pressure: '',
    wind_speed: '',
    precipitation: '',
    location_type: 'urban',
  });

  const handleTextInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFetchWeather = async () => {
    if (!location) {
      setError('Location is not available. Please enable location services.');
      return;
    }

    setWeatherLoading(true);
    setError(null);

    try {
      console.log('Fetching weather data for location:', location);
      const weatherData = await getWeatherData(location.latitude, location.longitude);
      console.log('Received weather data:', weatherData);
      
      setFormData(prev => ({
        ...prev,
        temperature: weatherData.temperature.toString(),
        humidity: weatherData.humidity.toString(),
        pressure: weatherData.pressure.toString(),
        wind_speed: weatherData.wind_speed.toString(),
        precipitation: weatherData.precipitation.toString(),
      }));
    } catch (err) {
      console.error('Failed to fetch weather data:', err);
      setError('Failed to fetch weather data. Please try again or enter values manually.');
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await predictionsAPI.predictDisaster({
        temperature: parseFloat(formData.temperature),
        humidity: parseFloat(formData.humidity),
        pressure: parseFloat(formData.pressure),
        wind_speed: parseFloat(formData.wind_speed),
        precipitation: parseFloat(formData.precipitation),
        location_type: formData.location_type,
      });
      setResult(response.data);
    } catch (err) {
      console.error('Prediction failed:', err);
      setError(err instanceof Error ? err.message : 'Failed to get prediction');
    } finally {
      setLoading(false);
    }
  };

  const renderWeatherButton = () => {
    if (weatherLoading) {
      return (
        <Tooltip title="Fetching weather data...">
          <span style={{ display: 'inline-block' }}>
            <IconButton disabled color="primary">
              <CircularProgress size={24} />
            </IconButton>
          </span>
        </Tooltip>
      );
    }

    if (!location) {
      return (
        <Tooltip title="Location not available">
          <span style={{ display: 'inline-block' }}>
            <IconButton disabled color="primary">
              <RefreshIcon />
            </IconButton>
          </span>
        </Tooltip>
      );
    }

    return (
      <Tooltip title="Fetch current weather data">
        <IconButton
          onClick={handleFetchWeather}
          color="primary"
        >
          <RefreshIcon />
        </IconButton>
      </Tooltip>
    );
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 6 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Disaster Prediction
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Enter environmental parameters to predict potential natural disasters in your area.
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
          {renderWeatherButton()}
        </Box>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Temperature (°C)"
                name="temperature"
                type="number"
                value={formData.temperature}
                onChange={handleTextInputChange}
                inputProps={{ step: '0.1' }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Humidity (%)"
                name="humidity"
                type="number"
                value={formData.humidity}
                onChange={handleTextInputChange}
                inputProps={{ min: 0, max: 100 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Pressure (hPa)"
                name="pressure"
                type="number"
                value={formData.pressure}
                onChange={handleTextInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Wind Speed (km/h)"
                name="wind_speed"
                type="number"
                value={formData.wind_speed}
                onChange={handleTextInputChange}
                inputProps={{ step: '0.1' }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Precipitation (mm)"
                name="precipitation"
                type="number"
                value={formData.precipitation}
                onChange={handleTextInputChange}
                inputProps={{ step: '0.1' }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Location Type</InputLabel>
                <Select
                  name="location_type"
                  value={formData.location_type}
                  onChange={handleSelectChange}
                  label="Location Type"
                >
                  <MenuItem value="urban">Urban</MenuItem>
                  <MenuItem value="rural">Rural</MenuItem>
                  <MenuItem value="coastal">Coastal</MenuItem>
                  <MenuItem value="mountainous">Mountainous</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ minWidth: 200 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Predict'}
            </Button>
          </Box>
        </form>

        {result && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Prediction Results
            </Typography>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                bgcolor: theme.palette.background.default,
                borderRadius: 2,
              }}
            >
              <Typography variant="h5" gutterBottom color="primary">
                {result.prediction}
              </Typography>
              <Typography variant="body1" paragraph>
                Probability: {(result.probability * 100).toFixed(2)}%
              </Typography>
              <Typography variant="subtitle2" gutterBottom>
                Risk Factors:
              </Typography>
              <Grid container spacing={2}>
                {Object.entries(result.details).map(([factor, value]) => (
                  <Grid item xs={12} sm={6} key={factor}>
                    <Typography variant="body2">
                      {factor}: {(value * 100).toFixed(1)}%
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default DisasterPrediction;
