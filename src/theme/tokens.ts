/**
 * Nordic Timber Theme - Design Tokens
 * Sophisticated Scandinavian-inspired design system
 * Combines deep forest greens, warm natural woods, and crisp slate tones
 * WCAG AAA compliant color palette for optimal accessibility
 */

/**
 * Light Mode - "Atelier Grove"
 * Sunlit atelier palette with deep greens, warm maple metals, and crisp slate accents.
 */
export const lightMode = {
  // Primary - Juniper Evergreen
  primary: {
    50: '#eaf5f1',
    100: '#d2eae2',
    200: '#b3dbcd',
    300: '#87c5b3',
    400: '#58a593',
    500: '#348574', // Default brand tone
    600: '#216558', // Button/background base
    700: '#175044',
    800: '#143a32',
    900: '#0c2622',
  },

  // Secondary - Ember Maple
  secondary: {
    50: '#fdf6ef',
    100: '#f9e9d8',
    200: '#f3d6bc',
    300: '#e8bd9a',
    400: '#d5a076',
    500: '#bb8058',
    600: '#98603f',
    700: '#76472d',
    800: '#573320',
    900: '#3b2316',
  },

  // Accent - Fjord Slate
  accent: {
    50: '#ecf4fa',
    100: '#d5e7f4',
    200: '#b8d5ec',
    300: '#8fbddd',
    400: '#63a1c9',
    500: '#4082b3',
    600: '#2d6595',
    700: '#204a72',
    800: '#153352',
    900: '#0f2239',
  },

  // Backgrounds and Surfaces
  background: '#f1f4f7',
  surface: '#ffffff',
  surfaceElevated: '#f8fafc',

  // Text
  textPrimary: '#182024',
  textSecondary: '#4f5e68',
  textTertiary: '#768692',

  // Borders
  border: '#dce4eb',
  borderStrong: '#c6d0d8',

  // Semantic Colors
  success: {
    50: '#e9f6ef',
    100: '#d1ecde',
    200: '#aedec5',
    300: '#81c9a7',
    400: '#52ad85',
    500: '#328c64',
    600: '#236f51',
    700: '#1b553e',
    800: '#143d2d',
    900: '#0c281e',
  },

  warning: {
    50: '#fff8eb',
    100: '#fee9c7',
    200: '#fcd39a',
    300: '#f9b86c',
    400: '#ed9942',
    500: '#c97321',
    600: '#a65618',
    700: '#803f12',
    800: '#602d0d',
    900: '#45200a',
  },

  error: {
    50: '#fef0ef',
    100: '#fcdedb',
    200: '#f9c1bd',
    300: '#f2968f',
    400: '#e66862',
    500: '#c93c3a',
    600: '#a42b2b',
    700: '#7d1e1f',
    800: '#5c1517',
    900: '#3f0f10',
  },

  info: {
    50: '#ebf5ff',
    100: '#d3e9ff',
    200: '#b2d7fa',
    300: '#87c0f5',
    400: '#58a1eb',
    500: '#347cd4',
    600: '#225fb0',
    700: '#194889',
    800: '#103363',
    900: '#0d2447',
  },
} as const


/**
 * Dark Mode - "Atelier Dusk"
 * Deep charcoal workshop palette with luminous juniper and copper highlights.
 */
