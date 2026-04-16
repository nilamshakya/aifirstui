import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Alert,
  CircularProgress,
  LinearProgress,
  Skeleton,
  Button,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
} from '@mui/material';
import { useState } from 'react';

export function FeedbackPage() {
  const theme = useTheme();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Feedback Components
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
          Components for user feedback including alerts, progress indicators, and modals.
        </Typography>
      </Box>

      {/* Alerts */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Alerts
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Alert severity="success">This is a success alert!</Alert>
          </Grid>
          <Grid item xs={12}>
            <Alert severity="info">This is an info alert!</Alert>
          </Grid>
          <Grid item xs={12}>
            <Alert severity="warning">This is a warning alert!</Alert>
          </Grid>
          <Grid item xs={12}>
            <Alert severity="error">This is an error alert!</Alert>
          </Grid>
        </Grid>
      </Box>

      {/* Progress Indicators */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Progress Indicators
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Circular Progress
                </Typography>
                <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                  <CircularProgress />
                  <CircularProgress color="secondary" />
                  <CircularProgress variant="determinate" value={75} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Linear Progress
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <LinearProgress />
                  <LinearProgress color="secondary" />
                  <LinearProgress variant="determinate" value={60} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Skeletons */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Skeleton Loaders
        </Typography>
        <Card>
          <CardContent>
            <Skeleton variant="text" sx={{ fontSize: '2rem', mb: 1 }} />
            <Skeleton variant="rectangular" height={200} sx={{ mb: 1 }} />
            <Skeleton variant="rounded" height={40} />
          </CardContent>
        </Card>
      </Box>

      {/* Snackbars and Dialogs */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Snackbars & Dialogs
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Snackbar
                </Typography>
                <Button variant="contained" onClick={() => setSnackbarOpen(true)}>
                  Show Snackbar
                </Button>
                <Snackbar
                  open={snackbarOpen}
                  autoHideDuration={3000}
                  onClose={() => setSnackbarOpen(false)}
                  message="This is a snackbar notification"
                />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Dialog / Modal
                </Typography>
                <Button variant="contained" onClick={() => setDialogOpen(true)}>
                  Open Dialog
                </Button>
                <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                  <DialogTitle>Dialog Title</DialogTitle>
                  <DialogContent>
                    <Typography>
                      This is the dialog content. You can place any content here including forms,
                      information, or confirmations.
                    </Typography>
                  </DialogContent>
                  <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button variant="contained" onClick={() => setDialogOpen(false)}>
                      Confirm
                    </Button>
                  </DialogActions>
                </Dialog>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
