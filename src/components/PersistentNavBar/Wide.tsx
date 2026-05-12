import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@src/context/ThemeContext';
import styles from './styles';
import type { PersistentNavBarProps } from './types';

function PersistentNavBarWide({
  items,
  activeKey,
  footerAction,
  onItemPress,
  onFooterActionPress,
}: PersistentNavBarProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        styles.containerWide,
        {
          backgroundColor: colors.background.secondary,
          borderColor: colors.border.default,
        },
      ]}
    >
      <View style={[styles.navItems, styles.navItemsWide]}>
        {items.map((item) => {
          const isActive = activeKey === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.item,
                styles.itemWide,
                {
                  backgroundColor: isActive
                    ? colors.primary[500] + '18'
                    : 'transparent',
                },
              ]}
              onPress={() => onItemPress(item.target)}
              activeOpacity={0.75}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <View
                style={[
                  styles.iconContainer,
                  isActive && { backgroundColor: colors.primary[500] + '20' },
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
      {footerAction ? (
        <TouchableOpacity
          style={[
            styles.footerAction,
            {
              backgroundColor: colors.primary[500],
              shadowColor: colors.primary[500],
            },
          ]}
          onPress={() => onFooterActionPress(footerAction.target)}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel={footerAction.accessibilityLabel}
        >
          <Ionicons name={footerAction.icon} size={28} color="#FFFFFF" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export default PersistentNavBarWide;
