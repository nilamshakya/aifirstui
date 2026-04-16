import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Chip,
  LinearProgress,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Button,
  Paper,
} from '@mui/material';
import {
  AutoAwesome,
  CheckCircle,
  PlayArrow,
  Schedule,
  MoreVert,
} from '@mui/icons-material';
import { dimensions } from '../../theme/tokens';

export function AITaskAssistantPage() {
  const theme = useTheme();

  const aiTasks = [
    {
      title: 'Optimize Images',
      description: 'AI detected 15 unoptimized images. Auto-optimize for faster loading.',
      progress: 60,
      status: 'in-progress',
    },
    {
      title: 'Generate Alt Text',
      description: 'Create descriptive alt text for 8 images to improve accessibility.',
      progress: 0,
      status: 'pending',
    },
    {
      title: 'Code Review',
      description: 'AI found 3 potential improvements in your recent commits.',
      progress: 100,
      status: 'completed',
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: theme.spacing(2) }}>
          AI Task Assistant
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Intelligent task automation that detects opportunities for improvement and 
          executes tasks with user approval.
        </Typography>
        <Box sx={{ display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap' }}>
          <Chip label="Automated Tasks" size="small" sx={{ bgcolor: theme.palette.ai.primary, color: 'white' }} />
          <Chip label="Progress Tracking" size="small" variant="outlined" />
          <Chip label="User Control" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Active Tasks */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(3) }}>
          Active AI Tasks
        </Typography>
        <Grid container spacing={3}>
          {aiTasks.map((task, index) => (
            <Grid item xs={12} key={index}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: theme.spacing(2) }}>
                    <Avatar
                      sx={{
                        bgcolor:
                          task.status === 'completed'
                            ? theme.palette.success.main
                            : task.status === 'in-progress'
                            ? theme.palette.ai.primary
                            : theme.palette.grey[300],
                        width: dimensions.icon['2xl'],
                        height: dimensions.icon['2xl'],
                      }}
                    >
                      {task.status === 'completed' ? (
                        <CheckCircle />
                      ) : task.status === 'in-progress' ? (
                        <AutoAwesome />
                      ) : (
                        <Schedule />
                      )}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: theme.spacing(1) }}>
                        <Typography variant="h6" sx={{ fontWeight: 600, flexGrow: 1 }}>
                          {task.title}
                        </Typography>
                        <Chip
                          label={task.status}
                          size="small"
                          color={
                            task.status === 'completed'
                              ? 'success'
                              : task.status === 'in-progress'
                              ? 'primary'
                              : 'default'
                          }
                          sx={{ textTransform: 'capitalize' }}
                        />
                        <IconButton size="small" sx={{ ml: theme.spacing(1) }}>
                          <MoreVert />
                        </IconButton>
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}
                      >
                        {task.description}
                      </Typography>
                      {task.status !== 'completed' && (
                        <>
                          <LinearProgress
                            variant="determinate"
                            value={task.progress}
                            sx={{ 
                              mb: theme.spacing(1), 
                              height: dimensions.progress.height.md, 
                              borderRadius: theme.spacing(1),
                            }}
                          />
                          <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                            {task.progress}% complete
                          </Typography>
                        </>
                      )}
                      {task.status === 'completed' && (
                        <Box sx={{ display: 'flex', gap: theme.spacing(1), mt: theme.spacing(1) }}>
                          <Button size="small" variant="outlined">
                            View Details
                          </Button>
                          <Button size="small" variant="text">
                            Undo
                          </Button>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Suggested Tasks */}
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(3) }}>
          Suggested Tasks
        </Typography>
        <Card>
          <CardContent>
            <List>
              <ListItem
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: theme.spacing(2),
                  mb: theme.spacing(1),
                }}
              >
                <ListItemIcon>
                  <AutoAwesome sx={{ color: theme.palette.ai.primary }} />
                </ListItemIcon>
                <ListItemText
                  primary="Update Dependencies"
                  secondary="5 packages have updates available with bug fixes"
                  primaryTypographyProps={{ fontWeight: 600 }}
                />
                <Button variant="contained" size="small" startIcon={<PlayArrow />}>
                  Start
                </Button>
              </ListItem>
              <ListItem
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: theme.spacing(2),
                  mb: theme.spacing(1),
                }}
              >
                <ListItemIcon>
                  <AutoAwesome sx={{ color: theme.palette.ai.primary }} />
                </ListItemIcon>
                <ListItemText
                  primary="Refactor Duplicate Code"
                  secondary="AI detected 3 instances of duplicate code that could be consolidated"
                  primaryTypographyProps={{ fontWeight: 600 }}
                />
                <Button variant="contained" size="small" startIcon={<PlayArrow />}>
                  Start
                </Button>
              </ListItem>
              <ListItem
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: theme.spacing(2),
                }}
              >
                <ListItemIcon>
                  <AutoAwesome sx={{ color: theme.palette.ai.primary }} />
                </ListItemIcon>
                <ListItemText
                  primary="Generate Documentation"
                  secondary="Create JSDoc comments for 12 functions missing documentation"
                  primaryTypographyProps={{ fontWeight: 600 }}
                />
                <Button variant="contained" size="small" startIcon={<PlayArrow />}>
                  Start
                </Button>
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </Box>

      {/* AI Assistant Card */}
      <Card
        sx={{
          background: theme.palette.ai.gradient,
          color: 'white',
          mb: theme.spacing(4),
        }}
      >
        <CardContent
          sx={{
            p: theme.spacing(4),
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: theme.spacing(2), mb: theme.spacing(3) }}>
            <Avatar 
              sx={{ 
                width: dimensions.avatar['2xl'], 
                height: dimensions.avatar['2xl'], 
                bgcolor: 'rgba(255,255,255,0.2)' 
              }}
            >
              <AutoAwesome sx={{ fontSize: dimensions.icon.lg }} />
            </Avatar>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Your AI Assistant
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Monitoring your project for optimization opportunities
              </Typography>
            </Box>
          </Box>
          <Grid container spacing={3}>
            <Grid item xs={6} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                12
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Tasks Completed
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                3
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                In Progress
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                8h
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Time Saved
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                95%
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Accuracy
              </Typography>
            </Grid>
          </Grid>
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
                User Control
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Always require user approval before executing tasks. Provide clear start/stop controls 
                and the ability to undo completed tasks.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Progress Transparency
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Show real-time progress with percentage indicators and status updates. Let users 
                see what the AI is doing at each step.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Task Suggestions
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Present AI-detected opportunities as suggestions, not commands. Explain why each 
                task is beneficial and let users decide which to execute.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}