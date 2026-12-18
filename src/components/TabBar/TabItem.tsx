import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { TabItemProps } from './types';

function TabItem({ tab, isActive, onPress, onLayout }: TabItemProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.tab,
        {
          backgroundColor: isActive
            ? 'transparent'
            : colors.background.secondary,
          borderColor: isActive ? 'transparent' : colors.border.default,
        },
      ]}
      onPress={onPress}
      onLayout={onLayout}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.label,
          { color: isActive ? colors.primary[300] : colors.text.secondary },
        ]}
      >
        {tab.label}
      </Text>
      {tab.count !== undefined && (
        <Animated.View
          key={String(tab.count)}
          entering={ZoomIn.duration(180)}
          style={[
            styles.countBadge,
            {
              backgroundColor: isActive
                ? withAlpha(colors.primary[500], 'medium')
                : colors.background.tertiary,
            },
          ]}
        >
          <Text
            style={[
              styles.countText,
              { color: isActive ? colors.primary[300] : colors.text.secondary },
            ]}
          >
            {tab.count}
          </Text>
        </Animated.View>
      )}
    </TouchableOpacity>
  );
}

export default TabItem;
