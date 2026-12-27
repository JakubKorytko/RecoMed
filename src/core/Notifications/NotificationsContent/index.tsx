import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import { useAppRouter } from '@navigation';
import FlatList from '@components/FlatList';
import Header from '@components/Header';
import ApiStatusView from '@components/ApiStatusView';
import EmptyState from '@components/EmptyState';
import NotificationItem from '#app/Notifications/NotificationItem';
import UnreadBanner from '#app/Notifications/UnreadBanner';
import { useTheme } from '@src/context/ThemeContext';
import { useContent } from '@src/context/ContentContext';
import { callAPI, useAPI, usePagedList } from '@api';
import {
  emitNotificationChange,
  subscribeToNotificationChanges,
} from '#app/Notifications/events';
import getNotificationRoute from '#app/Notifications/route';
import useResponsiveLayout from '@src/hooks/useResponsiveLayout';
import useOnChange from '@src/hooks/useOnChange';
import styles from './styles';
import type { NotificationListItem, NotificationsContentProps } from './types';

function NotificationsContent({
  embedded = false,
  onClose,
}: NotificationsContentProps) {
  const router = useAppRouter();
  const { colors } = useTheme();
  const { content } = useContent();
  const [notifications, setNotifications] = useState<NotificationListItem[]>(
    [],
  );
  const {
    items: loadedNotifications,
    status: notificationsStatus,
    loadMore,
    refresh: refetchNotifications,
    revalidate: revalidateNotifications,
  } = usePagedList<NotificationListItem>(
    'notifications$getNotificationsPage',
    'all',
    (page) => callAPI('notifications$getNotificationsPage', { page }),
  );
  const { value: unreadCount, revalidate: revalidateUnreadCount } = useAPI(
    'notifications$getUnreadCount',
    { placeholder: 0 },
  );
  const [refreshing, setRefreshing] = useState(false);
  const { isWide } = useResponsiveLayout();

  useOnChange([loadedNotifications], () =>
    setNotifications(loadedNotifications),
  );

  useEffect(() => {
    // A visible reload would leave fading skeletons on the screen a notification opens.
    return subscribeToNotificationChanges(() => {
      void revalidateNotifications();
      void revalidateUnreadCount();
    });
  }, [revalidateNotifications, revalidateUnreadCount]);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchNotifications();
    await revalidateUnreadCount();
    setRefreshing(false);
  };

  const handleNotificationPress = async (
    notification: NotificationListItem,
  ) => {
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

    const route = getNotificationRoute(notification, isWide);
    if (route) {
      onClose?.();
      router.push(route);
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

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      {embedded ? (
        <View
          style={[
            styles.embeddedHeader,
            { borderBottomColor: colors.border.default },
          ]}
        >
          <Text style={[styles.embeddedTitle, { color: colors.text.primary }]}>
            {content('notifications.title')}
          </Text>
          <View style={styles.embeddedActions}>
            {unreadCount > 0 ? (
              <TouchableOpacity
                onPress={() => {
                  void handleMarkAllRead();
                }}
                style={styles.embeddedActionButton}
              >
                <Ionicons
                  name="checkmark-done-outline"
                  size={22}
                  color={colors.text.primary}
                />
              </TouchableOpacity>
            ) : null}
            {onClose ? (
              <TouchableOpacity
                onPress={onClose}
                style={styles.embeddedActionButton}
              >
                <Ionicons name="close" size={22} color={colors.text.primary} />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      ) : (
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
      )}

      <View
        style={
          !embedded && isWide
            ? [styles.pageColumn, { borderColor: colors.border.default }]
            : styles.listWrapper
        }
      >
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
          viewStyle={styles.listWrapper}
        >
          <FlatList
            style={styles.listWrapper}
            showsVerticalScrollIndicator={isWide}
            data={notifications}
            onEndReached={() => {
              void loadMore();
            }}
            onEndReachedThreshold={0.5}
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
    </View>
  );
}

export default NotificationsContent;
