import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Chip,
  Paper,
  Avatar,
} from '@mui/material';
import { TrendingUp, TrendingDown, People, Assessment } from '@mui/icons-material';

export function DashboardLayoutsPage() {
  const theme = useTheme();

  const metrics = [
    { label: 'Total Users', value: '24,583', change: '+12.5%', trend: 'up' },
    { label: 'Revenue', value: '$45,231', change: '+8.2%', trend: 'up' },
    { label: 'Bounce Rate', value: '32.4%', change: '-3.1%', trend: 'down' },
    { label: 'Conversion', value: '4.8%', change: '+1.2%', trend: 'up' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Dashboard Layouts
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Pre-built dashboard layouts following best practices for data visualization,
          information hierarchy, and responsive design.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Responsive Grid" size="small" color="primary" />
          <Chip label="Data Visualization" size="small" variant="outlined" />
          <Chip label="8pt Grid System" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Metrics Cards */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Metrics Overview
        </Typography>
        <Grid container spacing={3}>
          {metrics.map((metric, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 1 }}>
                        {metric.label}
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {metric.value}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        {metric.trend === 'up' ? (
                          <TrendingUp sx={{ fontSize: 16, color: theme.palette.success.main }} />
                        ) : (
                          <TrendingDown sx={{ fontSize: 16, color: theme.palette.success.main }} />
                        )}
                        <Typography
                          variant="caption"
                          sx={{ color: theme.palette.success.main, fontWeight: 600 }}
                        >
                          {metric.change}
                        </Typography>
                      </Box>
                    </Box>
                    <Avatar
                      sx={{
                        bgcolor: `${theme.palette.primary.main}15`,
                        color: theme.palette.primary.main,
                      }}
                    >
                      <Assessment />
                    </Avatar>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Two Column Layout */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Two Column Layout
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Main Content Area
                </Typography>
                <Paper sx={{ height: 300, bgcolor: theme.palette.grey[100], borderRadius: 2, p: 3 }}>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    Primary content, charts, or data visualization would go here. This area typically
                    contains the most important information.
                  </Typography>
                </Paper>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Sidebar
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100], borderRadius: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Quick Stats
                    </Typography>
                    <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                      Supporting information
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100], borderRadius: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Recent Activity
                    </Typography>
                    <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                      Activity feed
                    </Typography>
                  </Paper>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100], borderRadius: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Notifications
                    </Typography>
                    <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                      Alert messages
                    </Typography>
                  </Paper>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Three Column Grid */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Three Column Grid
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: theme.palette.primary.main,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  <People sx={{ fontSize: 32 }} />
                </Avatar>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  1,234
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Active Users
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: theme.palette.secondary.main,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  <Assessment sx={{ fontSize: 32 }} />
                </Avatar>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  567
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Projects
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: 64,
                    height: 64,
                    bgcolor: theme.palette.success.main,
                    mx: 'auto',
                    mb: 2,
                  }}
                >
                  <TrendingUp sx={{ fontSize: 32 }} />
                </Avatar>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  89%
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Success Rate
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
