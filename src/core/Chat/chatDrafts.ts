import { useSyncExternalStore } from 'react';
import type { SetStateAction } from 'react';
import type { ChatFile } from '#app/Chat/types';

type ChatDraft = { message: string; attachments: ChatFile[] };

// Kept outside the thread, which is mounted again when the layout changes between narrow and wide.
const drafts = new Map<string, ChatDraft>();
const listeners = new Set<() => void>();
const EMPTY_DRAFT: ChatDraft = { message: '', attachments: [] };

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const resolve = <T>(update: SetStateAction<T>, previous: T) =>
  typeof update === 'function' ? (update as (value: T) => T)(previous) : update;

function useChatDraft(key: string) {
  const read = () => drafts.get(key) ?? EMPTY_DRAFT;
  const draft = useSyncExternalStore(subscribe, read, read);

  const write = (change: Partial<ChatDraft>) => {
    drafts.set(key, { ...read(), ...change });
    listeners.forEach((listener) => listener());
  };

  return {
    message: draft.message,
    attachments: draft.attachments,
    setMessage: (update: SetStateAction<string>) =>
      write({ message: resolve(update, read().message) }),
    setAttachments: (update: SetStateAction<ChatFile[]>) =>
      write({ attachments: resolve(update, read().attachments) }),
  };
}

export default useChatDraft;
