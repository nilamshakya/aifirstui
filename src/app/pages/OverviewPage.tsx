import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  useTheme,
  Chip,
} from '@mui/material';
import {
  Palette,
  Psychology,
  Dashboard,
  Code,
  Speed,
  Security,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';
import { dimensions, spacing } from '../theme/tokens';

const quickLinks = [
  {
    title: 'Foundations',
    description: 'Color, typography, spacing, and icon systems',
    icon: <Palette sx={{ fontSize: 40 }} />,
    path: '/foundations/colors',
    color: '#1976d2',
  },
  {
    title: 'Components',
    description: 'Reusable UI components with variants and states',
    icon: <Dashboard sx={{ fontSize: 40 }} />,
    path: '/components/inputs',
    color: '#2e7d32',
  },
  {
    title: 'AI Patterns',
    description: 'Human + AI collaboration interface patterns',
    icon: <Psychology sx={{ fontSize: 40 }} />,
    path: '/ai-patterns/chat-interface',
    color: '#7c3aed',
  },
  {
    title: 'Layout Blocks',
    description: 'Pre-built layouts for common use cases',
    icon: <Code sx={{ fontSize: 40 }} />,
    path: '/layouts/dashboards',
    color: '#ed6c02',
  },
];

const features = [
  {
    title: 'Design Tokens',
    description: 'Systematic color, spacing, and typography tokens for consistency',
    icon: <Palette />,
  },
  {
    title: 'Atomic Design',
    description: 'Follows atomic design principles for maximum reusability',
    icon: <Dashboard />,
  },
  {
    title: 'AI-First',
    description: 'Built for human + AI collaboration experiences',
    icon: <Psychology />,
  },
  {
    title: 'Performance',
    description: 'Optimized components for fast load times',
    icon: <Speed />,
  },
  {
    title: 'Accessible',
    description: 'WCAG compliant with proper contrast and semantics',
    icon: <Security />,
  },
  {
    title: 'Next.js Ready',
    description: 'Structured for Next.js App Router implementation',
    icon: <Code />,
  },
];

export function OverviewPage() {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Box>
      {/* Hero Section */}
      <Box sx={{ mb: theme.spacing(6) }}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: theme.spacing(2) }}>
          AI-First Design System
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: theme.palette.text.secondary,
            maxWidth: dimensions.content.maxWidth,
            mb: theme.spacing(3),
          }}
        >
          A modern, scalable design reference library built with Material UI principles,
          optimized for Next.js, and designed for human + AI collaboration experiences.
        </Typography>
        <Box sx={{ display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap' }}>
          <Chip label="Material UI v5+" color="primary" />
          <Chip label="8pt Grid System" variant="outlined" />
          <Chip label="Atomic Design" variant="outlined" />
          <Chip label="Next.js Optimized" variant="outlined" />
          <Chip label="Dark Mode" variant="outlined" />
        </Box>
      </Box>

      {/* Quick Links */}
      <Box sx={{ mb: theme.spacing(6) }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: theme.spacing(3) }}>
          Quick Start
        </Typography>
        <Grid container spacing={3}>
          {quickLinks.map((link) => (
            <Grid item xs={12} sm={6} md={3} key={link.title}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: theme.shadows[8],
                  },
                }}
              >
                <CardActionArea
                  onClick={() => navigate(link.path)}
                  sx={{ height: '100%', p: theme.spacing(3) }}
                >
                  <Box
                    sx={{
                      width: dimensions.icon['4xl'],
                      height: dimensions.icon['4xl'],
                      borderRadius: theme.spacing(2),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: `${link.color}15`,
                      color: link.color,
                      mb: theme.spacing(2),
                    }}
                  >
                    {link.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, mb: theme.spacing(1) }}
                  >
                    {link.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    {link.description}
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Features */}
      <Box sx={{ mb: theme.spacing(6) }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: theme.spacing(3) }}>
          Key Features
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature) => (
            <Grid item xs={12} sm={6} md={4} key={feature.title}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: theme.spacing(2) }}>
                    <Box
                      sx={{
                        width: dimensions.icon.xl,
                        height: dimensions.icon.xl,
                        borderRadius: theme.spacing(1),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: theme.palette.primary.main,
                        color: theme.palette.primary.contrastText,
                        mr: theme.spacing(2),
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Design Principles */}
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: theme.spacing(3) }}>
          Design Principles
        </Typography>
        <Card>
          <CardContent sx={{ p: theme.spacing(4) }}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
                  System-Driven Approach
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}
                >
                  Every design decision is backed by a token system. No hardcoded values,
                  ensuring consistency across all components and enabling easy theme switching.
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Follow the 8pt grid system for spacing and layout, ensuring visual harmony
                  and developer-friendly implementation.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
                  AI-First Experiences
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}
                >
                  Designed for the future of human + AI collaboration with patterns like
                  inline suggestions, conversational UI, and context-aware actions.
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Components include states for AI-generated content, loading, and
                  progressive enhancement.
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}