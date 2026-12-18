import React from 'react';
import { Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import Interactive from '@components/Interactive';
import styles from './styles';
import type { MenuItemProps } from './types';
import type { ViewStyle } from 'react-native';

const ARROW_SHIFT: ViewStyle = {
  transitionProperty: 'transform',
  transitionDuration: 150,
};

const MenuItem = ({
  icon,
  label,
  value,
  onPress,
  showArrow = true,
  color,
  rightElement,
  wideLayout = false,
}: MenuItemProps) => {
  const { colors } = useTheme();
  const itemColor = color || colors.text.primary;

  return (
    <Interactive
      style={[
        styles.menuItem,
        { borderBottomColor: colors.border.default },
        wideLayout ? styles.menuItemWide : null,
        wideLayout
          ? {
              backgroundColor: colors.background.secondary,
              borderColor: colors.border.default,
            }
          : null,
      ]}
      hoverStyle={{ backgroundColor: colors.background.tertiary }}
      pressedScale={0.985}
      onPress={onPress}
    >
      {({ hovered }) => (
        <>
          <View
            style={[
              styles.menuIconContainer,
              { backgroundColor: withAlpha(itemColor, 'soft') },
            ]}
          >
            <Ionicons name={icon} size={20} color={itemColor} />
          </View>
          <View style={styles.menuContent}>
            <Text style={[styles.menuLabel, { color: itemColor }]}>
              {label}
            </Text>
            {value && (
              <Animated.Text
                key={value}
                entering={FadeIn.duration(250)}
                style={[styles.menuValue, { color: colors.text.tertiary }]}
              >
                {value}
              </Animated.Text>
            )}
          </View>
          {rightElement}
          {showArrow && !rightElement && (
            <Animated.View
              style={[
                ARROW_SHIFT,
                { transform: [{ translateX: hovered ? 4 : 0 }] },
              ]}
            >
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.neutral[500]}
              />
            </Animated.View>
          )}
        </>
      )}
    </Interactive>
  );
};

export default MenuItem;
