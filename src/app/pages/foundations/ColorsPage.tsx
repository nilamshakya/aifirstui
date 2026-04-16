import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  useTheme,
  Paper,
  Chip,
} from '@mui/material';
import { dimensions } from '../../theme/tokens';

interface ColorSwatchProps {
  color: string;
  name: string;
  value: string;
}

function ColorSwatch({ color, name, value }: ColorSwatchProps) {
  const theme = useTheme();
  
  return (
    <Paper
      sx={{
        p: theme.spacing(2),
        borderRadius: theme.spacing(2),
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Box
        sx={{
          width: '100%',
          height: dimensions.swatch.height,
          bgcolor: color,
          borderRadius: theme.spacing(1),
          mb: theme.spacing(2),
          border: `1px solid ${theme.palette.divider}`,
        }}
      />
      <Typography variant="body2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
        {name}
      </Typography>
      <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontFamily: 'monospace' }}>
        {value}
      </Typography>
    </Paper>
  );
}

export function ColorsPage() {
  const theme = useTheme();

  const primaryColors = [
    { name: 'Primary Main', color: theme.palette.primary.main, value: theme.palette.primary.main },
    { name: 'Primary Light', color: theme.palette.primary.light, value: theme.palette.primary.light },
    { name: 'Primary Dark', color: theme.palette.primary.dark, value: theme.palette.primary.dark },
  ];

  const secondaryColors = [
    { name: 'Secondary Main', color: theme.palette.secondary.main, value: theme.palette.secondary.main },
    { name: 'Secondary Light', color: theme.palette.secondary.light, value: theme.palette.secondary.light },
    { name: 'Secondary Dark', color: theme.palette.secondary.dark, value: theme.palette.secondary.dark },
  ];

  const semanticColors = [
    { name: 'Success', color: theme.palette.success.main, value: theme.palette.success.main },
    { name: 'Warning', color: theme.palette.warning.main, value: theme.palette.warning.main },
    { name: 'Error', color: theme.palette.error.main, value: theme.palette.error.main },
    { name: 'Info', color: theme.palette.info.main, value: theme.palette.info.main },
  ];

  const neutralColors = [
    { name: 'Grey 50', color: theme.palette.grey[50], value: theme.palette.grey[50] },
    { name: 'Grey 100', color: theme.palette.grey[100], value: theme.palette.grey[100] },
    { name: 'Grey 200', color: theme.palette.grey[200], value: theme.palette.grey[200] },
    { name: 'Grey 300', color: theme.palette.grey[300], value: theme.palette.grey[300] },
    { name: 'Grey 400', color: theme.palette.grey[400], value: theme.palette.grey[400] },
    { name: 'Grey 500', color: theme.palette.grey[500], value: theme.palette.grey[500] },
    { name: 'Grey 600', color: theme.palette.grey[600], value: theme.palette.grey[600] },
    { name: 'Grey 700', color: theme.palette.grey[700], value: theme.palette.grey[700] },
    { name: 'Grey 800', color: theme.palette.grey[800], value: theme.palette.grey[800] },
    { name: 'Grey 900', color: theme.palette.grey[900], value: theme.palette.grey[900] },
  ];

  const aiColors = [
    { name: 'AI Primary', color: theme.palette.ai.primary, value: theme.palette.ai.primary },
    { name: 'AI Light', color: theme.palette.ai.light, value: theme.palette.ai.light },
    { name: 'AI Dark', color: theme.palette.ai.dark, value: theme.palette.ai.dark },
  ];

  return (
    <Box>
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: theme.spacing(2) }}>
          Color System
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Our color system is built on Material Design principles with semantic naming for 
          consistent usage across all components. All colors meet WCAG AA accessibility standards.
        </Typography>
        <Box sx={{ display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap' }}>
          <Chip label="WCAG AA Compliant" size="small" color="success" />
          <Chip label="Semantic Naming" size="small" variant="outlined" />
          <Chip label="Light & Dark Themes" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Primary Colors */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
          Primary Colors
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Used for primary actions, active states, and key interactive elements.
        </Typography>
        <Grid container spacing={2}>
          {primaryColors.map((color) => (
            <Grid item xs={12} sm={4} key={color.name}>
              <ColorSwatch {...color} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Secondary Colors */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
          Secondary Colors
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Used for secondary actions and complementary elements.
        </Typography>
        <Grid container spacing={2}>
          {secondaryColors.map((color) => (
            <Grid item xs={12} sm={4} key={color.name}>
              <ColorSwatch {...color} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Semantic Colors */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
          Semantic Colors
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Communicate meaning through color: success, warning, error, and informational states.
        </Typography>
        <Grid container spacing={2}>
          {semanticColors.map((color) => (
            <Grid item xs={12} sm={6} md={3} key={color.name}>
              <ColorSwatch {...color} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* AI Colors */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
          AI Accent Colors
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Special accent colors for AI-generated content and AI-assisted features.
        </Typography>
        <Grid container spacing={2}>
          {aiColors.map((color) => (
            <Grid item xs={12} sm={4} key={color.name}>
              <ColorSwatch {...color} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Neutral Colors */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
          Neutral Colors
        </Typography>
        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Grey scale for backgrounds, borders, and subtle UI elements.
        </Typography>
        <Grid container spacing={2}>
          {neutralColors.map((color) => (
            <Grid item xs={6} sm={4} md={2.4} key={color.name}>
              <ColorSwatch {...color} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Usage Guidelines */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
            Usage Guidelines
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(1) }}>
                Accessibility
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                All color combinations meet WCAG AA standards for contrast ratio (4.5:1 for normal text, 3:1 for large text).
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(1) }}>
                Consistency
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Always use semantic color tokens instead of hardcoded values to ensure theme switching works correctly.
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}