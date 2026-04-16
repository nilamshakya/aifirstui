import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Chip,
  Paper,
} from '@mui/material';
import { spacing } from '../../theme/tokens';

interface SpacingBlockProps {
  size: number;
  label: string;
  token: string;
}

function SpacingBlock({ size, label, token }: SpacingBlockProps) {
  const theme = useTheme();
  
  return (
    <Paper 
      sx={{ 
        p: theme.spacing(2), 
        border: `1px solid ${theme.palette.divider}` 
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: theme.spacing(2) }}>
        <Box
          sx={{
            width: size,
            height: size,
            bgcolor: theme.palette.primary.main,
            borderRadius: theme.spacing(1),
            mr: theme.spacing(2),
          }}
        />
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {label}
          </Typography>
          <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontFamily: 'monospace' }}>
            {token} ({size}px)
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}

export function SpacingPage() {
  const theme = useTheme();

  const spacingTokens = [
    { size: spacing.xs, label: 'Extra Small', token: 'spacing.xs' },
    { size: spacing.sm, label: 'Small', token: 'spacing.sm' },
    { size: spacing.md, label: 'Medium', token: 'spacing.md' },
    { size: spacing.base, label: 'Base', token: 'spacing.base' },
    { size: spacing.lg, label: 'Large', token: 'spacing.lg' },
    { size: spacing.xl, label: 'Extra Large', token: 'spacing.xl' },
    { size: spacing['2xl'], label: '2X Large', token: 'spacing.2xl' },
    { size: spacing['3xl'], label: '3X Large', token: 'spacing.3xl' },
    { size: spacing['4xl'], label: '4X Large', token: 'spacing.4xl' },
    { size: spacing['5xl'], label: '5X Large', token: 'spacing.5xl' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Spacing System
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Based on an 8pt grid system, our spacing scale provides consistent rhythm and 
          alignment throughout the interface. All spacing values are multiples of 4 or 8.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="8pt Grid System" size="small" color="primary" />
          <Chip label="Consistent Rhythm" size="small" variant="outlined" />
          <Chip label="Scalable" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Spacing Scale */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Spacing Scale
        </Typography>
        <Grid container spacing={2}>
          {spacingTokens.map((token) => (
            <Grid item xs={12} sm={6} md={4} key={token.token}>
              <SpacingBlock {...token} />
            </Grid>
          ))}
        </Grid>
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
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Component Spacing
                </Typography>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: theme.palette.grey[100],
                    borderRadius: 1,
                    border: `1px dashed ${theme.palette.divider}`,
                  }}
                >
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    padding: theme.spacing(2) <span style={{ opacity: 0.6 }}>(16px)</span>
                  </Typography>
                  <Box
                    sx={{
                      p: 3,
                      bgcolor: theme.palette.background.paper,
                      borderRadius: 1,
                    }}
                  >
                    <Typography variant="body2">
                      Inner content with padding: theme.spacing(3) <span style={{ opacity: 0.6 }}>(24px)</span>
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Layout Spacing
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.primary.main, color: 'white' }}>
                    <Typography variant="body2">gap: 2 (16px)</Typography>
                  </Paper>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.secondary.main, color: 'white' }}>
                    <Typography variant="body2">Between elements</Typography>
                  </Paper>
                  <Paper sx={{ p: 2, bgcolor: theme.palette.info.main, color: 'white' }}>
                    <Typography variant="body2">Consistent spacing</Typography>
                  </Paper>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* MUI Theme Spacing */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          MUI Theme Spacing
        </Typography>
        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ mb: 2, color: theme.palette.text.secondary }}>
              Material-UI uses a spacing function based on 8px increments. Use theme.spacing(n) 
              where n is a multiplier.
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100] }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>
                    theme.spacing(1)
                  </Typography>
                  <Typography variant="body2">8px</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100] }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>
                    theme.spacing(2)
                  </Typography>
                  <Typography variant="body2">16px</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100] }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>
                    theme.spacing(3)
                  </Typography>
                  <Typography variant="body2">24px</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 2, bgcolor: theme.palette.grey[100] }}>
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', display: 'block', mb: 1 }}>
                    theme.spacing(4)
                  </Typography>
                  <Typography variant="body2">32px</Typography>
                </Paper>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>

      {/* Guidelines */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Spacing Guidelines
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Component Padding
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Use spacing(2) or spacing(3) for most component internal padding. 
                Cards and larger containers can use spacing(4).
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Element Gaps
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Use spacing(1) or spacing(2) for gaps between related elements. 
                Larger gaps (spacing(3-4)) for section separation.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Layout Margins
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Page margins should use spacing(3) or spacing(4). Mobile devices 
                can use spacing(2) for more compact layouts.
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}