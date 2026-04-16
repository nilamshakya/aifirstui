import { createTheme, ThemeOptions } from '@mui/material/styles';
import {
  spacing,
  borderRadius,
  lightPalette,
  darkPalette,
  typography,
  breakpoints,
} from './tokens';

const commonTheme: ThemeOptions = {
  spacing: 8, // Base 8pt grid
  shape: {
    borderRadius: borderRadius.md,
  },
  typography: {
    fontFamily: typography.fontFamily,
    h1: typography.h1,
    h2: typography.h2,
    h3: typography.h3,
    h4: typography.h4,
    h5: typography.h5,
    h6: typography.h6,
    body1: typography.body1,
    body2: typography.body2,
    caption: typography.caption,
    overline: typography.overline,
    button: typography.button,
  },
  breakpoints: {
    values: breakpoints,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: borderRadius.md,
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: borderRadius.lg,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: borderRadius.md,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: borderRadius.md,
        },
      },
    },
  },
};

export const lightTheme = createTheme({
  ...commonTheme,
  palette: {
    mode: 'light',
    ...lightPalette,
  },
});

export const darkTheme = createTheme({
  ...commonTheme,
  palette: {
    mode: 'dark',
    ...darkPalette,
  },
});

// Augment the Theme interface to include custom tokens
declare module '@mui/material/styles' {
  interface Palette {
    ai: {
      primary: string;
      light: string;
      dark: string;
      gradient: string;
    };
  }
  interface PaletteOptions {
    ai?: {
      primary: string;
      light: string;
      dark: string;
      gradient: string;
    };
  }
}
