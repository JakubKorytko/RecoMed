import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAPI } from '@api';
import Storage from '@src/Storage';
import type { DataBankContextType, DataBankProviderProps } from './types';

const DataBankContext = createContext<DataBankContextType | undefined>(
  undefined,
);

const DataBankProvider = ({ children }: DataBankProviderProps) => {
  const [hasStoredToken, setHasStoredToken] = useState<boolean | null>(null);

  useEffect(() => {
    const loadTokenState = async () => {
      const token = await Storage.getItem(Storage.keys.authToken);
      setHasStoredToken(Boolean(token));
    };
    void loadTokenState();
  }, []);

  const {
    value: currentUser,
    status: currentUserStatus,
    refresh: refreshCurrentUserFromApi,
  } = useAPI('user$getCurrentUser', {
    skip: hasStoredToken !== true,
  });

  const refreshCurrentUser = async () => {
    const token = await Storage.getItem(Storage.keys.authToken);
    const hasToken = Boolean(token);
    setHasStoredToken(hasToken);
    if (!hasToken) {
      return;
    }
    await refreshCurrentUserFromApi();
  };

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
