import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { TabItemProps } from './types';

function TabListItem({ tab, isActive, onPress }: TabItemProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.listItem,
        isActive
          ? { backgroundColor: withAlpha(colors.primary[500], 'soft') }
          : null,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.listLabel,
          { color: isActive ? colors.primary[300] : colors.text.secondary },
        ]}
      >
        {tab.label}
      </Text>
      {tab.count !== undefined && (
        <Text
          style={[
            styles.listCount,
            { color: isActive ? colors.primary[300] : colors.text.tertiary },
          ]}
        >
          {tab.count}
        </Text>
      )}
    </TouchableOpacity>
  );
}

export default TabListItem;
