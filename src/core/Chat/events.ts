import type { ConversationListPatch } from '#app/Messages/types';

type ConversationListChangeListener = (patch?: ConversationListPatch) => void;

const listeners = new Set<ConversationListChangeListener>();

const emitConversationListChange = (patch?: ConversationListPatch) => {
  listeners.forEach((listener) => {
    listener(patch);
  });
};

const subscribeToConversationListChanges = (
  listener: ConversationListChangeListener,
) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

export { emitConversationListChange, subscribeToConversationListChanges };
