import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useGlobalSearchParams } from 'expo-router';
import { useTheme } from '@src/context/ThemeContext';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import { useNotificationsDrawer } from '@src/context/NotificationsDrawerContext';
import NotificationsContent from '#app/Notifications/NotificationsContent';
import styles from './styles';

function NotificationsDrawer() {
  const { isWide } = useResponsiveLayout();
  const { width, height } = useWindowDimensions();
  const params = useGlobalSearchParams();
  const { colors } = useTheme();
  const { close } = useNotificationsDrawer();
  const panel = params.panel;
  const isOpen = panel === 'notifications';

  if (!isWide || !isOpen) {
    return null;
  }

  const panelWidth = Math.min(520, Math.max(380, Math.round(width * 0.36)));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Pressable
        style={[styles.backdrop, { backgroundColor: 'rgba(0,0,0,0.28)' }]}
        onPress={close}
      />
      <View
        style={[
          styles.panel,
          {
            width: panelWidth,
            height,
            backgroundColor: colors.background.primary,
            borderLeftColor: colors.border.default,
          },
        ]}
      >
        <NotificationsContent embedded onClose={close} />
      </View>
    </View>
  );
}

export default NotificationsDrawer;
