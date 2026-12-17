import { Platform } from 'react-native';
import fonts from './fonts';

// Typography system for RecoMed
// Using system fonts with medical-professional styling

const monoFontFamily = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  web: '"SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
});

const Typography = {
  // Display styles - for hero sections
  display: {
    lg: {
      fontFamily: fonts.bold,
      fontSize: 48,
      lineHeight: 56,

      letterSpacing: -1,
    },
    md: {
      fontFamily: fonts.bold,
      fontSize: 40,
      lineHeight: 48,

      letterSpacing: -0.5,
    },
    sm: {
      fontFamily: fonts.semibold,
      fontSize: 32,
      lineHeight: 40,

      letterSpacing: 0,
    },
  },

  // Headline styles
  headline: {
    lg: {
      fontFamily: fonts.semibold,
      fontSize: 28,
      lineHeight: 36,

      letterSpacing: 0,
    },
    md: {
      fontFamily: fonts.semibold,
      fontSize: 24,
      lineHeight: 32,

      letterSpacing: 0,
    },
    sm: {
      fontFamily: fonts.semibold,
      fontSize: 20,
      lineHeight: 28,

      letterSpacing: 0,
    },
  },

  // Title styles
  title: {
    lg: {
      fontFamily: fonts.semibold,
      fontSize: 18,
      lineHeight: 26,

      letterSpacing: 0,
    },
    md: {
      fontFamily: fonts.semibold,
      fontSize: 16,
      lineHeight: 24,

      letterSpacing: 0.1,
    },
    sm: {
      fontFamily: fonts.semibold,
      fontSize: 14,
      lineHeight: 20,

      letterSpacing: 0.1,
    },
  },

  // Body styles
  body: {
    lg: {
      fontFamily: fonts.regular,
      fontSize: 16,
      lineHeight: 24,

      letterSpacing: 0.25,
    },
    md: {
      fontFamily: fonts.regular,
      fontSize: 14,
      lineHeight: 20,

      letterSpacing: 0.25,
    },
    sm: {
      fontFamily: fonts.regular,
      fontSize: 12,
      lineHeight: 16,

      letterSpacing: 0.4,
    },
  },

  // Label styles
  label: {
    lg: {
      fontFamily: fonts.medium,
      fontSize: 14,
      lineHeight: 20,

      letterSpacing: 0.1,
    },
    md: {
      fontFamily: fonts.medium,
      fontSize: 12,
      lineHeight: 16,

      letterSpacing: 0.5,
    },
    sm: {
      fontFamily: fonts.medium,
      fontSize: 10,
      lineHeight: 14,

      letterSpacing: 0.5,
    },
  },

  // Small uppercase section label
  eyebrow: {
    fontFamily: fonts.semibold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },

  // Monospace for medical codes, IDs
  mono: {
    fontFamily: monoFontFamily,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
    letterSpacing: 0,
  },
};

export default Typography;
