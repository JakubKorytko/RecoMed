import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@src/theme/colors";
import Sizes from "@src/theme/sizes";
import Typography from "@src/theme/typography";
import { useTheme } from "@src/context/ThemeContext";
import Header from "@components/Header";
import LoadingSpinner from "@components/LoadingSpinner";
import EmptyState from "@components/EmptyState";
import { callAPI, useAPI } from "@api";
import { formatDateAndTime } from "@src/utils/formatters";
import type { Notification } from "@src/types/misc";

function NotificationsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [APINotifications, refetchNotifications, areNotificationsLoading] =
    useAPI("notifications$getNotifications", []);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (APINotifications) {
      setNotifications(APINotifications);
    }
  }, [APINotifications]);

  const notificationConfig: Record<
    string,
    { icon: keyof typeof Ionicons.glyphMap; color: string }
  > = {
    case_comment: { icon: "chatbubble", color: colors.primary[500] },
    discussion_reply: { icon: "chatbubbles", color: colors.secondary[500] },
    mention: { icon: "at", color: colors.info },
    case_update: { icon: "folder", color: colors.success },
    new_message: { icon: "mail", color: colors.warning },
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await refetchNotifications();
    setRefreshing(false);
  };

  const handleNotificationPress = async (notification: Notification) => {
    // Mark as read
    await callAPI("notifications$markAsRead", notification.id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === notification.id ? { ...n, isRead: true } : n)),
    );

    // Navigate based on type
    switch (notification.type) {
      case "case_comment":
      case "case_update":
        router.push(`/case/${notification.relatedId}`);
        break;
      case "discussion_reply":
      case "mention":
        router.push(`/discussion/${notification.relatedId}`);
        break;
      case "new_message":
        router.push(`/chat/${notification.relatedId}`);
        break;
    }
  };

  const handleMarkAllRead = async () => {
    await callAPI("notifications$markAllAsRead");
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const renderNotification = ({ item }: { item: Notification }) => {
    const config = notificationConfig[item.type] || {
      icon: "notifications",
      color: colors.neutral[400],
    };

    return (
      <TouchableOpacity
        style={[
          styles.notificationItem,
          { backgroundColor: colors.background.primary },
          !item.isRead && { backgroundColor: colors.background.secondary },
        ]}
        onPress={() => {
          void handleNotificationPress(item);
        }}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: config.color + "20" },
          ]}
        >
          <Ionicons name={config.icon} size={20} color={config.color} />
        </View>
        <View style={styles.content}>
          <Text
            style={[
              styles.title,
              { color: colors.text.primary },
              !item.isRead && styles.unreadTitle,
            ]}
          >
            {item.title}
          </Text>
          <Text
            style={[styles.body, { color: colors.text.secondary }]}
            numberOfLines={2}
          >
            {item.body}
          </Text>
          <Text style={[styles.time, { color: colors.text.tertiary }]}>
            {formatDateAndTime(item.createdAt, "relativeDate")}
          </Text>
        </View>
        {!item.isRead && (
          <View
            style={[styles.unreadDot, { backgroundColor: colors.primary[500] }]}
          />
        )}
      </TouchableOpacity>
    );
  };

  if (areNotificationsLoading) {
    return <LoadingSpinner fullScreen message="Loading notifications..." />;
  }

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background.primary }]}
    >
      <Header
        title="Notifications"
        showBack
        onBack={() => router.back()}
        rightAction={
          unreadCount > 0
            ? {
                icon: "checkmark-done-outline",
                onPress: () => {
                  void handleMarkAllRead();
                },
              }
            : undefined
        }
      />

      {unreadCount > 0 && (
        <View
          style={[
            styles.unreadBanner,
            {
              backgroundColor: colors.primary[500] + "15",
              borderBottomColor: colors.border.default,
            },
          ]}
        >
          <Text
            style={[styles.unreadBannerText, { color: colors.primary[500] }]}
          >
            {unreadCount} unread notification{unreadCount > 1 ? "s" : ""}
          </Text>
          <TouchableOpacity
            onPress={() => {
              void handleMarkAllRead();
            }}
          >
            <Text style={[styles.markAllText, { color: colors.primary[500] }]}>
              Mark all as read
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotification}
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
            title="No notifications"
            description="You're all caught up! We'll notify you when there's activity."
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  unreadBanner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.primary[500] + "15",
    paddingHorizontal: Sizes.spacing.lg,
    paddingVertical: Sizes.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.default,
  },
  unreadBannerText: {
    ...Typography.label.md,
    color: Colors.primary[400],
  },
  markAllText: {
    ...Typography.label.md,
    color: Colors.primary[500],
  },
  listContent: {
    flexGrow: 1,
  },
  notificationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: Sizes.spacing.lg,
    backgroundColor: Colors.background.primary,
  },
  unreadItem: {
    backgroundColor: Colors.background.secondary,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Sizes.spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    ...Typography.title.sm,
    color: Colors.text.primary,
    marginBottom: 4,
  },
  unreadTitle: {
    fontWeight: "700",
  },
  body: {
    ...Typography.body.md,
    color: Colors.text.secondary,
    marginBottom: Sizes.spacing.xs,
  },
  time: {
    ...Typography.body.sm,
    color: Colors.text.tertiary,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary[500],
    marginLeft: Sizes.spacing.sm,
    marginTop: 6,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border.default,
    marginLeft: 76,
  },
});

export default NotificationsScreen;
