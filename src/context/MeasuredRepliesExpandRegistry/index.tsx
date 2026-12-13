import {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from 'react';
import type React from 'react';
import type {
  MeasuredRepliesExpandRegistry,
  MeasuredRepliesListener,
} from './types';

function createMeasuredRepliesExpandRegistry(): MeasuredRepliesExpandRegistry {
  const expandedByKey = new Map<string, boolean>();
  const listeners = new Set<MeasuredRepliesListener>();

  const notify = () => {
    listeners.forEach((l) => {
      l();
    });
  };

  return {
    get: (key: string): boolean => expandedByKey.get(key) ?? false,
    set: (key: string, value: boolean): void => {
      if (expandedByKey.get(key) === value) {
        return;
      }
      expandedByKey.set(key, value);
      notify();
    },
    subscribe: (onStoreChange: MeasuredRepliesListener) => {
      listeners.add(onStoreChange);
      return () => {
        listeners.delete(onStoreChange);
      };
    },
  };
}

const MeasuredRepliesExpandRegistryContext =
  createContext<MeasuredRepliesExpandRegistry | null>(null);

function MeasuredRepliesExpandProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [registry] = useState(() => createMeasuredRepliesExpandRegistry());

  return (
    <MeasuredRepliesExpandRegistryContext.Provider value={registry}>
      {children}
    </MeasuredRepliesExpandRegistryContext.Provider>
  );
}

function useMeasuredRepliesExpandRegistry(): MeasuredRepliesExpandRegistry {
  const ctx = useContext(MeasuredRepliesExpandRegistryContext);
  if (!ctx) {
    throw new Error(
      'MeasuredRepliesExpandSection requires MeasuredRepliesExpandProvider',
    );
  }
  return ctx;
}

function useOptionalMeasuredRepliesExpandRegistry(): MeasuredRepliesExpandRegistry | null {
  return useContext(MeasuredRepliesExpandRegistryContext);
}

function useSyncedRepliesExpanded(
  storageKey: string,
): readonly [boolean, (next: boolean | ((prev: boolean) => boolean)) => void] {
  const registry = useMeasuredRepliesExpandRegistry();
  const expanded = useSyncExternalStore(
    registry.subscribe,
    () => registry.get(storageKey),
    () => registry.get(storageKey),
  );

  const setExpanded = (next: boolean | ((prev: boolean) => boolean)) => {
    const prev = registry.get(storageKey);
    const resolved = typeof next === 'function' ? next(prev) : next;
    registry.set(storageKey, resolved);
  };

  return [expanded, setExpanded] as const;
}

export {
  MeasuredRepliesExpandProvider,
  useOptionalMeasuredRepliesExpandRegistry,
  useSyncedRepliesExpanded,
};
export {
  caseRepliesExpandKey,
  discussionRepliesExpandKey,
} from './repliesExpandKeys';

export { default as useScrollToThreadTarget } from './useScrollToThreadTarget';
