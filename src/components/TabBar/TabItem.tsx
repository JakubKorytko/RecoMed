import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { TabItemProps } from './types';

function TabItem({ tab, isActive, onPress }: TabItemProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.tab,
        {
          backgroundColor: isActive
            ? withAlpha(colors.primary[500], 'soft')
            : colors.background.secondary,
          borderColor: isActive
            ? withAlpha(colors.primary[500], 'intense')
            : colors.border.default,
        },
      ]}
      onPress={onPress}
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
        <View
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
        </View>
      )}
    </TouchableOpacity>
  );
}

export default TabItem;
