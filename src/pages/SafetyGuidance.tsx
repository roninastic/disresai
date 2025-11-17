import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  ExpandMore as ExpandMoreIcon,
  LocalFireDepartment as FireIcon,
  Waves as FloodIcon,
  Public as EarthquakeIcon,
  Storm as TornadoIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

const SafetyGuidance = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const safetyGuides = [
    {
      type: 'Fire',
      icon: <FireIcon sx={{ color: theme.palette.error.main }} />,
      steps: [
        'Stay low to avoid smoke inhalation',
        'Feel doors for heat before opening',
        'Use stairs, not elevators',
        'Call emergency services once safe',
        'Have an escape plan ready',
      ],
    },
    {
      type: 'Flood',
      icon: <FloodIcon sx={{ color: theme.palette.info.main }} />,
      steps: [
        'Move to higher ground immediately',
        'Avoid walking through moving water',
        'Stay away from power lines',
        'Listen to official instructions',
        'Prepare an emergency kit',
      ],
    },
    {
      type: 'Earthquake',
      icon: <EarthquakeIcon sx={{ color: theme.palette.warning.main }} />,
      steps: [
        'Drop, Cover, and Hold On',
        'Stay away from windows',
        'If indoors, stay inside',
        'If outdoors, move to open area',
        'Be prepared for aftershocks',
      ],
    },
    {
      type: 'Tornado',
      icon: <TornadoIcon sx={{ color: theme.palette.success.main }} />,
      steps: [
        'Go to basement or interior room',
        'Stay away from windows and doors',
        'Get under sturdy furniture',
        'Listen to weather updates',
        'Have emergency supplies ready',
      ],
    },
  ];

  return (
    <Box sx={{ pb: 8 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}>
          <BackIcon />
        </IconButton>
        <Logo size="small" showText />
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <WarningIcon color="warning" />
            <Typography variant="h6">Safety Guidelines</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            Essential safety information for different types of emergencies. Being prepared can help save lives.
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ mb: 4 }}>
        {safetyGuides.map((guide) => (
          <Accordion
            key={guide.type}
            expanded={expanded === guide.type}
            onChange={handleChange(guide.type)}
            sx={{
              mb: 1,
              borderRadius: '8px !important',
              '&:before': {
                display: 'none',
              },
              boxShadow: theme.shadows[2],
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                borderRadius: 2,
                '&.Mui-expanded': {
                  borderBottomLeftRadius: 0,
                  borderBottomRightRadius: 0,
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {guide.icon}
                <Typography variant="subtitle1">{guide.type} Safety</Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <List dense>
                {guide.steps.map((step, index) => (
                  <ListItem key={index}>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          bgcolor: `${theme.palette.primary.main}15`,
                          color: theme.palette.primary.main,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                        }}
                      >
                        {index + 1}
                      </Typography>
                    </ListItemIcon>
                    <ListItemText
                      primary={step}
                      primaryTypographyProps={{
                        variant: 'body2',
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <Typography variant="caption" color="text.secondary" align="center" sx={{ display: 'block' }}>
        These guidelines are general advice. Always follow official instructions during emergencies.
      </Typography>
    </Box>
  );
};

export default SafetyGuidance;
