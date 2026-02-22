// ============ Notifications API ============
import APIEndpoint from '@api/APIEndpoint.internal';
import type { APITypes } from '@api';
import type { API, PaginatedResponse } from '@api/internal.types';

const notificationsApi = {
  $getNotifications: APIEndpoint('/notifications/').get<
    PaginatedResponse<APITypes.Notifications.Notification>,
    APITypes.Notifications.Notification[]
  >((data) => {
    if (!data) return [];
    return data.results.sort(
      (
        a: APITypes.Notifications.Notification,
        b: APITypes.Notifications.Notification,
      ) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }),

  $getUnreadCount: APIEndpoint('/notifications/unread_count/').get<
    { count: number },
    number
  >((data) => (data ? data.count : 0)),

  $markAsRead: APIEndpoint('/notifications/:notificationId/mark_as_read').post<
    undefined,
    { status: string } | { detail: string },
    boolean
  >((data) => !!data && 'status' in data && data.status === 'read'),

  $markAllAsRead: APIEndpoint('/notifications/mark_all_as_read/').post<
    undefined,
    { status: string } | { detail: string },
    boolean
  >((data) => !!data && 'status' in data && data.status === 'all_read'),
} as const satisfies API;

export default notificationsApi;
export type * as NotificationsTypes from './models';
