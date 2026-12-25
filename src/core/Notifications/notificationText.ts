import type { APITypes } from '@api';
import type { ContentContextType } from '@src/context/types';

type Notification = APITypes.Notifications.Notification;
type Content = ContentContextType['content'];

const notificationTitle = (
  { type, actorName }: Notification,
  content: Content,
) => {
  if (type === 'followedCase' || type === 'followedDiscussion') {
    return content(`notifications.${type}`, actorName);
  }
  const key = type === 'ai.export_ready' ? 'aiExportReady' : type;
  return content(`notifications.titles.${key}`);
};

const notificationBody = (
  { type, params, body }: Notification,
  content: Content,
) => {
  if (params.target) return content(`notifications.reports.${params.target}`);
  if (type === 'ai.export_ready') {
    return content('notifications.exportReady', params.job ?? 0);
  }
  if (type === 'newMessage' && !body) {
    return content('notifications.attachment');
  }
  return body;
};

export { notificationBody, notificationTitle };
