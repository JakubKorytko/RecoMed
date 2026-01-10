// ============ Notifications API ============
import { simulateAPIOperation } from '@api/helpers';
import mockNotifications from './data';
import type { API } from '@api/types';
import type { Notification } from '@src/types/misc';

const notificationsApi = {
  $getNotifications: async (): Promise<Notification[]> => {
    await simulateAPIOperation(400);
    return mockNotifications.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },

  $getUnreadCount: async (): Promise<number> => {
    await simulateAPIOperation(200);
    return mockNotifications.filter((n) => !n.isRead).length;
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
