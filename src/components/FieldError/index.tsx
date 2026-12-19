import React from 'react';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import Typography from '@src/theme/typography';
import type { StyleProp, TextStyle } from 'react-native';

type FieldErrorProps = {
  message: string;
  style?: StyleProp<TextStyle>;
};

/** Validation message that eases in under its field and fades out once fixed. */
function FieldError({ message, style }: FieldErrorProps) {
  const { colors } = useTheme();

  return (
    <Animated.Text
      entering={FadeInDown.duration(180)}
      exiting={FadeOut.duration(120)}
      style={[
        Typography.body.sm,
        { color: colors.error, marginTop: Sizes.spacing.xs },
        style,
      ]}
    >
      {message}
    </Animated.Text>
  );
}

export default FieldError;
