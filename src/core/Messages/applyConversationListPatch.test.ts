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

it('keeps the order when a chat is only marked as read', () => {
  const older = {
    ...conversation,
    id: 4,
    unreadCount: 2,
    updatedAt: '2026-05-03T15:00:00.000Z',
    lastMessage: {
      id: 7,
      senderId: 2,
      content: 'Hi',
      createdAt: '2026-05-03T17:00:00.000Z',
    },
  };

  const result = applyConversationListPatch(
    [conversation, older],
    { conversationId: '4', unreadCount: 0 },
    { activeConversationId: '4', currentUserId: 1 },
  );

  expect(result.map((item) => item.id)).toEqual([3, 4]);
});

it('patches a conversation that has no messages yet', () => {
  const empty = {
    ...conversation,
    lastMessage: null,
  } as unknown as APITypes.Messages.Conversation;
  const [updated] = applyConversationListPatch(
    [empty],
    { conversationId: '3', unreadCount: 0 },
    { currentUserId: 1, activeConversationId: '3' },
  );
  expect(updated.updatedAt).toBe(conversation.updatedAt);
});
