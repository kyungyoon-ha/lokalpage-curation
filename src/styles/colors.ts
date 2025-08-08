// Primary Colors
export const PRIMARY = {
  main: '#1976d2',
  light: '#42a5f5',
  dark: '#1565c0',
  contrastText: '#ffffff',
}

// Secondary Colors
export const SECONDARY = {
  main: '#dc004e',
  light: '#ff5983',
  dark: '#9a0036',
  contrastText: '#ffffff',
}

// Success Colors
export const SUCCESS = {
  main: '#2e7d32',
  light: '#4caf50',
  dark: '#1b5e20',
  contrastText: '#ffffff',
}

// Warning Colors
export const WARNING = {
  main: '#ed6c02',
  light: '#ff9800',
  dark: '#e65100',
  contrastText: '#ffffff',
}

// Error Colors
export const ERROR = {
  main: '#d32f2f',
  light: '#ef5350',
  dark: '#c62828',
  contrastText: '#ffffff',
}

// Info Colors
export const INFO = {
  main: '#0288d1',
  light: '#03a9f4',
  dark: '#01579b',
  contrastText: '#ffffff',
}

// Neutral Colors
export const NEUTRAL = {
  white: '#ffffff',
  black: '#000000',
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
}

// Background Colors
export const BACKGROUND = {
  default: '#ffffff',
  paper: '#fafafa',
  primary: '#f0f8ff',
  secondary: '#f5f5f5',
  success: '#f1f8e9',
  warning: '#fff8e1',
  error: '#ffebee',
  info: '#e3f2fd',
}

// Text Colors
export const TEXT = {
  primary: '#212121',
  secondary: '#757575',
  disabled: '#bdbdbd',
  hint: '#9e9e9e',
  white: '#ffffff',
  black: '#000000',
}

// Border Colors
export const BORDER = {
  light: '#e0e0e0',
  medium: '#bdbdbd',
  dark: '#757575',
  primary: PRIMARY.main,
  secondary: SECONDARY.main,
  success: SUCCESS.main,
  warning: WARNING.main,
  error: ERROR.main,
  info: INFO.main,
}

// Shadow Colors
export const SHADOW = {
  light: 'rgba(0, 0, 0, 0.1)',
  medium: 'rgba(0, 0, 0, 0.2)',
  dark: 'rgba(0, 0, 0, 0.3)',
}

// Status Colors
export const STATUS = {
  active: SUCCESS.main,
  inactive: NEUTRAL.grey[500],
  pending: WARNING.main,
  draft: NEUTRAL.grey[400],
  deleted: ERROR.main,
}

// Theme Colors (for specific use cases)
export const THEME = {
  // Curation specific colors
  curation: {
    primary: '#059669', // Green theme for curation
    light: '#f0f9ff',
    dark: '#047857',
    background: '#f0f9ff',
    border: '#059669',
  },

  // Schedule specific colors
  schedule: {
    main: '#1976d2', // Blue theme for schedules
    sub: '#e3f2fd', // Light blue for sub schedules
    overlap: '#ef5350', // Red for overlapping schedules
    background: '#f0f8ff',
  },

  // Package specific colors
  package: {
    primary: '#7c3aed', // Purple theme for packages
    light: '#f3f4f6',
    dark: '#5b21b6',
    background: '#faf5ff',
  },

  // Coupon specific colors
  coupon: {
    primary: '#f59e0b', // Amber theme for coupons
    light: '#fffbeb',
    dark: '#d97706',
    background: '#fffbeb',
  },
}

// Export all colors as a single object for easy access
export const COLORS = {
  PRIMARY,
  SECONDARY,
  SUCCESS,
  WARNING,
  ERROR,
  INFO,
  NEUTRAL,
  BACKGROUND,
  TEXT,
  BORDER,
  SHADOW,
  STATUS,
  THEME,
}

export default COLORS
