import React, { createContext, useContext } from 'react';
import type { ThreadPaneLayoutProviderProps } from './types';

const ThreadPaneLayoutContext = createContext<number | null>(null);

function ThreadPaneLayoutProvider({
  contentWidth,
  children,
}: ThreadPaneLayoutProviderProps) {
  return (
    <ThreadPaneLayoutContext.Provider value={contentWidth}>
      {children}
    </ThreadPaneLayoutContext.Provider>
  );
}

function useThreadPaneContentWidth(): number | null {
  return useContext(ThreadPaneLayoutContext);
}

export { ThreadPaneLayoutProvider, useThreadPaneContentWidth };
