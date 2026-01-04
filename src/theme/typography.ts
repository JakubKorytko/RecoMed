import { Platform } from "react-native";

// Typography system for RecoMed
// Using system fonts with medical-professional styling

const fontFamily = Platform.select({
  ios: "System",
  android: "Roboto",
  web: '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
});

const monoFontFamily = Platform.select({
  ios: "Menlo",
  android: "monospace",
  web: '"SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
});

const Typography = {
  // Display styles - for hero sections
  display: {
    lg: {
      fontFamily,
      fontSize: 48,
      lineHeight: 56,
      fontWeight: "700" as const,
      letterSpacing: -1,
    },
    md: {
      fontFamily,
      fontSize: 40,
      lineHeight: 48,
      fontWeight: "700" as const,
      letterSpacing: -0.5,
    },
    sm: {
      fontFamily,
      fontSize: 32,
      lineHeight: 40,
      fontWeight: "600" as const,
      letterSpacing: 0,
    },
  },

  // Headline styles
  headline: {
    lg: {
      fontFamily,
      fontSize: 28,
      lineHeight: 36,
      fontWeight: "600" as const,
      letterSpacing: 0,
    },
    md: {
      fontFamily,
      fontSize: 24,
      lineHeight: 32,
      fontWeight: "600" as const,
      letterSpacing: 0,
    },
    sm: {
      fontFamily,
      fontSize: 20,
      lineHeight: 28,
      fontWeight: "600" as const,
      letterSpacing: 0,
    },
  },

  // Title styles
  title: {
    lg: {
      fontFamily,
      fontSize: 18,
      lineHeight: 26,
      fontWeight: "600" as const,
      letterSpacing: 0,
    },
    md: {
      fontFamily,
      fontSize: 16,
      lineHeight: 24,
      fontWeight: "600" as const,
      letterSpacing: 0.1,
    },
    sm: {
      fontFamily,
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "600" as const,
      letterSpacing: 0.1,
    },
  },

  // Body styles
  body: {
    lg: {
      fontFamily,
      fontSize: 16,
      lineHeight: 24,
      fontWeight: "400" as const,
      letterSpacing: 0.25,
    },
    md: {
      fontFamily,
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "400" as const,
      letterSpacing: 0.25,
    },
    sm: {
      fontFamily,
      fontSize: 12,
      lineHeight: 16,
      fontWeight: "400" as const,
      letterSpacing: 0.4,
    },
  },

  // Label styles
  label: {
    lg: {
      fontFamily,
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "500" as const,
      letterSpacing: 0.1,
    },
    md: {
      fontFamily,
      fontSize: 12,
      lineHeight: 16,
      fontWeight: "500" as const,
      letterSpacing: 0.5,
    },
    sm: {
      fontFamily,
      fontSize: 10,
      lineHeight: 14,
      fontWeight: "500" as const,
      letterSpacing: 0.5,
    },
  },

  // Monospace for medical codes, IDs
  mono: {
    fontFamily: monoFontFamily,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
    letterSpacing: 0,
  },
};

export default Typography;
