// Design tokens following 8pt grid system and Material Design principles

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
  '4xl': 64,
  '5xl': 80,
} as const;

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const elevation = {
  0: 'none',
  1: '0px 2px 4px rgba(0, 0, 0, 0.05)',
  2: '0px 4px 8px rgba(0, 0, 0, 0.08)',
  3: '0px 8px 16px rgba(0, 0, 0, 0.12)',
  4: '0px 12px 24px rgba(0, 0, 0, 0.15)',
  5: '0px 16px 32px rgba(0, 0, 0, 0.18)',
} as const;

export const opacity = {
  disabled: 0.38,
  hover: 0.04,
  focus: 0.12,
  selected: 0.08,
  activated: 0.12,
} as const;

// Component dimensions following 8pt grid
export const dimensions = {
  icon: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 32,
    xl: 40,
    '2xl': 48,
    '3xl': 56,
    '4xl': 64,
  },
  avatar: {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 56,
    '2xl': 64,
  },
  button: {
    height: {
      sm: 32,
      md: 40,
      lg: 48,
    },
  },
  input: {
    height: {
      sm: 32,
      md: 40,
      lg: 48,
    },
  },
  swatch: {
    height: 80,
  },
  chat: {
    messageArea: 500,
  },
  sidebar: {
    width: 280,
    iconMinWidth: 40,
    iconMinWidthNested: 36,
  },
  searchBar: {
    maxWidth: 600,
  },
  content: {
    maxWidth: 800,
  },
  progress: {
    height: {
      sm: 4,
      md: 6,
      lg: 8,
    },
  },
} as const;

// Color palette
export const lightPalette = {
  primary: {
    main: '#1976d2',
    light: '#42a5f5',
    dark: '#1565c0',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#9c27b0',
    light: '#ba68c8',
    dark: '#7b1fa2',
    contrastText: '#ffffff',
  },
  error: {
    main: '#d32f2f',
    light: '#ef5350',
    dark: '#c62828',
    contrastText: '#ffffff',
  },
  warning: {
    main: '#ed6c02',
    light: '#ff9800',
    dark: '#e65100',
    contrastText: '#ffffff',
  },
  info: {
    main: '#0288d1',
    light: '#03a9f4',
    dark: '#01579b',
    contrastText: '#ffffff',
  },
  success: {
    main: '#2e7d32',
    light: '#4caf50',
    dark: '#1b5e20',
    contrastText: '#ffffff',
  },
  grey: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  background: {
    default: '#fafafa',
    paper: '#ffffff',
  },
  text: {
    primary: 'rgba(0, 0, 0, 0.87)',
    secondary: 'rgba(0, 0, 0, 0.6)',
    disabled: 'rgba(0, 0, 0, 0.38)',
  },
  divider: 'rgba(0, 0, 0, 0.12)',
  ai: {
    primary: '#7c3aed',
    light: '#a78bfa',
    dark: '#5b21b6',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
};

export const darkPalette = {
  primary: {
    main: '#90caf9',
    light: '#e3f2fd',
    dark: '#42a5f5',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  secondary: {
    main: '#ce93d8',
    light: '#f3e5f5',
    dark: '#ab47bc',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  error: {
    main: '#f44336',
    light: '#e57373',
    dark: '#d32f2f',
    contrastText: '#ffffff',
  },
  warning: {
    main: '#ffa726',
    light: '#ffb74d',
    dark: '#f57c00',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  info: {
    main: '#29b6f6',
    light: '#4fc3f7',
    dark: '#0288d1',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  success: {
    main: '#66bb6a',
    light: '#81c784',
    dark: '#388e3c',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  grey: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  background: {
    default: '#121212',
    paper: '#1e1e1e',
  },
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.7)',
    disabled: 'rgba(255, 255, 255, 0.5)',
  },
  divider: 'rgba(255, 255, 255, 0.12)',
  ai: {
    primary: '#a78bfa',
    light: '#c4b5fd',
    dark: '#7c3aed',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
};

// Typography scale
export const typography = {
  fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontSize: '96px',
    fontWeight: 300,
    lineHeight: 1.167,
    letterSpacing: '-1.5px',
  },
  h2: {
    fontSize: '60px',
    fontWeight: 300,
    lineHeight: 1.2,
    letterSpacing: '-0.5px',
  },
  h3: {
    fontSize: '48px',
    fontWeight: 400,
    lineHeight: 1.167,
    letterSpacing: '0px',
  },
  h4: {
    fontSize: '34px',
    fontWeight: 400,
    lineHeight: 1.235,
    letterSpacing: '0.25px',
  },
  h5: {
    fontSize: '24px',
    fontWeight: 400,
    lineHeight: 1.334,
    letterSpacing: '0px',
  },
  h6: {
    fontSize: '20px',
    fontWeight: 500,
    lineHeight: 1.6,
    letterSpacing: '0.15px',
  },
  body1: {
    fontSize: '16px',
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: '0.15px',
  },
  body2: {
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: 1.43,
    letterSpacing: '0.15px',
  },
  caption: {
    fontSize: '12px',
    fontWeight: 400,
    lineHeight: 1.66,
    letterSpacing: '0.4px',
  },
  overline: {
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: 2.66,
    letterSpacing: '1px',
    textTransform: 'uppercase' as const,
  },
  button: {
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: 1.75,
    letterSpacing: '0.4px',
    textTransform: 'uppercase' as const,
  },
};

export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920,
};