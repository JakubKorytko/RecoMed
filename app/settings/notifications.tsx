import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import NotificationsContent from '#app/Notifications/NotificationsContent';

function NotificationsScreen() {
  const { colors } = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <NotificationsContent />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default NotificationsScreen;
