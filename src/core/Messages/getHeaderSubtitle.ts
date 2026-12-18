import { APIStatus } from '@api';
import type { APIStatusValue, APITypes } from '@api';
import type { ContentContextType } from '@src/context/types';

/** Blank until the list is loaded so a failed load never reads as "all caught up". */
function getHeaderSubtitle(
  status: APIStatusValue,
  conversations: APITypes.Messages.Conversation[],
  content: ContentContextType['content'],
): string {
  if (status !== APIStatus.success) return '';
  const unreadCount = conversations.reduce((sum, c) => sum + c.unreadCount, 0);
  return unreadCount > 0
    ? content('chat.messages.unreadCount', unreadCount)
    : content('chat.messages.allCaughtUp');
}

export default getHeaderSubtitle;
