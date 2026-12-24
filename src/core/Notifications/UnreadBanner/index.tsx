import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import styles from './styles';
import type { UnreadBannerProps } from './types';

function UnreadBanner({ unreadCount, onMarkAllRead }: UnreadBannerProps) {
  const { colors } = useTheme();
  const { content } = useContent();

  if (unreadCount === 0) {
    return null;
  }

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: withAlpha(colors.primary[500], 'soft'),
          borderBottomColor: colors.border.default,
        },
      ]}
    >
      <Text style={[styles.text, { color: colors.primary[500] }]}>
        {content('notifications.unreadNotification', unreadCount)}
      </Text>
      <TouchableOpacity style={styles.markAll} onPress={onMarkAllRead}>
        <Text style={[styles.markAllText, { color: colors.primary[500] }]}>
          {content('notifications.markAllAsRead')}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default UnreadBanner;
