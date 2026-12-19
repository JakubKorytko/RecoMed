import {
  FOCUS_TRANSITION,
  scalePulse,
  transformTransition,
} from './animations';

describe('scalePulse', () => {
  it('builds a single pulse with the peak at the middle by default', () => {
    expect(scalePulse({ peak: 1.09, durationMs: 280 })).toEqual({
      animationName: {
        '0%': { transform: [{ scale: 1 }] },
        '50%': { transform: [{ scale: 1.09 }] },
        '100%': { transform: [{ scale: 1 }] },
      },
      animationDuration: '280ms',
      animationIterationCount: 1,
    });
  });

  it('adds repeat, delay, easing and a custom peak position when given', () => {
    expect(
      scalePulse({
        peak: 1.14,
        peakAt: 40,
        durationMs: 1400,
        iterations: 3,
        delayMs: 600,
        easing: 'ease-in-out',
      }),
    ).toEqual({
      animationName: {
        '0%': { transform: [{ scale: 1 }] },
        '40%': { transform: [{ scale: 1.14 }] },
        '100%': { transform: [{ scale: 1 }] },
      },
      animationDuration: '1400ms',
      animationIterationCount: 3,
      animationDelay: '600ms',
      animationTimingFunction: 'ease-in-out',
    });
  });
});

describe('transition helpers', () => {
  it('animates only transform for the given duration', () => {
    expect(transformTransition(150)).toEqual({
      transitionProperty: 'transform',
      transitionDuration: 150,
    });
  });

  it('keeps the shared focus ring transition on the border color', () => {
    expect(FOCUS_TRANSITION).toEqual({
      transitionProperty: ['borderColor'],
      transitionDuration: 180,
    });
  });
});
