// ============ Notifications API ============
import bindRoutes from '@api/bindRoutes';
import { Auth } from '@api/APIWrappers';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';
import type { StatusResponse } from '@api/request.types';

// All notification routes require auth
const routes = bindRoutes({
  getNotifications: '/notifications/',
  getUnreadCount: '/notifications/unread_count/',
  markAsRead: '/notifications/:notificationId/mark_as_read/',
  markAllAsRead: '/notifications/mark_all_as_read/',
});

const transforms = {
  getNotifications: (
    data: PaginatedResponse<APITypes.Notifications.Notification> | null,
  ) => {
    if (!data) return [];
    return data.results.sort(
      (
        a: APITypes.Notifications.Notification,
        b: APITypes.Notifications.Notification,
      ) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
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
    PaginatedResponse<APITypes.Notifications.Notification>,
    APITypes.Notifications.Notification[]
  >(transforms.getNotifications),

  $getUnreadCount: routes.getUnreadCount.get<{ count: number }, number>(
    transforms.getUnreadCount,
  ),

  $markAsRead: routes.markAsRead.post<undefined, StatusResponse, boolean>(
    transforms.markAsRead,
  ),

  $markAllAsRead: routes.markAllAsRead.post<undefined, StatusResponse, boolean>(
    transforms.markAllAsRead,
  ),
}) satisfies API;

export default notificationsApi;
export type * as NotificationsTypes from './models';
