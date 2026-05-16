type ConversationListChangeListener = () => void;

const listeners = new Set<ConversationListChangeListener>();

const emitConversationListChange = () => {
  listeners.forEach((listener) => {
    listener();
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
