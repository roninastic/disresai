import React from 'react';
import {
  Box,
  Typography,
  Grid,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  PriorityHigh as WarningIcon,
  CheckCircle as CheckIcon
} from '@mui/icons-material';
import { DamageAssessmentResult } from '../types';

interface DamageResultProps {
  result: DamageAssessmentResult;
}

const DamageResult: React.FC<DamageResultProps> = ({ result }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Damage Assessment Results
      </Typography>

      <Typography variant="h6" color="primary" gutterBottom>
        Primary Damage Type: {result.damage_type}
      </Typography>

      <Typography variant="body1" paragraph>
        Probability: {(result.probability * 100).toFixed(1)}%
      </Typography>

      <Typography variant="subtitle2" gutterBottom>
        Detailed Assessment
      </Typography>

      <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
        Recommendations
      </Typography>

      <List>
        {result.detailed_assessment.recommendations.map((recommendation, index) => (
          <ListItem key={index}>
            <ListItemIcon>
              {index === 0 ? (
                <WarningIcon color="error" />
              ) : (
                <CheckIcon color="primary" />
              )}
            </ListItemIcon>
            <ListItemText primary={recommendation} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default DamageResult;
