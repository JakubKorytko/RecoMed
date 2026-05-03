import React, { createContext, useContext } from 'react';
import useNewCaseForm from '#app/CaseNew/Context/useNewCaseForm';
import type { UseNewCaseFormReturn } from '#app/CaseNew/Context/useNewCaseForm.types';
import type { APITypes } from '@api';

const CaseNewContext = createContext<UseNewCaseFormReturn | null>(null);

function CaseNewProvider({
  children,
  initialCase = null,
}: {
  children: React.ReactNode;
  // Accept `undefined` to represent "edit requested but data pending";
  // keep `null` to mean create mode and object to mean edit-with-data.
  initialCase?: APITypes.Cases.MedicalCase | null;
}) {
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
