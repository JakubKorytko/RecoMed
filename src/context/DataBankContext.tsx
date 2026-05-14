import React, { createContext, useContext } from 'react';
import { useAPI } from '@api';
import type { DataBankContextType, DataBankProviderProps } from './types';

const DataBankContext = createContext<DataBankContextType | undefined>(
  undefined,
);

const DataBankProvider = ({ children }: DataBankProviderProps) => {
  const {
    value: currentUser,
    status: currentUserStatus,
    refresh: refreshCurrentUser,
  } = useAPI('user$getCurrentUser');

  return (
    <DataBankContext.Provider
      value={{ currentUser, currentUserStatus, refreshCurrentUser }}
    >
      {children}
    </DataBankContext.Provider>
  );
};

const useDataBank = (): DataBankContextType => {
  const context = useContext(DataBankContext);
  if (context === undefined) {
    throw new Error('useDataBank must be used within a DataBankProvider');
  }

  return context;
};

export default DataBankProvider;

export { useDataBank };
