import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { SettingItemProps } from './types';

function SettingItem({
  icon,
  label,
  description,
  value,
  onPress,
  showArrow = true,
  rightElement,
  color,
}: SettingItemProps) {
  const { colors } = useTheme();
  const itemColor = color || colors.text.primary;

  return (
    <TouchableOpacity
      style={[styles.item, { borderBottomColor: colors.border.default }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress && !rightElement}
    >
      <View
        style={[styles.icon, { backgroundColor: withAlpha(itemColor, 'soft') }]}
      >
        <Ionicons name={icon} size={20} color={itemColor} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.label, { color: itemColor }]}>{label}</Text>
        {description && (
          <Text style={[styles.description, { color: colors.text.tertiary }]}>
            {description}
          </Text>
        )}
        {value && (
          <Text style={[styles.value, { color: colors.text.secondary }]}>
            {value}
          </Text>
        )}
      </View>
      {rightElement}
      {showArrow && !rightElement && onPress && (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.neutral[500]}
        />
      )}
    </TouchableOpacity>
  );
}

export default SettingItem;
