import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Badge,
} from '@mui/material';
import { Person, Work, School } from '@mui/icons-material';

export function DataDisplayPage() {
  const theme = useTheme();

  const tableData = [
    { id: 1, name: 'Alice Johnson', role: 'Designer', status: 'Active' },
    { id: 2, name: 'Bob Smith', role: 'Developer', status: 'Active' },
    { id: 3, name: 'Carol White', role: 'Manager', status: 'Inactive' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Data Display Components
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
          Components for displaying structured data including tables, lists, and cards.
        </Typography>
      </Box>

      {/* Tables */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Tables
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.role}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      size="small"
                      color={row.status === 'Active' ? 'success' : 'default'}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Lists */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Lists
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  List with Avatars
                </Typography>
                <List>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
                        <Person />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary="Alice Johnson" secondary="Product Designer" />
                  </ListItem>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: theme.palette.secondary.main }}>
                        <Work />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary="Bob Smith" secondary="Developer" />
                  </ListItem>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: theme.palette.success.main }}>
                        <School />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText primary="Carol White" secondary="Manager" />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Simple List
                </Typography>
                <List>
                  <ListItem>
                    <ListItemText primary="Item One" secondary="Description for item one" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Item Two" secondary="Description for item two" />
                  </ListItem>
                  <ListItem>
                    <ListItemText primary="Item Three" secondary="Description for item three" />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Cards & Chips */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Cards & Chips
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Card Title
                </Typography>
                <Typography variant="body2" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
                  This is a basic card with title and description content.
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="Tag 1" size="small" />
                  <Chip label="Tag 2" size="small" variant="outlined" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Badges
                </Typography>
                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Badge badgeContent={4} color="primary">
                    <Person />
                  </Badge>
                  <Badge badgeContent={10} color="secondary">
                    <Work />
                  </Badge>
                  <Badge badgeContent={99} color="error">
                    <School />
                  </Badge>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                  Chip Variants
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  <Chip label="Default" />
                  <Chip label="Primary" color="primary" />
                  <Chip label="Secondary" color="secondary" />
                  <Chip label="Outlined" variant="outlined" />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
