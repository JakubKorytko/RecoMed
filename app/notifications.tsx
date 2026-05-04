import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import EmptyState from '@components/EmptyState';
import NotificationItem from '#app/Notifications/NotificationItem';
import UnreadBanner from '#app/Notifications/UnreadBanner';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import Colors from '@src/theme/colors';
import { callAPI, useAPI } from '@api';
import {
  emitNotificationChange,
  subscribeToNotificationChanges,
} from '#app/Notifications/events';
import {
  countUnreadNotifications,
  getNotificationRoute,
} from '#app/Notifications/route';

import type { APITypes } from '@api';

function NotificationsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const [notifications, setNotifications] = useState<
    APITypes.Notifications.Notification[]
  >([]);
  const {
    value: APINotifications,
    status: notificationsStatus,
    refresh: refetchNotifications,
  } = useAPI('notifications$getNotifications', { placeholder: [] });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (APINotifications) {
      setNotifications(APINotifications);
    }
  }, [APINotifications]);

  useEffect(() => {
    return subscribeToNotificationChanges(() => {
      void refetchNotifications();
    });
  }, [refetchNotifications]);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchNotifications();
    setRefreshing(false);
  };

  const handleNotificationPress = async (
    notification: APITypes.Notifications.Notification,
  ) => {
    // Mark as read
    await callAPI('notifications$markAsRead', {
      params: {
        notificationId: notification.id.toString(),
      },
      body: undefined,
    });
    setNotifications((prev) =>
      prev.map((n) => (n.id === notification.id ? { ...n, isRead: true } : n)),
    );
    emitNotificationChange({ source: 'read', notification });

    const route = getNotificationRoute(notification);
    if (route) {
      router.push(route as Parameters<typeof router.push>[0]);
    }
  };

  const handleMarkAllRead = async () => {
    await callAPI('notifications$markAllAsRead', {
      params: undefined,
      body: undefined,
    });
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    emitNotificationChange({ source: 'read-all' });
  };

  const unreadCount = countUnreadNotifications(notifications);

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title={content('notifications.title')}
        showBack
        onBack={() => router.back()}
        rightAction={
          unreadCount > 0
            ? {
                icon: 'checkmark-done-outline',
                onPress: () => {
                  void handleMarkAllRead();
                },
              }
            : undefined
        }
      />

      <UnreadBanner
        unreadCount={unreadCount}
        onMarkAllRead={() => {
          void handleMarkAllRead();
        }}
      />

      <ApiStatusView
        status={notificationsStatus}
        placeholderItemStyle={{ minHeight: 96, borderRadius: 0 }}
        placeholderCount={5}
      >
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <NotificationItem
              notification={item}
              onPress={(notification) => {
                void handleNotificationPress(notification);
              }}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                void onRefresh();
              }}
              tintColor={colors.primary[500]}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon="notifications-off-outline"
              title={content('notifications.emptyTitle')}
              description={content('notifications.emptyDescription')}
            />
          }
          ItemSeparatorComponent={() => (
            <View
              style={[
                styles.separator,
                { backgroundColor: colors.border.default },
              ]}
            />
          )}
        />
      </ApiStatusView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  listContent: {
    flexGrow: 1,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border.default,
    marginLeft: 76,
  },
});

export default NotificationsScreen;
