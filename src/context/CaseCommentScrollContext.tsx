import React, { createContext, useContext } from 'react';
import type {
  CaseCommentScrollContextValue,
  CaseCommentScrollProviderProps,
} from '@src/context/types';

const CaseCommentScrollContext =
  createContext<CaseCommentScrollContextValue | null>(null);

function CaseCommentScrollProvider({
  scrollView,
  targetCommentId,
  clearScrollTarget,
  children,
}: CaseCommentScrollProviderProps) {
  const value: CaseCommentScrollContextValue = {
    scrollView,
    targetCommentId,
    clearScrollTarget,
  };

  return (
    <CaseCommentScrollContext.Provider value={value}>
      {children}
    </CaseCommentScrollContext.Provider>
  );
}

function useCaseCommentScroll(): CaseCommentScrollContextValue | null {
  return useContext(CaseCommentScrollContext);
}

export { CaseCommentScrollProvider, useCaseCommentScroll };
