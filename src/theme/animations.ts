import type { TextStyle, ViewStyle } from 'react-native';
import type {
  CSSAnimationProperties,
  CSSTransitionProperties,
} from 'react-native-reanimated';

/** ViewStyle plus the CSS animation and transition props Reanimated reads on web. */
type CSSMotion<S extends object> = Partial<CSSAnimationProperties<S>> &
  CSSTransitionProperties<S>;
type AnimatedViewStyle = ViewStyle & CSSMotion<ViewStyle>;
type AnimatedTextStyle = TextStyle & CSSMotion<TextStyle>;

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
}: ScalePulseOptions): AnimatedViewStyle & AnimatedTextStyle {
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
function transformTransition(durationMs: number): AnimatedViewStyle {
  return { transitionProperty: 'transform', transitionDuration: durationMs };
}

const FOCUS_TRANSITION: CSSMotion<Pick<ViewStyle, 'borderColor'>> = {
  transitionProperty: ['borderColor'],
  transitionDuration: 180,
};

export { FOCUS_TRANSITION, scalePulse, transformTransition };
export type { AnimatedTextStyle, AnimatedViewStyle };
