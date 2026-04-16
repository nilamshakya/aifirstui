import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Typography,
  Toolbar,
  useTheme,
} from '@mui/material';
import {
  Home,
  Palette,
  TextFields,
  SpaceBar,
  InsertEmoticon,
  Input,
  Navigation as NavigationIcon,
  TableChart,
  Feedback as FeedbackIcon,
  Psychology,
  Chat,
  Lightbulb,
  AutoAwesome,
  Assignment,
  SmartToy,
  Dashboard,
  Description,
  Article,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { dimensions, spacing } from '../theme/tokens';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path?: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { label: 'Overview', icon: <Home />, path: '/' },
  {
    label: 'Foundations',
    icon: <Palette />,
    children: [
      { label: 'Colors', icon: <Palette />, path: '/foundations/colors' },
      { label: 'Typography', icon: <TextFields />, path: '/foundations/typography' },
      { label: 'Spacing', icon: <SpaceBar />, path: '/foundations/spacing' },
      { label: 'Icons', icon: <InsertEmoticon />, path: '/foundations/icons' },
    ],
  },
  {
    label: 'Components',
    icon: <Dashboard />,
    children: [
      { label: 'Inputs', icon: <Input />, path: '/components/inputs' },
      { label: 'Navigation', icon: <NavigationIcon />, path: '/components/navigation' },
      { label: 'Data Display', icon: <TableChart />, path: '/components/data-display' },
      { label: 'Feedback', icon: <FeedbackIcon />, path: '/components/feedback' },
    ],
  },
  {
    label: 'AI Patterns',
    icon: <Psychology />,
    children: [
      { label: 'AI Chat Interface', icon: <Chat />, path: '/ai-patterns/chat-interface' },
      { label: 'AI Suggestions Panel', icon: <Lightbulb />, path: '/ai-patterns/suggestions' },
      { label: 'Smart Forms', icon: <AutoAwesome />, path: '/ai-patterns/smart-forms' },
      { label: 'Recommendation Cards', icon: <Assignment />, path: '/ai-patterns/recommendation-cards' },
      { label: 'AI Task Assistant', icon: <SmartToy />, path: '/ai-patterns/task-assistant' },
    ],
  },
  {
    label: 'Layout Blocks',
    icon: <Description />,
    children: [
      { label: 'Dashboard Layouts', icon: <Dashboard />, path: '/layouts/dashboards' },
      { label: 'Forms', icon: <Article />, path: '/layouts/forms' },
      { label: 'Detail Pages', icon: <Description />, path: '/layouts/detail-pages' },
    ],
  },
];

interface SidebarProps {
  onItemClick?: () => void;
}

export function Sidebar({ onItemClick }: SidebarProps) {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    Foundations: true,
    Components: true,
    'AI Patterns': true,
    'Layout Blocks': true,
  });

  const handleToggleSection = (label: string) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    onItemClick?.();
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <Box sx={{ overflow: 'auto', height: '100%' }}>
      <Toolbar>
        <Typography variant="overline" sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>
          Navigation
        </Typography>
      </Toolbar>
      <List>
        {navItems.map((item) => (
          <Box key={item.label}>
            {item.children ? (
              <>
                <ListItemButton
                  onClick={() => handleToggleSection(item.label)}
                  sx={{
                    py: theme.spacing(1.5),
                    px: theme.spacing(2),
                    my: theme.spacing(0.5),
                  }}
                >
                  <ListItemIcon sx={{ minWidth: dimensions.sidebar.iconMinWidth, color: theme.palette.text.secondary }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      variant: 'body2',
                      fontWeight: 500,
                    }}
                  />
                  {openSections[item.label] ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
                <Collapse in={openSections[item.label]} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.children.map((child) => (
                      <ListItemButton
                        key={child.label}
                        onClick={() => child.path && handleNavigate(child.path)}
                        selected={child.path ? isActive(child.path) : false}
                        sx={{
                          pl: theme.spacing(4),
                          py: theme.spacing(1),
                          my: theme.spacing(0.25),
                          borderRadius: theme.spacing(2),
                          mx: theme.spacing(1),
                          '&.Mui-selected': {
                            backgroundColor: theme.palette.primary.main,
                            color: theme.palette.primary.contrastText,
                            '&:hover': {
                              backgroundColor: theme.palette.primary.dark,
                            },
                            '& .MuiListItemIcon-root': {
                              color: theme.palette.primary.contrastText,
                            },
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: dimensions.sidebar.iconMinWidthNested, color: theme.palette.text.secondary }}>
                          {child.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={child.label}
                          primaryTypographyProps={{
                            variant: 'body2',
                            fontWeight: child.path && isActive(child.path) ? 600 : 400,
                          }}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </>
            ) : (
              <ListItemButton
                onClick={() => item.path && handleNavigate(item.path)}
                selected={item.path ? isActive(item.path) : false}
                sx={{
                  py: theme.spacing(1.5),
                  px: theme.spacing(2),
                  my: theme.spacing(0.5),
                  borderRadius: theme.spacing(2),
                  mx: theme.spacing(1),
                  '&.Mui-selected': {
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                    '&:hover': {
                      backgroundColor: theme.palette.primary.dark,
                    },
                    '& .MuiListItemIcon-root': {
                      color: theme.palette.primary.contrastText,
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: dimensions.sidebar.iconMinWidth, color: theme.palette.text.secondary }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    variant: 'body2',
                    fontWeight: item.path && isActive(item.path) ? 600 : 500,
                  }}
                />
              </ListItemButton>
            )}
          </Box>
        ))}
      </List>
    </Box>
  );
}