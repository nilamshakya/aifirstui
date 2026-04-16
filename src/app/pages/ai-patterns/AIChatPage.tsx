import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  TextField,
  IconButton,
  Avatar,
  Paper,
  Chip,
  Button,
} from '@mui/material';
import { Send, Person, SmartToy, ThumbUp, ThumbDown, ContentCopy } from '@mui/icons-material';
import { useState } from 'react';
import { dimensions } from '../../theme/tokens';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

export function AIChatPage() {
  const theme = useTheme();
  const [messages] = useState<Message[]>([
    {
      id: 1,
      text: 'Hello! How can I help you today?',
      sender: 'ai',
      timestamp: '10:30 AM',
    },
    {
      id: 2,
      text: 'I need help designing a new dashboard layout.',
      sender: 'user',
      timestamp: '10:31 AM',
    },
    {
      id: 3,
      text: 'I\'d be happy to help with that! Here are some suggestions for an effective dashboard layout:\n\n1. Use a clear visual hierarchy\n2. Group related metrics together\n3. Include data visualization like charts\n4. Make it responsive for all screen sizes\n\nWould you like me to provide a specific template?',
      sender: 'ai',
      timestamp: '10:31 AM',
    },
  ]);

  return (
    <Box>
      <Box sx={{ mb: theme.spacing(4) }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: theme.spacing(2) }}>
          AI Chat Interface
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: theme.spacing(2) }}>
          Conversational UI pattern for AI assistants with message threading, 
          feedback mechanisms, and action buttons.
        </Typography>
        <Box sx={{ display: 'flex', gap: theme.spacing(1), flexWrap: 'wrap' }}>
          <Chip label="Conversational UI" size="small" sx={{ bgcolor: theme.palette.ai.primary, color: 'white' }} />
          <Chip label="Human + AI" size="small" variant="outlined" />
          <Chip label="Real-time Interaction" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Chat Interface Demo */}
      <Card sx={{ mb: theme.spacing(4) }}>
        <CardContent sx={{ p: 0 }}>
          {/* Chat Messages */}
          <Box 
            sx={{ 
              p: theme.spacing(3), 
              height: dimensions.chat.messageArea, 
              overflowY: 'auto', 
              bgcolor: theme.palette.mode === 'light' ? theme.palette.grey[50] : theme.palette.background.default,
            }}
          >
            {messages.map((message) => (
              <Box
                key={message.id}
                sx={{
                  display: 'flex',
                  gap: theme.spacing(2),
                  mb: theme.spacing(3),
                  flexDirection: message.sender === 'user' ? 'row-reverse' : 'row',
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: message.sender === 'ai'
                      ? theme.palette.ai.primary
                      : theme.palette.primary.main,
                    width: dimensions.avatar.md,
                    height: dimensions.avatar.md,
                  }}
                >
                  {message.sender === 'ai' ? <SmartToy /> : <Person />}
                </Avatar>
                <Box sx={{ flexGrow: 1, maxWidth: '70%' }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: theme.spacing(2),
                      bgcolor: message.sender === 'ai'
                        ? theme.palette.background.paper
                        : theme.palette.primary.main,
                      color: message.sender === 'ai'
                        ? theme.palette.text.primary
                        : theme.palette.primary.contrastText,
                      borderRadius: theme.spacing(2),
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                      {message.text}
                    </Typography>
                  </Paper>
                  <Box sx={{ display: 'flex', gap: theme.spacing(1), mt: theme.spacing(1), alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                      {message.timestamp}
                    </Typography>
                    {message.sender === 'ai' && (
                      <Box sx={{ display: 'flex', gap: theme.spacing(0.5) }}>
                        <IconButton size="small">
                          <ThumbUp sx={{ fontSize: dimensions.icon.sm }} />
                        </IconButton>
                        <IconButton size="small">
                          <ThumbDown sx={{ fontSize: dimensions.icon.sm }} />
                        </IconButton>
                        <IconButton size="small">
                          <ContentCopy sx={{ fontSize: dimensions.icon.sm }} />
                        </IconButton>
                      </Box>
                    )}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          {/* Input Area */}
          <Box 
            sx={{ 
              p: theme.spacing(2), 
              borderTop: `1px solid ${theme.palette.divider}`, 
              bgcolor: theme.palette.background.paper 
            }}
          >
            <Box sx={{ display: 'flex', gap: theme.spacing(1), alignItems: 'flex-end' }}>
              <TextField
                fullWidth
                multiline
                maxRows={4}
                placeholder="Type your message..."
                variant="outlined"
                size="small"
              />
              <IconButton 
                color="primary" 
                sx={{ 
                  bgcolor: theme.palette.primary.main, 
                  color: theme.palette.primary.contrastText,
                  '&:hover': {
                    bgcolor: theme.palette.primary.dark,
                  }
                }}
              >
                <Send />
              </IconButton>
            </Box>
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
                Visual Hierarchy
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Clearly distinguish between user and AI messages using avatars, alignment, and color coding.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Feedback Mechanisms
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Include thumbs up/down buttons for user feedback on AI responses, enabling continuous improvement.
              </Typography>
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: theme.spacing(0.5) }}>
                Action Buttons
              </Typography>
              <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                Provide quick actions like copy, regenerate, or expand on AI-generated content.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}