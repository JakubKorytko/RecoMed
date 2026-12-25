import React from 'react';
import Animated from 'react-native-reanimated';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import { fabBaseStyle } from '#app/shared/fabStyles';
import styles from './styles';
import type { FabProps } from './types';

/** Round floating action button that squeezes on press and can slide away via an animated style. */
function Fab({ onPress, children, animatedStyle, label }: FabProps) {
  const { colors } = useTheme();

  return (
    <Animated.View
      style={[
        fabBaseStyle,
        {
          backgroundColor: colors.primary[500],
          boxShadow: `0px 4px 8px 0px ${withAlpha(colors.primary[500], 'intense')}`,
        },
        animatedStyle,
      ]}
    >
      <Interactive
        style={styles.inner}
        pressedScale={0.92}
        onPress={onPress}
        accessibilityLabel={label}
      >
        {children}
      </Interactive>
    </Animated.View>
  );
}

export default Fab;
