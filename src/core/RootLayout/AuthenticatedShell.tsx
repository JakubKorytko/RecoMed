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

  if (!showPersistentNav) {
    return <>{children}</>;
  }

  return (
    <View
      style={[
        styles.authenticatedShell,
        isWide
          ? styles.authenticatedShellWide
          : styles.authenticatedShellNarrow,
      ]}
    >
      {isWide ? (
        <>
          <PersistentNavBar />
          <View
            style={[
              styles.authenticatedContent,
              { backgroundColor: colors.background.primary },
            ]}
          >
            {children}
          </View>
        </>
      ) : (
        <>
          <View
            style={[
              styles.authenticatedContent,
              { backgroundColor: colors.background.primary },
            ]}
          >
            {children}
          </View>
          <PersistentNavBar />
        </>
      )}
      <NotificationsDrawer />
    </View>
  );
}

export default AuthenticatedShell;
