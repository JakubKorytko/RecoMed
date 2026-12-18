import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { MenuItemProps } from './types';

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
    <TouchableOpacity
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
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.menuIconContainer,
          { backgroundColor: withAlpha(itemColor, 'soft') },
        ]}
      >
        <Ionicons name={icon} size={20} color={itemColor} />
      </View>
      <View style={styles.menuContent}>
        <Text style={[styles.menuLabel, { color: itemColor }]}>{label}</Text>
        {value && (
          <Text style={[styles.menuValue, { color: colors.text.tertiary }]}>
            {value}
          </Text>
        )}
      </View>
      {rightElement}
      {showArrow && !rightElement && (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.neutral[500]}
        />
      )}
    </TouchableOpacity>
  );
};

export default MenuItem;
