// ============ Notifications API ============
import { Auth } from '@api/APIWrappers';
import bindRoutes from '@api/helpers/bindRoutes';
import type { Notification } from './models';
import type { API, PaginatedResponse } from '@api/types/internal.types';
import type { StatusResponse } from '@api/types/request.types';

// All notification routes require auth
const routes = bindRoutes({
  getNotificationsPage: '/notifications/?page=:page',
  getUnreadCount: '/notifications/unread_count/',
  markAsRead: '/notifications/:notificationId/mark_as_read/',
  markAllAsRead: '/notifications/mark_all_as_read/',
});

const transforms = {
  getUnreadCount: (data: { count: number } | null) => (data ? data.count : 0),
  markAsRead: (data: StatusResponse | null) =>
    !!data && 'status' in data && data.status === 'read',
  markAllAsRead: (data: StatusResponse | null) =>
    !!data && 'status' in data && data.status === 'all_read',
};

// All notification endpoints require auth
const notificationsApi = Auth({
  $getNotificationsPage:
    routes.getNotificationsPage.get<PaginatedResponse<Notification>>(),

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
