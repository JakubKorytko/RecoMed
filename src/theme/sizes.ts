import type { SizeObject } from "./types";

const Sizes = {
  borderRadius: {
    sm: 6,
    md: 10,
    lg: 14,
    xl: 20,
    full: 9999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    xxxl: 48,
  },
  shadows: {
    sm: {
      boxShadow: "0px 1px 2px rgba(0,0,0,0.18)",
      elevation: 1,
    },
    md: {
      boxShadow: "0px 3px 6px rgba(0,0,0,0.22)",
      elevation: 3,
    },
    lg: {
      boxShadow: "0px 6px 12px rgba(0,0,0,0.28)",
      elevation: 6,
    },
  },
} as const satisfies SizeObject;

export default Sizes;
