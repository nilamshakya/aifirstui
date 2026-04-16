import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Chip,
  Paper,
  IconButton,
} from '@mui/material';
import {
  Home,
  Settings,
  Person,
  Search,
  Notifications,
  Favorite,
  Share,
  Delete,
  Edit,
  Add,
  Remove,
  Close,
  Check,
  ArrowBack,
  ArrowForward,
  Menu,
  MoreVert,
  Info,
  Warning,
  Error,
  CheckCircle,
  Star,
  Send,
  Download,
  Upload,
} from '@mui/icons-material';

interface IconDisplayProps {
  icon: React.ReactNode;
  name: string;
}

function IconDisplay({ icon, name }: IconDisplayProps) {
  const theme = useTheme();
  
  return (
    <Paper
      sx={{
        p: theme.spacing(2),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: theme.spacing(2),
        transition: 'all 0.2s',
        '&:hover': {
          borderColor: theme.palette.primary.main,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <Box
        sx={{
          color: theme.palette.text.primary,
          mb: theme.spacing(1),
        }}
      >
        {icon}
      </Box>
      <Typography variant="caption" sx={{ textAlign: 'center' }}>
        {name}
      </Typography>
    </Paper>
  );
}

export function IconsPage() {
  const theme = useTheme();

  const commonIcons = [
    { icon: <Home />, name: 'Home' },
    { icon: <Settings />, name: 'Settings' },
    { icon: <Person />, name: 'Person' },
    { icon: <Search />, name: 'Search' },
    { icon: <Notifications />, name: 'Notifications' },
    { icon: <Favorite />, name: 'Favorite' },
    { icon: <Share />, name: 'Share' },
    { icon: <Delete />, name: 'Delete' },
    { icon: <Edit />, name: 'Edit' },
    { icon: <Add />, name: 'Add' },
    { icon: <Remove />, name: 'Remove' },
    { icon: <Close />, name: 'Close' },
  ];

  const actionIcons = [
    { icon: <Check />, name: 'Check' },
    { icon: <ArrowBack />, name: 'Arrow Back' },
    { icon: <ArrowForward />, name: 'Arrow Forward' },
    { icon: <Menu />, name: 'Menu' },
    { icon: <MoreVert />, name: 'More' },
    { icon: <Star />, name: 'Star' },
    { icon: <Send />, name: 'Send' },
    { icon: <Download />, name: 'Download' },
    { icon: <Upload />, name: 'Upload' },
  ];

  const semanticIcons = [
    { icon: <Info sx={{ color: theme.palette.info.main }} />, name: 'Info' },
    { icon: <Warning sx={{ color: theme.palette.warning.main }} />, name: 'Warning' },
    { icon: <Error sx={{ color: theme.palette.error.main }} />, name: 'Error' },
    { icon: <CheckCircle sx={{ color: theme.palette.success.main }} />, name: 'Success' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Icon System
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Material Icons provide a comprehensive set of 2000+ icons for common actions and items. 
          Icons follow Material Design guidelines with consistent sizing and styling.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Material Icons" size="small" color="primary" />
          <Chip label="2000+ Icons" size="small" variant="outlined" />
          <Chip label="Consistent Sizing" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Common Icons */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Common Icons
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Frequently used icons for navigation, actions, and UI controls.
        </Typography>
        <Grid container spacing={2}>
          {commonIcons.map((item) => (
            <Grid item xs={4} sm={3} md={2} key={item.name}>
              <IconDisplay {...item} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Action Icons */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Action Icons
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Icons for user actions and interactions.
        </Typography>
        <Grid container spacing={2}>
          {actionIcons.map((item) => (
            <Grid item xs={4} sm={3} md={2} key={item.name}>
              <IconDisplay {...item} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Semantic Icons */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Semantic Icons
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Icons with semantic meaning using appropriate colors.
        </Typography>
        <Grid container spacing={2}>
          {semanticIcons.map((item) => (
            <Grid item xs={4} sm={3} md={2} key={item.name}>
              <IconDisplay {...item} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Icon Sizes */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Icon Sizes
        </Typography>
        <Card>
          <CardContent>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Settings sx={{ fontSize: 20, color: theme.palette.text.primary, mb: 1 }} />
                  <Typography variant="caption" sx={{ display: 'block' }}>
                    Small (20px)
                  </Typography>
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontFamily: 'monospace' }}>
                    fontSize: 20
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Settings sx={{ fontSize: 24, color: theme.palette.text.primary, mb: 1 }} />
                  <Typography variant="caption" sx={{ display: 'block' }}>
                    Default (24px)
                  </Typography>
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontFamily: 'monospace' }}>
                    fontSize: 24
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Settings sx={{ fontSize: 32, color: theme.palette.text.primary, mb: 1 }} />
                  <Typography variant="caption" sx={{ display: 'block' }}>
                    Medium (32px)
                  </Typography>
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontFamily: 'monospace' }}>
                    fontSize: 32
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Settings sx={{ fontSize: 48, color: theme.palette.text.primary, mb: 1 }} />
                  <Typography variant="caption" sx={{ display: 'block' }}>
                    Large (48px)
                  </Typography>
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontFamily: 'monospace' }}>
                    fontSize: 48
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>

      {/* Usage Examples */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Usage Examples
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Icon Buttons
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <IconButton color="primary">
                    <Favorite />
                  </IconButton>
                  <IconButton color="secondary">
                    <Share />
                  </IconButton>
                  <IconButton>
                    <MoreVert />
                  </IconButton>
                  <IconButton color="error">
                    <Delete />
                  </IconButton>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Icons with Text
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Home fontSize="small" />
                    <Typography variant="body2">Home</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Settings fontSize="small" />
                    <Typography variant="body2">Settings</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Person fontSize="small" />
                    <Typography variant="body2">Profile</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Guidelines */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Icon Guidelines
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Clarity
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Choose icons that clearly represent their function. Avoid obscure or 
                ambiguous symbols.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Consistency
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Use the same icon for the same action throughout the application. 
                Maintain consistent sizing and spacing.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Accessibility
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Always provide text labels or tooltips for icon buttons to ensure 
                screen reader accessibility.
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}