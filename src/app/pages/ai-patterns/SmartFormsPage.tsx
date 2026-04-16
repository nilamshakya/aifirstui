import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  TextField,
  Grid,
  Chip,
  Button,
  Paper,
  MenuItem,
  FormControlLabel,
  Switch,
} from '@mui/material';
import { AutoAwesome, Lightbulb, Psychology } from '@mui/icons-material';
import { dimensions } from '../../theme/tokens';

export function SmartFormsPage() {
  const theme = useTheme();

  return (
    <Box>
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: theme.spacing(2) }}>
          Smart Forms
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Forms enhanced with AI-powered suggestions, auto-completion, and contextual help 
          to improve user experience and data quality.
        </Typography>
        <Box sx={{ display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap' }}>
          <Chip label="AI-Assisted" size="small" sx={{ bgcolor: theme.palette.ai.primary, color: 'white' }} />
          <Chip label="Smart Suggestions" size="small" variant="outlined" />
          <Chip label="Enhanced UX" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Smart Form Demo */}
      <Card sx={{ mb: theme.spacing(4) }}>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: theme.spacing(3) }}>
            Project Creation Form (AI-Enhanced)
          </Typography>
          <Grid container spacing={3}>
            {/* Project Name with AI Suggestion */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Project Name"
                variant="outlined"
                placeholder="Enter project name..."
              />
              <Paper
                sx={{
                  mt: theme.spacing(1),
                  p: theme.spacing(1.5),
                  bgcolor: `${theme.palette.ai.primary}08`,
                  border: `1px dashed ${theme.palette.ai.primary}`,
                  borderRadius: theme.spacing(1),
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: theme.spacing(1) }}>
                  <AutoAwesome sx={{ fontSize: dimensions.icon.xs, color: theme.palette.ai.primary }} />
                  <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                    AI Suggestion: "Design System Modernization" based on your recent projects
                  </Typography>
                  <Button size="small" variant="text" sx={{ ml: 'auto' }}>
                    Use
                  </Button>
                </Box>
              </Paper>
            </Grid>

            {/* Description with AI Help */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Project Description"
                variant="outlined"
                placeholder="Describe your project..."
              />
              <Box sx={{ mt: theme.spacing(1), display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap' }}>
                <Chip
                  icon={<Lightbulb sx={{ fontSize: `${dimensions.icon.xs}px !important` }} />}
                  label="Improve with AI"
                  size="small"
                  onClick={() => {}}
                  sx={{ bgcolor: `${theme.palette.ai.primary}15`, color: theme.palette.ai.primary }}
                />
                <Chip
                  icon={<Psychology sx={{ fontSize: `${dimensions.icon.xs}px !important` }} />}
                  label="Generate description"
                  size="small"
                  onClick={() => {}}
                  variant="outlined"
                />
              </Box>
            </Grid>

            {/* Category with AI Suggestion */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Category"
                defaultValue=""
                variant="outlined"
              >
                <MenuItem value="design">Design</MenuItem>
                <MenuItem value="development">Development</MenuItem>
                <MenuItem value="research">Research</MenuItem>
                <MenuItem value="marketing">Marketing</MenuItem>
              </TextField>
            </Grid>

            {/* Priority */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Priority"
                defaultValue="medium"
                variant="outlined"
              >
                <MenuItem value="low">Low</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="high">High</MenuItem>
              </TextField>
            </Grid>

            {/* AI Settings */}
            <Grid item xs={12}>
              <Paper sx={{ p: theme.spacing(2), bgcolor: theme.palette.grey[50] }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(2) }}>
                  AI Assistance Settings
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: theme.spacing(1) }}>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Enable smart suggestions"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Auto-complete based on context"
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label="Validate data with AI"
                  />
                </Box>
              </Paper>
            </Grid>

            {/* Form Actions */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: theme.spacing(2), justifyContent: 'flex-end' }}>
                <Button variant="outlined">
                  Cancel
                </Button>
                <Button variant="contained" color="primary">
                  Create Project
                </Button>
              </Box>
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
                Contextual Suggestions
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Provide AI suggestions based on user context, previous entries, and related data. 
                Make suggestions visible but non-intrusive.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                User Control
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Always allow users to accept, modify, or dismiss AI suggestions. Never automatically 
                apply suggestions without user confirmation.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Progressive Enhancement
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Forms should work perfectly without AI assistance. AI features should enhance, 
                not replace, core functionality.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}