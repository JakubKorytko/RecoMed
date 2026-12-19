import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import { getVariantColor, getDefaultIcon } from './helpers';
import type { InfoBannerProps } from './types';

const InfoBanner = ({
  title,
  message,
  icon,
  variant = 'info',
  actionLabel,
  onAction,
  rightElement,
  muted = false,
  plain = false,
  containerStyle,
}: InfoBannerProps) => {
  const { colors } = useTheme();
  const variantColor = getVariantColor(variant, colors);
  const iconName = icon || getDefaultIcon(variant);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: muted
            ? colors.background.secondary
            : withAlpha(variantColor, 'subtle'),
          borderColor: muted
            ? colors.border.default
            : withAlpha(variantColor, 'medium'),
        },
        plain && styles.plain,
        containerStyle,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name={iconName} size={22} color={variantColor} />
          <View style={styles.textContainer}>
            <Text style={[styles.title, { color: colors.text.primary }]}>
              {title}
            </Text>
          </View>
        </View>
        {rightElement}
      </View>
      {message && (
        <Text style={[styles.message, { color: colors.text.secondary }]}>
          {message}
        </Text>
      )}
      {actionLabel && onAction && (
        <TouchableOpacity
          style={[
            styles.actionButton,
            {
              borderColor: variantColor,
              backgroundColor: withAlpha(variantColor, 'subtle'),
            },
          ]}
          onPress={onAction}
        >
          <Text style={[styles.actionText, { color: variantColor }]}>
            {actionLabel}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default InfoBanner;
