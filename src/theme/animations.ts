import type { ViewStyle } from 'react-native';

type ScalePulseOptions = {
  peak: number;
  durationMs: number;
  peakAt?: number;
  iterations?: number;
  delayMs?: number;
  easing?: 'ease-in-out';
};

/** Scales an element from 1 up to `peak` and back, as a CSS animation style. */
function scalePulse({
  peak,
  durationMs,
  peakAt = 50,
  iterations = 1,
  delayMs,
  easing,
}: ScalePulseOptions): ViewStyle {
  return {
    animationName: {
      '0%': { transform: [{ scale: 1 }] },
      [`${peakAt}%`]: { transform: [{ scale: peak }] },
      '100%': { transform: [{ scale: 1 }] },
    },
    animationDuration: `${durationMs}ms`,
    animationIterationCount: iterations,
    ...(delayMs === undefined ? null : { animationDelay: `${delayMs}ms` }),
    ...(easing === undefined ? null : { animationTimingFunction: easing }),
  };
}

/** Animates `transform` changes, e.g. a hover offset or rotation. */
function transformTransition(durationMs: number): ViewStyle {
  return { transitionProperty: 'transform', transitionDuration: durationMs };
}

const FOCUS_TRANSITION: ViewStyle = {
  transitionProperty: ['borderColor'],
  transitionDuration: 180,
};

export { FOCUS_TRANSITION, scalePulse, transformTransition };
