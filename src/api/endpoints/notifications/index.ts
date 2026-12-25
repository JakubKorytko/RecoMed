// ============ Notifications API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type { Notification } from './models';
import type { API, PaginatedResponse } from '@api/types/internal.types';
import type { StatusResponse } from '@api/types/request.types';

// All notification routes require auth
const routes = bindRoutes({
  getNotifications: '/notifications/',
  getUnreadCount: '/notifications/unread_count/',
  markAsRead: '/notifications/:notificationId/mark_as_read/',
  markAllAsRead: '/notifications/mark_all_as_read/',
});

const transforms = {
  getNotifications: (data: PaginatedResponse<Notification> | null) => {
    if (!data) return [];
    return data.results.sort(
      (a: Notification, b: Notification) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },
  getUnreadCount: (data: { count: number } | null) => (data ? data.count : 0),
  markAsRead: (data: StatusResponse | null) =>
    !!data && 'status' in data && data.status === 'read',
  markAllAsRead: (data: StatusResponse | null) =>
    !!data && 'status' in data && data.status === 'all_read',
};

// All notification endpoints require auth
const notificationsApi = Auth({
  $getNotifications: routes.getNotifications.get<
    PaginatedResponse<Notification>,
    Notification[]
  >({ transform: transforms.getNotifications }),

  $getUnreadCount: routes.getUnreadCount.get<{ count: number }, number>({
    transform: transforms.getUnreadCount,
  }),

  $markAsRead: routes.markAsRead.post<undefined, StatusResponse, boolean>({
    transform: transforms.markAsRead,
  }),

  $markAllAsRead: routes.markAllAsRead.post<undefined, StatusResponse, boolean>(
    { transform: transforms.markAllAsRead },
  ),
}) satisfies API;

export default notificationsApi;
export type * as NotificationsTypes from './models';
