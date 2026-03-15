import React, { createContext, useContext } from 'react';
import useNewCaseForm from '#app/CaseNew/Context/useNewCaseForm';
import type { UseNewCaseFormReturn } from '#app/CaseNew/Context/useNewCaseForm.types';

const CaseNewContext = createContext<UseNewCaseFormReturn | null>(null);

function CaseNewProvider({ children }: { children: React.ReactNode }) {
  const value = useNewCaseForm();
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
