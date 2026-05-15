import type { ChatListModel } from '#app/Chat/ChatMessages/types';
import type { APITypes } from '@api';

/** Default FlatList `initialNumToRender` is 10; a second batch mounts into the viewport and blinks (especially inverted chat). */
const CHAT_INITIAL_RENDER_CAP = 55;
const CHAT_MAX_RENDER_BATCH = 25;
const CHAT_LIST_WINDOW_SIZE = 25;

function messagesListFingerprint(msgs: APITypes.Messages.Message[]): string {
  if (msgs.length === 0) {
    return '';
  }
  return `${msgs.length}:${msgs.map((m) => `${m.id}:${m.status}`).join(',')}`;
}

function buildListModel(msgs: APITypes.Messages.Message[]): ChatListModel {
  return {
    fingerprint: messagesListFingerprint(msgs),
    inverted: [...msgs].reverse(),
    olderNeighbor: buildOlderNeighborByMessageId(msgs),
  };
}

function buildOlderNeighborByMessageId(
  msgs: APITypes.Messages.Message[],
): Map<number, APITypes.Messages.Message | undefined> {
  const olderNeighborById = new Map<
    number,
    APITypes.Messages.Message | undefined
  >();
  for (let i = 0; i < msgs.length; i++) {
    olderNeighborById.set(msgs[i].id, i > 0 ? msgs[i - 1] : undefined);
  }
  return olderNeighborById;
}

function messageNeedsDateHeader(
  currentMsg: APITypes.Messages.Message,
  prevMsg?: APITypes.Messages.Message,
): boolean {
  if (!prevMsg) return true;
  const currentDate = new Date(currentMsg.createdAt).toDateString();
  const prevDate = new Date(prevMsg.createdAt).toDateString();
  return currentDate !== prevDate;
}

export {
  messagesListFingerprint,
  buildListModel,
  buildOlderNeighborByMessageId,
  messageNeedsDateHeader,
  CHAT_INITIAL_RENDER_CAP,
  CHAT_MAX_RENDER_BATCH,
  CHAT_LIST_WINDOW_SIZE,
};
