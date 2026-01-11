// ============ Notifications API ============
import { simulateAPIOperation } from '@api/helpers';
import notifications from '@api/db/notifications';
import type { APITypes } from '@api';
import type { API } from '@api/internal.types';

const notificationsApi = {
  $getNotifications: async (): Promise<
    APITypes.Notifications.Notification[]
  > => {
    await simulateAPIOperation(400);
    return notifications.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },

  $getUnreadCount: async (): Promise<number> => {
    await simulateAPIOperation(200);
    return notifications.filter((n) => !n.isRead).length;
  },

  $markAsRead: async (notificationId: string): Promise<boolean> => {
    await simulateAPIOperation(200, notificationId);
    return true;
  },

  $markAllAsRead: async (): Promise<boolean> => {
    await simulateAPIOperation(300);
    return true;
  },
} as const satisfies API;

export default notificationsApi;
export type * as NotificationsTypes from './models';
