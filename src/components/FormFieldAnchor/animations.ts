import { withDelay, withSequence, withTiming } from 'react-native-reanimated';

// Lets the scroll to the field settle before the attention effect plays.
const EFFECT_DELAY_MS = 280;

const shakeSequence = () =>
  withDelay(
    EFFECT_DELAY_MS,
    withSequence(
      withTiming(-6, { duration: 60 }),
      withTiming(6, { duration: 60 }),
      withTiming(-4, { duration: 60 }),
      withTiming(0, { duration: 60 }),
    ),
  );

const flashSequence = () =>
  withDelay(
    EFFECT_DELAY_MS,
    withSequence(
      withTiming(1, { duration: 160 }),
      withTiming(0, { duration: 900 }),
    ),
  );

export { flashSequence, shakeSequence };