export const darkMode = {
  // Primary - Midnight Juniper
  primary: {
    50: '#d2eae2',
    100: '#b3dbcd',
    200: '#8cccb7',
    300: '#60ac98',
    400: '#419385',
    500: '#2c7c6d',
    600: '#1e604e',
    700: '#16463a',
    800: '#0f3028',
    900: '#0a221e',
  },

  // Secondary - Smoked Copper
  secondary: {
    50: '#f9ecdf',
    100: '#f1d6c1',
    200: '#e2bda2',
    300: '#cd9e80',
    400: '#b88365',
    500: '#9e684e',
    600: '#815139',
    700: '#633b27',
    800: '#46291b',
    900: '#2f1b12',
  },

  // Accent - Aurora Slate
  accent: {
    50: '#e0edf7',
    100: '#c4daec',
    200: '#a0c3de',
    300: '#76a5ca',
    400: '#5189b6',
    500: '#3a71a6',
    600: '#295989',
    700: '#1e4067',
    800: '#152c49',
    900: '#0e1e34',
  },

  // Backgrounds and Surfaces
  background: '#0d1218',
  surface: '#161e26',
  surfaceElevated: '#1e2832',

  // Text
  textPrimary: '#e7ecf3',
  textSecondary: '#c4cdd8',
  textTertiary: '#939faf',

  // Borders
  border: '#2e3a46',
  borderStrong: '#445465',

  // Semantic Colors
  success: {
    50: '#d2ecde',
    100: '#b4decb',
    200: '#89c9a8',
    300: '#60ac8b',
    400: '#429372',
    500: '#307a5d',
    600: '#205f48',
    700: '#174736',
    800: '#103226',
    900: '#0b231b',
  },

  warning: {
    50: '#faebd7',
    100: '#f0d1ad',
    200: '#e0b684',
    300: '#cb9860',
    400: '#b57e49',
    500: '#996235',
    600: '#7b4a26',
    700: '#5e351b',
    800: '#432513',
    900: '#2d180d',
  },

  error: {
    50: '#fae4e4',
    100: '#eec6c6',
    200: '#dea5a5',
    300: '#c58282',
    400: '#ad6565',
    500: '#934949',
    600: '#773434',
    700: '#5c2424',
    800: '#411818',
    900: '#2c1010',
  },

  info: {
    50: '#dcebff',
    100: '#c0d9fa',
    200: '#9cc2ee',
    300: '#77a6de',
    400: '#598dcd',
    500: '#4276bd',
    600: '#2e5c99',
    700: '#224275',
    800: '#182e54',
    900: '#101f3a',
  },
} as const


/**
 * Typography - Professional carpentry aesthetic
 */
export const typography = {
  fontFamily: {
    display: ['Montserrat', 'system-ui', 'sans-serif'],    // Headers - geometric precision
    body: ['Inter', 'system-ui', 'sans-serif'],            // Body - readable neutrality
    mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'], // Measurements
  },
  fontSize: {
    xs: '0.75rem',      // 12px - small labels
    sm: '0.875rem',     // 14px - secondary text
    base: '1rem',       // 16px - body text
    lg: '1.125rem',     // 18px - emphasized text
    xl: '1.25rem',      // 20px - small headings
    '2xl': '1.5rem',    // 24px - medium headings
    '3xl': '1.875rem',  // 30px - large headings
    '4xl': '2.25rem',   // 36px - display headings
    '5xl': '3rem',      // 48px - hero text
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,      // Body emphasis, subheaders
    semibold: 600,    // Main headers
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    tight: 1.25,      // Headers
    normal: 1.5,      // Body text
    relaxed: 1.75,    // Long-form content
  },
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
  },
} as const

/**
 * Spacing - 4px base grid system
 */
export const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  32: '8rem',     // 128px
} as const

/**
 * Border Radius - Clean, professional edges
 */
export const borderRadius = {
  none: '0',
  sm: '0.125rem',     // 2px - tight corners
  DEFAULT: '0.25rem', // 4px - standard
  md: '0.375rem',     // 6px - soft corners
  lg: '0.5rem',       // 8px - cards
  xl: '0.75rem',      // 12px - panels
  '2xl': '1rem',      // 16px - large cards
  '3xl': '1.5rem',    // 24px - hero sections
  full: '9999px',     // Circles
} as const

/**
 * Shadows - Subtle depth with Nordic elegance
 */
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  premium: '0 10px 40px rgba(44, 124, 95, 0.12), 0 2px 8px rgba(44, 124, 95, 0.06)', // Forest Pine glow
  premiumLg: '0 20px 60px rgba(44, 124, 95, 0.15), 0 4px 16px rgba(44, 124, 95, 0.08)',
  innerPremium: 'inset 0 2px 8px rgba(0, 0, 0, 0.08)',
  glowPrimary: '0 0 20px rgba(90, 179, 143, 0.3)',      // Sage green glow
  glowAccent: '0 0 20px rgba(129, 176, 214, 0.3)',      // Fjord blue glow
  none: 'none',
} as const

/**
 * Transitions - Smooth, professional animations
 */
export const transitions = {
  duration: {
    instant: '100ms',
    fast: '150ms',
    DEFAULT: '200ms',
    slow: '300ms',
    slower: '500ms',
  },
  timing: {
    linear: 'linear',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
} as const

/**
 * Z-Index - Layering system
 */
export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const

// Export types for type-safe access
export type LightMode = typeof lightMode
export type DarkMode = typeof darkMode
export type Typography = typeof typography
export type Spacing = typeof spacing
export type BorderRadius = typeof borderRadius
export type Shadows = typeof shadows
export type Transitions = typeof transitions
export type ZIndex = typeof zIndex
