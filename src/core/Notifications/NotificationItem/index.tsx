import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import Interactive from '@components/Interactive';
import { useTheme } from '@src/context/ThemeContext';
import { formatDateAndTime } from '@src/utils/formatters';
import { useContent } from '@src/context/ContentContext';
import withAlpha from '@src/theme/withAlpha';
import {
  notificationBody,
  notificationTitle,
} from '#app/Notifications/notificationText';
import styles from './styles';
import type { NotificationConfigMap, NotificationItemProps } from './types';

function NotificationItem({ notification, onPress }: NotificationItemProps) {
  const { colors } = useTheme();
  const { content, locale } = useContent();

  const notificationConfig: NotificationConfigMap = {
    caseComment: { icon: 'chatbubble', color: colors.primary[500] },
    caseCommentReply: {
      icon: 'chatbubble-ellipses',
      color: colors.primary[500],
    },
    discussionReply: { icon: 'chatbubbles', color: colors.secondary[500] },
    mention: { icon: 'at', color: colors.info },
    newMessage: { icon: 'mail', color: colors.warning },
    recommendationApproved: { icon: 'checkmark-circle', color: colors.success },
    recommendationOverridden: {
      icon: 'swap-horizontal',
      color: colors.warning,
    },
    caseReopened: { icon: 'refresh-circle', color: colors.warning },
    reviewRequested: { icon: 'clipboard', color: colors.primary[500] },
    reportCreated: { icon: 'alert-circle', color: colors.error },
    'ai.export_ready': { icon: 'sparkles', color: colors.info },
    followedCase: { icon: 'folder', color: colors.primary[500] },
    followedDiscussion: { icon: 'people', color: colors.secondary[500] },
  };

  const config = notificationConfig[notification.type];

  return (
    <Interactive
      hoverStyle={{
        backgroundColor: notification.isRead
          ? colors.background.secondary
          : withAlpha(colors.primary[500], 'soft'),
      }}
      pressedScale={1}
      style={[
        styles.item,
        { backgroundColor: colors.background.primary },
        !notification.isRead && {
          backgroundColor: withAlpha(colors.primary[500], 'subtle'),
          borderLeftColor: colors.primary[500],
        },
      ]}
      onPress={() => onPress(notification)}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: withAlpha(config.color, 'medium') },
        ]}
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
          {notificationTitle(notification, content)}
        </Text>
        <Text
          style={[styles.body, { color: colors.text.secondary }]}
          numberOfLines={2}
        >
          {notificationBody(notification, content)}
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
    </Interactive>
  );
}

export default NotificationItem;
