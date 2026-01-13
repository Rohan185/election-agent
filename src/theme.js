/**
 * Design System Tokens
 * Premium iOS-style Full White Theme with Bhagwa Orange accents
 */

export const colors = {
  // Core
  white: '#FFFFFF',
  
  // Bhagwa Orange (Primary)
  primaryOrange: '#FF6A00',
  orangeDark: '#E85A00',
  orangeLight: '#FF8533',
  
  // Text
  textPrimary: '#1C1C1E',
  textSecondary: '#6B6B6F',
  textMuted: '#8E8E93',
  
  // Glass / Translucent
  glassFill: 'rgba(255, 255, 255, 0.55)',
  glassFillHover: 'rgba(255, 255, 255, 0.70)',
  glassFillActive: 'rgba(255, 255, 255, 0.85)',
  glassBorder: 'rgba(255, 255, 255, 0.65)',
  
  // Borders & Shadows
  borderLight: 'rgba(0, 0, 0, 0.06)',
  borderMedium: 'rgba(0, 0, 0, 0.10)',
  
  // States
  success: '#34C759',
  error: '#FF3B30',
  errorLight: 'rgba(255, 59, 48, 0.15)',
};

export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.04)',
  md: '0 4px 12px rgba(0, 0, 0, 0.08)',
  lg: '0 8px 24px rgba(0, 0, 0, 0.12)',
  glass: '0 4px 16px rgba(0, 0, 0, 0.06)',
  button: '0 2px 8px rgba(0, 0, 0, 0.08)',
  orange: '0 4px 20px rgba(255, 106, 0, 0.25)',
  orangeStrong: '0 6px 30px rgba(255, 106, 0, 0.35)',
};

export const radii = {
  sm: '12px',
  md: '16px',
  lg: '20px',
  xl: '24px',
  full: '9999px',
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

export const typography = {
  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif",
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

export const animation = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
};

// Tailwind class helpers for consistent styling
export const glassClasses = {
  panel: 'bg-white/55 backdrop-blur-xl border border-white/65 shadow-[0_4px_16px_rgba(0,0,0,0.06)]',
  button: 'bg-white/55 backdrop-blur-md border border-white/65 shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:bg-white/70 active:bg-white/85 active:scale-95 transition-all duration-150',
  keypad: 'bg-white/55 backdrop-blur-md border border-white/50 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:bg-white/70 active:bg-white/85 active:scale-95',
};

export default {
  colors,
  shadows,
  radii,
  spacing,
  typography,
  animation,
  glassClasses,
};
