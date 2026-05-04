import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import { useContent } from '@src/context/ContentContext';
import styles from './styles';
import type { NotificationItemProps } from './types';

function NotificationItem({ notification, onPress }: NotificationItemProps) {
  const { colors } = useTheme();
  const { locale } = useContent();

  const notificationConfig: Record<
    string,
    { icon: keyof typeof Ionicons.glyphMap; color: string }
  > = {
    caseComment: { icon: 'chatbubble', color: colors.primary[500] },
    caseCommentReply: {
      icon: 'chatbubble-ellipses',
      color: colors.primary[500],
    },
    discussionReply: { icon: 'chatbubbles', color: colors.secondary[500] },
    mention: { icon: 'at', color: colors.info },
    newMessage: { icon: 'mail', color: colors.warning },
    recommendationApproved: { icon: 'checkmark-circle', color: colors.success },
    reportCreated: { icon: 'alert-circle', color: colors.error },
    'ai.export_ready': { icon: 'sparkles', color: colors.info },
  };

  const config = notificationConfig[notification.type] || {
    icon: 'notifications',
    color: colors.neutral[400],
  };

  return (
    <TouchableOpacity
      style={[
        styles.item,
        { backgroundColor: colors.background.primary },
        !notification.isRead && {
          backgroundColor: colors.background.secondary,
        },
      ]}
      onPress={() => onPress(notification)}
      activeOpacity={0.7}
    >
      <View
        style={[styles.iconContainer, { backgroundColor: config.color + '20' }]}
      >
        <Ionicons name={config.icon} size={20} color={config.color} />
      </View>
      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            { color: colors.text.primary },
            !notification.isRead && styles.unreadTitle,
          ]}
        >
          {notification.title}
        </Text>
        <Text
          style={[styles.body, { color: colors.text.secondary }]}
          numberOfLines={2}
        >
          {notification.body}
        </Text>
        <Text style={[styles.time, { color: colors.text.tertiary }]}>
          {formatDateAndTime(notification.createdAt, 'relativeDate', locale)}
        </Text>
      </View>
      {!notification.isRead && (
        <View
          style={[styles.unreadDot, { backgroundColor: colors.primary[500] }]}
        />
      )}
    </TouchableOpacity>
  );
}

export default NotificationItem;
