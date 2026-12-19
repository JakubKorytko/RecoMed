import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import withAlpha from '@src/theme/withAlpha';
import { useCaseNew } from '#app/CaseNew/Context';
import { useFormScroll } from '#app/CaseNew/Layout/FormScrollContext';
import type React from 'react';
import type { FieldKey } from '#app/CaseNew/Context/useNewCaseForm/validation';

const SCROLL_MARGIN = 24;
// Lets the scroll to the field settle before the attention effect plays.
const EFFECT_DELAY_MS = 280;

type FieldAnchorProps = {
  field: FieldKey;
  effect?: 'shake' | 'flash';
  children: React.ReactNode;
};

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

// Scrolls to the field and draws attention to it when a failed submit reports it as the first error.
function FieldAnchor({ field, effect = 'shake', children }: FieldAnchorProps) {
  const { colors } = useTheme();
  const { state } = useCaseNew();
  const { scrollView, contentNode, contentTop } = useFormScroll();
  const [node, setNode] = useState<View | null>(null);
  const shiftX = useSharedValue(0);
  const flash = useSharedValue(0);
  const { submitFocus } = state;

  useEffect(() => {
    if (submitFocus?.field !== field) return;

    if (effect === 'shake') shiftX.set(shakeSequence());
    else flash.set(flashSequence());
  }, [submitFocus, field, effect, shiftX, flash]);

  useEffect(() => {
    if (submitFocus?.field !== field || !node || !contentNode || !scrollView)
      return;

    node.measureLayout(
      contentNode,
      (_x, y) => {
        scrollView.scrollTo({
          y: Math.max(0, y + contentTop - SCROLL_MARGIN),
          animated: true,
        });
      },
      () => {},
    );
  }, [submitFocus, field, node, contentNode, scrollView, contentTop]);

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shiftX.get() }],
  }));
  const flashStyle = useAnimatedStyle(() => ({ opacity: flash.get() }));

  return (
    <View ref={setNode}>
      <Animated.View style={shakeStyle}>{children}</Animated.View>
      {effect === 'flash' ? (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            {
              borderRadius: Sizes.borderRadius.md,
              backgroundColor: withAlpha(colors.error, 'soft'),
            },
            flashStyle,
          ]}
        />
      ) : null}
    </View>
  );
}

export default FieldAnchor;
