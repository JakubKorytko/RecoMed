// This is an example of a third-party store
// that you might need to integrate with React.

// If your app is fully built with React,
// we recommend using React state instead.

import { useSyncExternalStore } from 'react';

let devSettingsStore: {
  forcedOffline: boolean;
  forcedLoadingState: boolean;
} = {
  forcedOffline: false,
  forcedLoadingState: false,
};
let listeners: (() => void)[] = [];

const devSettings = {
  toggleForcedOffline(this: void) {
    devSettingsStore = {
      ...devSettingsStore,
      forcedOffline: !devSettingsStore.forcedOffline,
    };
    emitChange();
  },
  toggleForcedLoadingState(this: void) {
    devSettingsStore = {
      ...devSettingsStore,
      forcedLoadingState: !devSettingsStore.forcedLoadingState,
    };
    emitChange();
  },
  subscribe(this: void, listener: () => void) {
    listeners = [...listeners, listener];
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
  getSnapshot(this: void) {
    return devSettingsStore;
  },
  get store() {
    return devSettingsStore;
  },
};

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

interface DevSettingsContextType {
  forcedOffline: boolean;
  toggleForcedOffline: () => void;
  forcedLoadingState: boolean;
  toggleForcedLoadingState: () => void;
}

const useDevSettings = (): DevSettingsContextType => {
  const devSettingsStore = useSyncExternalStore(
    devSettings.subscribe,
    devSettings.getSnapshot,
  );

  return {
    forcedOffline: devSettingsStore.forcedOffline,
    toggleForcedOffline: devSettings.toggleForcedOffline,
    forcedLoadingState: devSettingsStore.forcedLoadingState,
    toggleForcedLoadingState: devSettings.toggleForcedLoadingState,
  };
};

export { useDevSettings, devSettings };
