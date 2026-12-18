import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import { useNavTabPill } from '@components/PersistentNavBar/useNavTabPill';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { PersistentNavBarProps } from './types';

function PersistentNavBarCompact({
  items,
  activeKey,
  onItemPress,
}: PersistentNavBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const activeIndex = items.findIndex((i) => i.key === activeKey);
  const { handleItemLayout, pillAnimatedStyle, showPill } = useNavTabPill(
    items.length,
    activeIndex,
    'horizontal',
  );

  return (
    <View
      style={[
        styles.container,
        styles.containerNarrow,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
          paddingBottom: Sizes.spacing.sm + insets.bottom,
        },
      ]}
    >
      <View style={[styles.navItems, styles.navItemsNarrow]}>
        {showPill ? (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.tabSelectionPill,
              {
                left: 0,
                top: 0,
                backgroundColor: withAlpha(colors.primary[500], 'soft'),
              },
              pillAnimatedStyle,
            ]}
          />
        ) : null}
        {items.map((item, index) => {
          const isActive = activeKey === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={[styles.item, styles.itemNarrow, styles.tabItemAbovePill]}
              onLayout={handleItemLayout(index)}
              onPress={() => onItemPress(item.target)}
              activeOpacity={0.75}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <View
                style={[
                  styles.iconContainer,
                  isActive &&
                    !showPill && {
                      backgroundColor: withAlpha(colors.primary[500], 'medium'),
                    },
                ]}
              >
                <Ionicons
                  name={isActive ? item.activeIcon : item.icon}
                  size={22}
                  color={isActive ? colors.primary[500] : colors.neutral[500]}
                />
              </View>
              <Text
                style={[
                  styles.label,
                  {
                    color: isActive ? colors.primary[500] : colors.neutral[500],
                  },
                ]}
                numberOfLines={1}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default PersistentNavBarCompact;
