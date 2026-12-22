import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import PersistentNavBar from '@components/PersistentNavBar';
import NotificationsDrawer from '#app/Notifications/NotificationsDrawer';
import styles from './styles';
import type { AuthenticatedShellProps } from './types';

function AuthenticatedShell({
  children,
  showPersistentNav,
}: AuthenticatedShellProps) {
  const { isWide } = useResponsiveLayout();
  const { colors } = useTheme();

  // The tree shape is the same with and without the nav, so the navigator inside never remounts.
  const showSideNav = showPersistentNav && isWide;
  const showBottomNav = showPersistentNav && !isWide;

  return (
    <View
      style={[
        styles.authenticatedShell,
        isWide
          ? styles.authenticatedShellWide
          : styles.authenticatedShellNarrow,
      ]}
    >
      {showSideNav ? <PersistentNavBar /> : null}
      <View
        style={[
          styles.authenticatedContent,
          { backgroundColor: colors.background.primary },
        ]}
      >
        {children}
      </View>
      {showBottomNav ? <PersistentNavBar /> : null}
      {showPersistentNav ? <NotificationsDrawer /> : null}
    </View>
  );
}

export default AuthenticatedShell;
