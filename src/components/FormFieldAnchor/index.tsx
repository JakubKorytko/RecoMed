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
import { useFormScroll } from '@components/FormLayout/FormScrollContext';
import type React from 'react';

const SCROLL_MARGIN = 24;
// Lets the scroll to the field settle before the attention effect plays.
const EFFECT_DELAY_MS = 280;

type FocusRequest = { field: string; id: number };

type FormFieldAnchorProps = {
  field: string;
  // Set by a failed submit; the first invalid field scrolls into view and reacts.
  focusRequest: FocusRequest | null;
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
function FormFieldAnchor({
  field,
  focusRequest,
  effect = 'shake',
  children,
}: FormFieldAnchorProps) {
  const { colors } = useTheme();
  const { scrollView, contentNode, contentTop } = useFormScroll();
  const [node, setNode] = useState<View | null>(null);
  const shiftX = useSharedValue(0);
  const flash = useSharedValue(0);

  useEffect(() => {
    if (focusRequest?.field !== field) return;

    if (effect === 'shake') shiftX.set(shakeSequence());
    else flash.set(flashSequence());
  }, [focusRequest, field, effect, shiftX, flash]);

  useEffect(() => {
    if (focusRequest?.field !== field || !node || !contentNode || !scrollView)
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
  }, [focusRequest, field, node, contentNode, scrollView, contentTop]);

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

export default FormFieldAnchor;
