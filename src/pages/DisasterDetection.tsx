import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import { CloudUpload as UploadIcon } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { disastersAPI } from '../services/api';
import DamageResult from '../components/DamageResult';
import ScanningAnimation from '../components/ScanningAnimation';

const UploadBox = styled('div')(({ theme }) => ({
  border: `2px dashed ${theme.palette.primary.main}`,
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(3),
  textAlign: 'center',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

const PreviewImage = styled('img')({
  maxWidth: '100%',
  maxHeight: '300px',
  objectFit: 'contain',
});

const HiddenInput = styled('input')({
  display: 'none',
});

const DisasterDetection: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
      setAnalysisResult(null);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
      setAnalysisResult(null);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsScanning(true);
    setError(null);

    try {
      const result = await disastersAPI.analyzeImage(selectedFile);
      setAnalysisResult(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze image');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 6 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Disaster Detection
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Upload images to detect and analyze potential disasters in your area.
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <HiddenInput
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
        />

        {!selectedFile ? (
          <label htmlFor="image-upload">
            <UploadBox
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Drag and drop an image here
              </Typography>
              <Typography variant="body2" color="text.secondary">
                or click to select a file
              </Typography>
            </UploadBox>
          </label>
        ) : (
          <Box>
            <Box sx={{ position: 'relative', mb: 3 }}>
              <PreviewImage src={previewUrl || ''} alt="Preview" />
              {isScanning && <ScanningAnimation />}
            </Box>

            <Button
              variant="contained"
              onClick={handleAnalyze}
              disabled={isScanning}
              fullWidth
            >
              {isScanning ? <CircularProgress size={24} /> : 'Analyze Image'}
            </Button>
          </Box>
        )}

        {analysisResult && !isScanning && (
          <DamageResult result={analysisResult} />
        )}
      </Paper>
    </Container>
  );
};

export default DisasterDetection;
