import { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  useTheme,
  useMediaQuery,
  InputBase,
  alpha,
  Avatar,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  LightMode,
  DarkMode,
  Person,
} from '@mui/icons-material';
import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { useThemeContext } from '../context/ThemeContext';
import { dimensions } from '../theme/tokens';

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { mode, toggleTheme } = useThemeContext();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Top AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: theme.zIndex.drawer + 1,
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          boxShadow: `0 1px 3px ${alpha(theme.palette.common.black, 0.12)}`,
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: theme.spacing(2) }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 600 }}>
            Design System
          </Typography>
          
          {/* Search */}
          <Box
            sx={{
              position: 'relative',
              borderRadius: theme.spacing(2),
              backgroundColor: alpha(theme.palette.common.black, 0.05),
              '&:hover': {
                backgroundColor: alpha(theme.palette.common.black, 0.08),
              },
              ml: theme.spacing(4),
              mr: theme.spacing(2),
              width: 'auto',
              flexGrow: 1,
              maxWidth: dimensions.searchBar.maxWidth,
              display: { xs: 'none', sm: 'block' },
            }}
          >
            <Box
              sx={{
                padding: theme.spacing(0, 2),
                height: '100%',
                position: 'absolute',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SearchIcon sx={{ color: theme.palette.text.secondary }} />
            </Box>
            <InputBase
              placeholder="Search components..."
              sx={{
                color: 'inherit',
                width: '100%',
                '& .MuiInputBase-input': {
                  padding: theme.spacing(1, 1, 1, 0),
                  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
                },
              }}
            />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Theme Toggle */}
          <IconButton 
            onClick={toggleTheme} 
            color="inherit" 
            sx={{ mr: theme.spacing(1) }}
          >
            {mode === 'dark' ? <LightMode /> : <DarkMode />}
          </IconButton>

          {/* User Avatar */}
          <IconButton color="inherit">
            <Avatar 
              sx={{ 
                width: dimensions.avatar.sm, 
                height: dimensions.avatar.sm, 
                bgcolor: theme.palette.primary.main 
              }}
            >
              <Person sx={{ fontSize: dimensions.icon.sm }} />
            </Avatar>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{ width: { md: dimensions.sidebar.width }, flexShrink: { md: 0 } }}
      >
        {/* Mobile Drawer */}
        {isMobile && (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, // Better mobile performance
            }}
            sx={{
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: dimensions.sidebar.width,
                border: 'none',
              },
            }}
          >
            <Sidebar onItemClick={() => setMobileOpen(false)} />
          </Drawer>
        )}

        {/* Desktop Drawer */}
        {!isMobile && (
          <Drawer
            variant="permanent"
            sx={{
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: dimensions.sidebar.width,
                border: 'none',
                borderRight: `1px solid ${theme.palette.divider}`,
              },
            }}
            open
          >
            <Sidebar />
          </Drawer>
        )}
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: theme.spacing(2), sm: theme.spacing(3) },
          width: { md: `calc(100% - ${dimensions.sidebar.width}px)` },
          backgroundColor: theme.palette.background.default,
          minHeight: '100vh',
        }}
      >
        <Toolbar /> {/* Spacer for fixed AppBar */}
        <Outlet />
      </Box>
    </Box>
  );
}