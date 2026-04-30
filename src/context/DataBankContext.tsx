import React, { createContext, useContext } from 'react';
import { useAPI } from '@api';
import type { APITypes, APIStatusValue } from '@api';
import type { ReactNode } from 'react';

interface DataBankContextType {
  currentUser: APITypes.User.User | null;
  currentUserStatus: APIStatusValue;
  refreshCurrentUser: () => Promise<void>;
}

const DataBankContext = createContext<DataBankContextType | undefined>(
  undefined,
);

interface DataBankProviderProps {
  children: ReactNode;
}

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
