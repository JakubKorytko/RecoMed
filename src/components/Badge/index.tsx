import React from 'react';
import { Text, View } from 'react-native';
import Sizes from '@src/theme/sizes';
import styles, { variantColors, badgeSizes } from './styles';
import type { BadgeProps } from './types';

const Badge = ({
  label,
  variant = 'primary',
  size = 'sm',
  style,
  icon,
}: BadgeProps) => {
  const colors = variantColors[variant];
  const { paddingVertical, fontSize } = badgeSizes[size];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.bg,
          paddingHorizontal: Sizes.spacing[size],
          paddingVertical,
        },
        style,
      ]}
    >
      {icon && <View style={styles.icon}>{icon}</View>}
      <Text
        style={[
          styles.label,
          {
            color: colors.text,
            fontSize,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

export default Badge;
