import React from 'react';
import { Platform, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@src/context/ThemeContext';
import Sizes from '@src/theme/sizes';
import styles from './styles';
import type { HeaderProps } from './types';

const Header = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
  rightActions = [],
  transparent = false,
}: HeaderProps) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const allRightActions = rightAction ? [rightAction] : rightActions;
  const handleBackPress = () => {
    const canGoBack =
      typeof (router as { canGoBack?: () => boolean }).canGoBack === 'function'
        ? (router as { canGoBack: () => boolean }).canGoBack()
        : false;

    if (!canGoBack) {
      router.replace('/(tabs)' as never);
      return;
    }

    // On hard refresh deep-links in web, in-app stack may be empty.
    if (
      Platform.OS === 'web' &&
      typeof window !== 'undefined' &&
      window.history.length <= 1
    ) {
      router.replace('/(tabs)' as never);
      return;
    }
    if (onBack) {
      onBack();
      return;
    }
    router.back();
  };

  return (
    <View
      style={[
        styles.container,
        !transparent && {
          backgroundColor: colors.background.primary,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.default,
        },
        { paddingTop: insets.top + Sizes.spacing.sm },
      ]}
    >
      <View style={styles.content}>
        <View style={styles.left}>
          {showBack && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackPress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name="chevron-back"
                size={24}
                color={colors.text.primary}
              />
            </TouchableOpacity>
          )}
          <View style={styles.titleContainer}>
            <Text
              style={[styles.title, { color: colors.text.primary }]}
              numberOfLines={1}
            >
              {title}
            </Text>
            {subtitle && (
              <Text
                style={[styles.subtitle, { color: colors.text.secondary }]}
                numberOfLines={1}
              >
                {subtitle}
              </Text>
            )}
          </View>
        </View>

        {allRightActions.length > 0 && (
          <View style={styles.actions}>
            {allRightActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.actionButton}
                onPress={action.onPress}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons
                  name={action.icon}
                  size={24}
                  color={colors.text.primary}
                />
                {action.badge !== undefined && action.badge > 0 && (
                  <View
                    style={[styles.badge, { backgroundColor: colors.error }]}
                  >
                    <Text
                      style={[styles.badgeText, { color: colors.text.primary }]}
                    >
                      {action.badge > 9 ? '9+' : action.badge}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};

export default Header;
