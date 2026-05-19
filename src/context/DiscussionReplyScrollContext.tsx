import React, { createContext, useContext } from 'react';
import type {
  DiscussionReplyScrollContextValue,
  DiscussionReplyScrollProviderProps,
} from '@src/context/types';

const DiscussionReplyScrollContext =
  createContext<DiscussionReplyScrollContextValue | null>(null);

function DiscussionReplyScrollProvider({
  scrollView,
  getScrollOffset,
  targetReplyId,
  clearScrollTarget,
  children,
}: DiscussionReplyScrollProviderProps) {
  const value: DiscussionReplyScrollContextValue = {
    scrollView,
    getScrollOffset,
    targetReplyId,
    clearScrollTarget,
  };

  return (
    <DiscussionReplyScrollContext.Provider value={value}>
      {children}
    </DiscussionReplyScrollContext.Provider>
  );
}

function useDiscussionReplyScroll(): DiscussionReplyScrollContextValue | null {
  return useContext(DiscussionReplyScrollContext);
}

export { DiscussionReplyScrollProvider, useDiscussionReplyScroll };
