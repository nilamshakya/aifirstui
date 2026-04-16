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

interface TypeSpecProps {
  variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'overline' | 'button';
  label: string;
  usage: string;
}

function TypeSpec({ variant, label, usage }: TypeSpecProps) {
  const theme = useTheme();
  const style = theme.typography[variant];
  
  return (
    <Paper 
      sx={{ 
        p: theme.spacing(3), 
        mb: theme.spacing(2), 
        border: `1px solid ${theme.palette.divider}` 
      }}
    >
      <Typography variant={variant} sx={{ mb: theme.spacing(2) }}>
        {label}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Typography variant="caption" sx={{ color: theme.palette.text.secondary, display: 'block' }}>
            Size: {style.fontSize} / Weight: {style.fontWeight} / Line Height: {style.lineHeight}
          </Typography>
          <Typography variant="caption" sx={{ color: theme.palette.text.secondary, display: 'block' }}>
            Letter Spacing: {style.letterSpacing}
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {usage}
          </Typography>
        </Grid>
      </Grid>
    </Paper>
  );
}

export function TypographyPage() {
  const theme = useTheme();

  const typeSpecs: TypeSpecProps[] = [
    {
      variant: 'h1',
      label: 'Heading 1',
      usage: 'Page titles, hero sections',
    },
    {
      variant: 'h2',
      label: 'Heading 2',
      usage: 'Major section headings',
    },
    {
      variant: 'h3',
      label: 'Heading 3',
      usage: 'Section headings',
    },
    {
      variant: 'h4',
      label: 'Heading 4',
      usage: 'Sub-section headings',
    },
    {
      variant: 'h5',
      label: 'Heading 5',
      usage: 'Card titles, modal headings',
    },
    {
      variant: 'h6',
      label: 'Heading 6',
      usage: 'Small headings, list titles',
    },
    {
      variant: 'body1',
      label: 'Body 1',
      usage: 'Primary body text, paragraphs',
    },
    {
      variant: 'body2',
      label: 'Body 2',
      usage: 'Secondary body text, descriptions',
    },
    {
      variant: 'caption',
      label: 'Caption',
      usage: 'Image captions, helper text',
    },
    {
      variant: 'overline',
      label: 'OVERLINE',
      usage: 'Labels, section markers',
    },
    {
      variant: 'button',
      label: 'BUTTON TEXT',
      usage: 'Buttons, action items',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Typography System
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          A comprehensive type scale following Material Design guidelines with 
          clear hierarchy and optimized readability across all screen sizes.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Roboto Font Family" size="small" color="primary" />
          <Chip label="Responsive Scale" size="small" variant="outlined" />
          <Chip label="Optimized Readability" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Type Scale */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Type Scale
        </Typography>
        {typeSpecs.map((spec) => (
          <TypeSpec key={spec.variant} {...spec} />
        ))}
      </Box>

      {/* Font Weights */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Font Weights
        </Typography>
        <Card>
          <CardContent>
            <Typography sx={{ fontWeight: 300, mb: 2 }}>
              Light (300) - Used for h1 and h2
            </Typography>
            <Typography sx={{ fontWeight: 400, mb: 2 }}>
              Regular (400) - Used for body text and most headings
            </Typography>
            <Typography sx={{ fontWeight: 500, mb: 2 }}>
              Medium (500) - Used for h6, buttons, and emphasis
            </Typography>
            <Typography sx={{ fontWeight: 600 }}>
              Semi-bold (600) - Used for strong emphasis
            </Typography>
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
                <Typography variant="overline" sx={{ color: theme.palette.text.secondary }}>
                  Article Layout
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 600, my: 2 }}>
                  Understanding Design Systems
                </Typography>
                <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
                  A design system is a collection of reusable components, guided by clear 
                  standards, that can be assembled together to build any number of applications.
                </Typography>
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                  Published on March 23, 2026
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Card with Mixed Typography
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
                  This demonstrates how different type styles work together in a 
                  component to create clear hierarchy.
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="Design" size="small" />
                  <Chip label="Typography" size="small" />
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
            Typography Guidelines
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Hierarchy
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Use size, weight, and color to establish clear visual hierarchy. 
                Headings should progressively decrease in size.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Line Length
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Optimal line length is 50-75 characters for readability. Use max-width 
                constraints for body text.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Spacing
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Maintain consistent spacing between text elements using the 8pt grid system.
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}