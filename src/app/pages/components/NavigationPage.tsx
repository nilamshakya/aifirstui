import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Tabs,
  Tab,
  Breadcrumbs,
  Link,
  BottomNavigation,
  BottomNavigationAction,
  Stepper,
  Step,
  StepLabel,
  Chip,
} from '@mui/material';
import {
  Home,
  Favorite,
  LocationOn,
  Folder,
  Restore,
  NavigateNext,
} from '@mui/icons-material';
import { useState } from 'react';

export function NavigationPage() {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [bottomNavValue, setBottomNavValue] = useState(0);
  const [activeStep, setActiveStep] = useState(1);

  const steps = ['Select campaign', 'Create an ad group', 'Create an ad'];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Navigation Components
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Navigation patterns for different contexts including tabs, breadcrumbs, steppers, and more.
        </Typography>
      </Box>

      {/* Tabs */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Tabs
        </Typography>
        <Card>
          <CardContent>
            <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}>
              <Tab label="Overview" />
              <Tab label="Details" />
              <Tab label="Settings" />
              <Tab label="Analytics" />
            </Tabs>
            <Box sx={{ p: 3, bgcolor: theme.palette.grey[50], mt: 2, borderRadius: 1 }}>
              <Typography>Content for tab {tabValue + 1}</Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Breadcrumbs */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Breadcrumbs
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Default
                </Typography>
                <Breadcrumbs>
                  <Link underline="hover" color="inherit" href="#">
                    Home
                  </Link>
                  <Link underline="hover" color="inherit" href="#">
                    Category
                  </Link>
                  <Typography color="text.primary">Current Page</Typography>
                </Breadcrumbs>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  With Icons
                </Typography>
                <Breadcrumbs separator={<NavigateNext fontSize="small" />}>
                  <Link underline="hover" color="inherit" href="#" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Home fontSize="small" />
                    Home
                  </Link>
                  <Link underline="hover" color="inherit" href="#" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Folder fontSize="small" />
                    Projects
                  </Link>
                  <Typography color="text.primary">Current</Typography>
                </Breadcrumbs>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Stepper */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Stepper
        </Typography>
        <Card>
          <CardContent>
            <Stepper activeStep={activeStep}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </CardContent>
        </Card>
      </Box>

      {/* Bottom Navigation */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Bottom Navigation
        </Typography>
        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 2, color: theme.palette.text.secondary }}>
              Typically used for mobile navigation.
            </Typography>
            <BottomNavigation
              value={bottomNavValue}
              onChange={(_, newValue) => setBottomNavValue(newValue)}
              showLabels
            >
              <BottomNavigationAction label="Recents" icon={<Restore />} />
              <BottomNavigationAction label="Favorites" icon={<Favorite />} />
              <BottomNavigationAction label="Nearby" icon={<LocationOn />} />
            </BottomNavigation>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
