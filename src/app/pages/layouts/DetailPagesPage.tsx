import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Chip,
  Avatar,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { Person, Email, Phone, LocationOn, CalendarToday } from '@mui/icons-material';

export function DetailPagesPage() {
  const theme = useTheme();

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Detail Page Layouts
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Layouts for displaying detailed information with clear hierarchy and organization.
        </Typography>
      </Box>

      {/* Profile Detail Layout */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Profile Detail Layout
        </Typography>
        <Grid container spacing={3}>
          {/* Header Section */}
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
                  <Avatar
                    sx={{
                      width: 120,
                      height: 120,
                      bgcolor: theme.palette.primary.main,
                      fontSize: 48,
                    }}
                  >
                    <Person sx={{ fontSize: 64 }} />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                          Jane Cooper
                        </Typography>
                        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
                          Senior Product Designer
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          <Chip label="Design" size="small" color="primary" />
                          <Chip label="UX Research" size="small" variant="outlined" />
                          <Chip label="Prototyping" size="small" variant="outlined" />
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button variant="outlined">Message</Button>
                        <Button variant="contained">Follow</Button>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Content Section */}
          <Grid item xs={12} md={8}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  About
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
                  Experienced product designer with a passion for creating intuitive and beautiful
                  user experiences. Specializing in design systems, user research, and prototyping.
                </Typography>
                <Divider sx={{ my: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Experience
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Senior Product Designer
                    </Typography>
                    <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                      Tech Company · 2020 - Present
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Product Designer
                    </Typography>
                    <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                      Design Studio · 2018 - 2020
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Projects
                </Typography>
                <Grid container spacing={2}>
                  {[1, 2, 3].map((item) => (
                    <Grid item xs={12} sm={6} key={item}>
                      <Box
                        sx={{
                          height: 120,
                          bgcolor: theme.palette.grey[100],
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 1,
                        }}
                      >
                        <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                          Project {item}
                        </Typography>
                      </Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Project Title {item}
                      </Typography>
                      <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
                        Design System
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Contact Information
                </Typography>
                <List>
                  <ListItem sx={{ px: 0 }}>
                    <Email sx={{ mr: 2, color: theme.palette.text.secondary }} fontSize="small" />
                    <ListItemText
                      primary="Email"
                      secondary="jane.cooper@example.com"
                      primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                      secondaryTypographyProps={{ variant: 'body2', color: 'text.primary' }}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <Phone sx={{ mr: 2, color: theme.palette.text.secondary }} fontSize="small" />
                    <ListItemText
                      primary="Phone"
                      secondary="(555) 123-4567"
                      primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                      secondaryTypographyProps={{ variant: 'body2', color: 'text.primary' }}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <LocationOn sx={{ mr: 2, color: theme.palette.text.secondary }} fontSize="small" />
                    <ListItemText
                      primary="Location"
                      secondary="San Francisco, CA"
                      primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                      secondaryTypographyProps={{ variant: 'body2', color: 'text.primary' }}
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0 }}>
                    <CalendarToday sx={{ mr: 2, color: theme.palette.text.secondary }} fontSize="small" />
                    <ListItemText
                      primary="Joined"
                      secondary="January 2020"
                      primaryTypographyProps={{ variant: 'caption', color: 'text.secondary' }}
                      secondaryTypographyProps={{ variant: 'body2', color: 'text.primary' }}
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Skills
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  <Chip label="Figma" size="small" />
                  <Chip label="Sketch" size="small" />
                  <Chip label="Prototyping" size="small" />
                  <Chip label="User Research" size="small" />
                  <Chip label="Design Systems" size="small" />
                  <Chip label="Wireframing" size="small" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
