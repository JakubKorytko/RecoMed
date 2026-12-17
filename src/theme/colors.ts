// RecoMed Color Palette
// A sophisticated medical theme with teal/emerald accents

// Shared colors that don't change between themes
const SharedColors = {
  // Primary palette - Deep teal/emerald medical theme
  primary: {
    50: '#E6FAF5',
    100: '#B3F0E3',
    200: '#80E6D0',
    300: '#4DDCBE',
    400: '#26D4AF',
    500: '#0FBE9F', // Main primary
    600: '#0CA788',
    700: '#098A70',
    800: '#066D59',
    900: '#034F41',
  },

  // Secondary palette - Warm coral for accents
  secondary: {
    50: '#FFF0ED',
    100: '#FFD6CC',
    200: '#FFB8A8',
    300: '#FF9985',
    400: '#FF7A62',
    500: '#FF5C40', // Main secondary
    600: '#E64A30',
    700: '#CC3920',
    800: '#B32810',
    900: '#991800',
  },

  // Neutral palette - Slate grays
  neutral: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },

  // Semantic colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Special colors
  gradient: {
    start: '#0FBE9F',
    end: '#06B6D4',
  },

  // Status indicators
  status: {
    online: '#10B981',
    offline: '#64748B',
    busy: '#EF4444',
    away: '#F59E0B',
  },

  // Medical specialization colors
  specializations: {
    cardiology: '#EF4444',
    neurology: '#8B5CF6',
    oncology: '#F97316',
    pediatrics: '#10B981',
    radiology: '#3B82F6',
    surgery: '#EC4899',
    emergency: '#DC2626',
    internal: '#0EA5E9',
    dermatology: '#FF5722',
    psychiatry: '#FFAB00',
    orthopedics: '#64DD17',
    gastroenterology: '#0FBE9F',
  },
};

// Dark theme colors
const DarkColors = {
  ...SharedColors,

  // Background colors
  background: {
    primary: '#0A0E13',
    secondary: '#10161D',
    tertiary: '#18202A',
    card: '#10161D',
    elevated: '#18202A',
  },

  // Text colors
  text: {
    primary: '#F4F7FA',
    secondary: '#9AA7B5',
    tertiary: '#6B7885',
    inverse: '#0A0E13',
    accent: '#0FBE9F',
  },

  // Border colors
  border: {
    default: '#1B232C',
    light: '#27313C',
    focus: '#0FBE9F',
  },
};

// Light theme colors
const LightColors = {
  ...SharedColors,

  // Background colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F8FAFC',
    tertiary: '#F1F5F9',
    card: '#FFFFFF',
    elevated: '#FFFFFF',
  },

  // Text colors
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    tertiary: '#64748B',
    inverse: '#F8FAFC',
    accent: '#0CA788',
  },

  // Border colors
  border: {
    default: '#E2E8F0',
    light: '#CBD5E1',
    focus: '#0FBE9F',
  },
};

// Default export for backward compatibility (dark theme)
const Colors = DarkColors;

type ThemeColors = typeof DarkColors;

const getColors = (isDarkMode: boolean): ThemeColors => {
  return isDarkMode ? DarkColors : LightColors;
};

export default Colors;

export { getColors, DarkColors, LightColors };

export type { ThemeColors };
