import React, { createContext, useContext } from 'react';
import { useAPI } from '@api';
import type { User } from '@src/types/user';
import type { ReactNode } from 'react';

interface DataBankContextType {
  currentUser: User | null;
}

const DataBankContext = createContext<DataBankContextType | undefined>(
  undefined,
);

interface DataBankProviderProps {
  children: ReactNode;
}

const DataBankProvider = ({ children }: DataBankProviderProps) => {
  const [currentUser] = useAPI('user$getCurrentUser');

  return (
    <DataBankContext.Provider value={{ currentUser }}>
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
