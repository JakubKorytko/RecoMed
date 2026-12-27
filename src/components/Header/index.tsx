import React, { useEffect } from 'react';
import {
  Platform,
  Pressable,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePathname } from 'expo-router';
import { useAppRouter } from '@navigation';
import { APIStatus, useAPI } from '@api';
import { useDataBank } from '@src/context/DataBankContext';
import parentRoute from '@src/utils/parentRoute';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useNotificationsDrawer } from '@src/context/NotificationsDrawerContext';
import { useTheme } from '@src/context/ThemeContext';
import { subscribeToNotificationChanges } from '#app/Notifications/events';
import { useHeaderTopPadding } from '@src/utils/useComposerBottomPadding';
import values from '@src/values';
import {
  isPasswordResetEnabled,
  isRegistrationEnabled,
} from '@src/utils/featureFlags';
import useDevSettingsModal from '#app/Development/DevSettings/useDevSettingsModal';
import Interactive from '@components/Interactive';
import withAlpha from '@src/theme/withAlpha';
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
  const router = useAppRouter();
  const pathname = usePathname();
  const headerTopPadding = useHeaderTopPadding();
  const { isWide } = useResponsiveLayout();
  const { colors } = useTheme();
  const { currentUser, currentUserStatus } = useDataBank();
  const { toggle: toggleNotificationsDrawer } = useNotificationsDrawer();
  const openDevSettings = useDevSettingsModal();
  const {
    value: unreadCount,
    status: unreadCountStatus,
    revalidate: revalidateUnreadCount,
  } = useAPI('notifications$getUnreadCount', {
    placeholder: 0,
    weak: true,
  });
  const isAuthScreen =
    pathname === '/auth/login' ||
    (isRegistrationEnabled() && pathname === '/auth/register') ||
    (isPasswordResetEnabled() && pathname === '/auth/reset-password');
  const isNotificationsScreen = pathname === '/settings/notifications';
  const showNotifications =
    currentUserStatus === APIStatus.success &&
    currentUser !== null &&
    !isAuthScreen &&
    !isNotificationsScreen;
  useEffect(() => {
    if (!showNotifications) {
      return undefined;
    }

    return subscribeToNotificationChanges(() => {
      void revalidateUnreadCount();
    });
  }, [revalidateUnreadCount, showNotifications]);
  const allRightActions = (rightAction ? [rightAction] : rightActions)
    .filter((action) => action.icon !== 'notifications-outline')
    .slice();
  if (showNotifications) {
    allRightActions.push({
      icon: 'notifications-outline',
      onPress: () => {
        if (isWide) {
          toggleNotificationsDrawer();
          return;
        }
        router.push('/settings/notifications');
      },
      badge: unreadCountStatus === APIStatus.success ? unreadCount : undefined,
    });
  }
  allRightActions.sort((a, b) => {
    const aIsNotifications = a.icon === 'notifications-outline';
    const bIsNotifications = b.icon === 'notifications-outline';

    if (aIsNotifications === bIsNotifications) {
      return 0;
    }

    return aIsNotifications ? 1 : -1;
  });
  // A narrow screen with this many buttons leaves no room for the large title.
  const crowded = !isWide && allRightActions.length > 3;
  const handleBackPress = () => {
    const canGoBack = router.canGoBack();

    if (!canGoBack) {
      router.replace(parentRoute(pathname));
      return;
    }

    // On hard refresh deep-links in web, in-app stack may be empty.
    if (
      Platform.OS === 'web' &&
      typeof window !== 'undefined' &&
      window.history.length <= 1
    ) {
      router.replace(parentRoute(pathname));
      return;
    }
    if (onBack) {
      onBack();
      return;
    }
    router.back();
  };

  const titleBlock = (
    <>
      <Text
        style={[
          styles.title,
          crowded && styles.titleCrowded,
          { color: colors.text.primary },
        ]}
        numberOfLines={1}
      >
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[styles.subtitle, { color: colors.text.secondary }]}
          numberOfLines={1}
        >
          {subtitle}
        </Text>
      ) : null}
    </>
  );

  return (
    <View
      style={[
        styles.container,
        !transparent && {
          backgroundColor: colors.background.primary,
          borderBottomWidth: 1,
          borderBottomColor: colors.border.default,
        },
        { paddingTop: headerTopPadding },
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
          {values.env === 'development' ? (
            <Pressable
              style={[
                styles.titleContainer,
                Platform.OS === 'web' ? styles.titleContainerWeb : null,
              ]}
              onLongPress={openDevSettings}
              delayLongPress={500}
            >
              {titleBlock}
            </Pressable>
          ) : (
            <View style={styles.titleContainer}>{titleBlock}</View>
          )}
        </View>

        {allRightActions.length > 0 && (
          <View style={[styles.actions, crowded && styles.actionsCrowded]}>
            {allRightActions.map((action, index) => (
              <Interactive
                key={index}
                style={styles.actionButton}
                hoverStyle={{
                  backgroundColor:
                    action.icon === 'trash-outline'
                      ? withAlpha(colors.error, 'soft')
                      : colors.background.tertiary,
                }}
                pressedScale={0.92}
                accessibilityLabel={action.label}
                onPress={action.onPress}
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
              </Interactive>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};

export default Header;
