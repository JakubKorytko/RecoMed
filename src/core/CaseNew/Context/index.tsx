import React, { createContext, useContext } from 'react';
import useNewCaseForm from './useNewCaseForm';
import type { UseNewCaseFormReturn } from './useNewCaseForm/types';
import type { CaseNewProviderProps } from './types';

const CaseNewContext = createContext<UseNewCaseFormReturn | null>(null);

function CaseNewProvider({
  children,
  initialCase = null,
}: CaseNewProviderProps) {
  const value = useNewCaseForm(initialCase);

  return (
    <CaseNewContext.Provider value={value}>{children}</CaseNewContext.Provider>
  );
}

function useCaseNew() {
  const context = useContext(CaseNewContext);
  if (!context) {
    throw new Error('useCaseNew must be used within CaseNewProvider');
  }
  return context;
}

export { CaseNewProvider, useCaseNew };
