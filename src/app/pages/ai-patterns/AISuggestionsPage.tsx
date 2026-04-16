import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  TextField,
  Chip,
  Paper,
  IconButton,
  Button,
} from '@mui/material';
import { AutoAwesome, Close, Add } from '@mui/icons-material';

export function AISuggestionsPage() {
  const theme = useTheme();

  const suggestions = [
    'Improve accessibility',
    'Add dark mode support',
    'Optimize for mobile',
    'Include error handling',
  ];

  const inlineSuggestions = [
    'Complete profile information',
    'Add a professional photo',
    'Verify your email address',
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          AI Suggestions Panel
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Context-aware suggestions that help users improve their work with AI-generated recommendations.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Context-Aware" size="small" sx={{ bgcolor: theme.palette.ai.primary, color: 'white' }} />
          <Chip label="Inline Hints" size="small" variant="outlined" />
          <Chip label="Progressive Enhancement" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Suggestion Chips */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Suggestion Chips
        </Typography>
        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
              Quick action suggestions that users can apply with a single click.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {suggestions.map((suggestion, index) => (
                <Chip
                  key={index}
                  icon={<AutoAwesome sx={{ color: theme.palette.ai.primary }} />}
                  label={suggestion}
                  onClick={() => {}}
                  sx={{
                    borderColor: theme.palette.ai.primary,
                    '&:hover': {
                      bgcolor: `${theme.palette.ai.primary}10`,
                    },
                  }}
                  variant="outlined"
                />
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Inline Suggestions */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Inline Suggestions
        </Typography>
        <Card>
          <CardContent>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 3 }}>
              AI suggestions that appear inline with content as the user types or interacts.
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Start typing..."
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <Paper
              sx={{
                p: 2,
                bgcolor: `${theme.palette.ai.primary}08`,
                border: `1px solid ${theme.palette.ai.primary}40`,
                borderRadius: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <AutoAwesome sx={{ color: theme.palette.ai.primary, fontSize: 20, mt: 0.5 }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    AI Suggestion
                  </Typography>
                  <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 1.5 }}>
                    Consider adding more specific details about the project timeline and deliverables.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" variant="contained" sx={{ bgcolor: theme.palette.ai.primary }}>
                      Apply
                    </Button>
                    <Button size="small" variant="outlined">
                      Dismiss
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </CardContent>
        </Card>
      </Box>

      {/* Suggestion Panel */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Suggestion Panel
        </Typography>
        <Card>
          <CardContent>
            <Box
              sx={{
                p: 2,
                bgcolor: theme.palette.ai.primary,
                color: 'white',
                borderRadius: 2,
                mb: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AutoAwesome />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    AI Recommendations
                  </Typography>
                </Box>
                <IconButton size="small" sx={{ color: 'white' }}>
                  <Close fontSize="small" />
                </IconButton>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Based on your current work, here are some suggestions to enhance your project:
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {inlineSuggestions.map((suggestion, index) => (
                <Paper
                  key={index}
                  sx={{
                    p: 2,
                    border: `1px solid ${theme.palette.divider}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2">{suggestion}</Typography>
                  </Box>
                  <IconButton
                    size="small"
                    sx={{
                      bgcolor: theme.palette.ai.primary,
                      color: 'white',
                      '&:hover': { bgcolor: theme.palette.ai.dark },
                    }}
                  >
                    <Add fontSize="small" />
                  </IconButton>
                </Paper>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Design Patterns */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Design Patterns
        </Typography>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  1. Non-Intrusive Presentation
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Suggestions should be clearly visible but not block the main content. Use subtle backgrounds
                  and the AI purple accent color to distinguish AI-generated suggestions.
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  2. Easy Dismissal
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Always provide a way to dismiss suggestions. Users should feel in control and not
                  overwhelmed by AI recommendations.
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  3. Actionable Content
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                  Include clear call-to-action buttons like "Apply" or "Add" to make it easy for users
                  to act on suggestions immediately.
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
