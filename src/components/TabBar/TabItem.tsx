import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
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
            ? colors.primary[500]
            : colors.background.secondary,
          borderColor: isActive ? colors.primary[500] : colors.border.default,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.label,
          { color: isActive ? '#FFFFFF' : colors.text.secondary },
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
                ? 'rgba(255, 255, 255, 0.2)'
                : colors.background.tertiary,
            },
          ]}
        >
          <Text
            style={[
              styles.countText,
              { color: isActive ? '#FFFFFF' : colors.text.secondary },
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
