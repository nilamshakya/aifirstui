import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  useTheme,
  Grid,
  Chip,
  Avatar,
  Button,
  LinearProgress,
} from '@mui/material';
import { TrendingUp, Speed, Security, AutoAwesome } from '@mui/icons-material';
import { dimensions } from '../../theme/tokens';

export function RecommendationCardsPage() {
  const theme = useTheme();

  const recommendations = [
    {
      id: 1,
      title: 'Optimize Dashboard Performance',
      description: 'Your dashboard loads 2.3s slower than average. Apply these optimizations to improve speed.',
      category: 'Performance',
      impact: 'High',
      confidence: 92,
      icon: <Speed />,
      color: theme.palette.info.main,
    },
    {
      id: 2,
      title: 'Enhance Mobile Responsiveness',
      description: 'Several components break on mobile devices. Update breakpoints for better mobile experience.',
      category: 'UX',
      impact: 'Medium',
      confidence: 87,
      icon: <TrendingUp />,
      color: theme.palette.success.main,
    },
    {
      id: 3,
      title: 'Update Security Dependencies',
      description: '3 dependencies have security vulnerabilities. Update to latest versions.',
      category: 'Security',
      impact: 'Critical',
      confidence: 95,
      icon: <Security />,
      color: theme.palette.error.main,
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: theme.spacing(2) }}>
          Recommendation Cards
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          AI-powered recommendation cards that provide actionable insights and suggestions 
          with confidence scores and impact levels.
        </Typography>
        <Box sx={{ display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap' }}>
          <Chip label="AI-Powered" size="small" sx={{ bgcolor: theme.palette.ai.primary, color: 'white' }} />
          <Chip label="Actionable Insights" size="small" variant="outlined" />
          <Chip label="Confidence Scoring" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Recommendations Grid */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Grid container spacing={3}>
          {recommendations.map((rec) => (
            <Grid item xs={12} md={4} key={rec.id}>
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
                <CardActionArea sx={{ height: '100%' }}>
                  <CardContent>
                    <Avatar
                      sx={{
                        bgcolor: `${theme.palette.ai.primary}15`,
                        color: theme.palette.ai.primary,
                        width: dimensions.icon['2xl'],
                        height: dimensions.icon['2xl'],
                        mb: theme.spacing(2),
                      }}
                    >
                      {rec.icon}
                    </Avatar>
                    <Box sx={{ mb: theme.spacing(2) }}>
                      <Chip
                        label={rec.category}
                        size="small"
                        sx={{ mb: theme.spacing(1) }}
                      />
                      <Chip
                        label={rec.impact}
                        size="small"
                        color={
                          rec.impact === 'Critical'
                            ? 'error'
                            : rec.impact === 'High'
                            ? 'warning'
                            : 'default'
                        }
                        sx={{ ml: theme.spacing(1), mb: theme.spacing(1) }}
                      />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(1) }}>
                      {rec.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}
                    >
                      {rec.description}
                    </Typography>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: theme.spacing(0.5) }}>
                        <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                          AI Confidence
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          {rec.confidence}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={rec.confidence}
                        sx={{
                          height: dimensions.progress.height.md,
                          borderRadius: theme.spacing(1),
                          bgcolor: theme.palette.grey[200],
                          '& .MuiLinearProgress-bar': {
                            bgcolor: theme.palette.ai.primary,
                          },
                        }}
                      />
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Example Card with Actions */}
      <Card sx={{ mb: theme.spacing(4) }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing(2), mb: theme.spacing(3) }}>
            <Avatar
              sx={{
                bgcolor: theme.palette.ai.primary,
                width: dimensions.avatar.xl,
                height: dimensions.avatar.xl,
              }}
            >
              <AutoAwesome sx={{ fontSize: dimensions.icon.lg }} />
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(1) }}>
                Upgrade to Advanced Component Library
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
                Based on your usage patterns, upgrading to our advanced component library would save 
                approximately 15 hours of development time per month and provide access to 50+ 
                additional components.
              </Typography>
              <Box sx={{ display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap', mb: theme.spacing(2) }}>
                <Chip label="Time Savings: 15h/month" size="small" color="success" />
                <Chip label="50+ New Components" size="small" variant="outlined" />
                <Chip label="Priority Support" size="small" variant="outlined" />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary, display: 'block', mb: theme.spacing(0.5) }}>
                  AI Confidence: 89%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={89}
                  sx={{
                    height: dimensions.progress.height.sm,
                    borderRadius: theme.spacing(0.5),
                    bgcolor: theme.palette.grey[200],
                    '& .MuiLinearProgress-bar': {
                      bgcolor: theme.palette.ai.primary,
                    },
                  }}
                />
              </Box>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: theme.spacing(2) }}>
            <Button variant="contained" color="primary">
              Learn More
            </Button>
            <Button variant="outlined">
              Not Interested
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Design Guidelines */}
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
            Design Guidelines
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: theme.spacing(2) }}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Confidence Scoring
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Always display AI confidence scores to help users understand the reliability 
                of recommendations. Use progress bars for visual representation.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Clear Actions
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Provide clear, actionable buttons that let users accept, learn more, or dismiss 
                recommendations without friction.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Context & Impact
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Explain why the recommendation matters and what impact it will have. Use 
                chips to highlight key metrics like time savings or impact level.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}