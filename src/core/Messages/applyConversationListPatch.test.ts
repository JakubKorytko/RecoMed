import applyConversationListPatch from './applyConversationListPatch';
import type { APITypes } from '@api';

const conversation: APITypes.Messages.Conversation = {
  id: 3,
  participants: [],
  unreadCount: 0,
  updatedAt: '2026-05-03T16:00:00.000Z',
};

it('marks a file-only message so the preview can name it', () => {
  const [updated] = applyConversationListPatch(
    [conversation],
    {
      conversationId: '3',
      lastMessage: {
        id: 9,
        senderId: 1,
        content: '',
        createdAt: '2026-05-03T16:01:00.000Z',
        attachments: [{}],
      },
    },
    { activeConversationId: '3', currentUserId: 1 },
  );

  expect(updated.lastMessage?.hasAttachments).toBe(true);
});
