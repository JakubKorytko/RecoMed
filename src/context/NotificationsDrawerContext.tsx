import React, { createContext, useContext } from 'react';
import { useGlobalSearchParams } from 'expo-router';
import { useAppRouter } from '@navigation';
import type {
  NotificationsDrawerContextValue,
  NotificationsDrawerProviderProps,
} from './types';

const NotificationsDrawerContext =
  createContext<NotificationsDrawerContextValue | null>(null);

function NotificationsDrawerProvider({
  children,
}: NotificationsDrawerProviderProps) {
  const router = useAppRouter();
  const isOpen = useGlobalSearchParams().panel === 'notifications';

  // Changing params in place keeps the screen under the drawer mounted.
  const open = () => router.setParams({ panel: 'notifications' });
  const close = () => router.setParams({ panel: undefined });

  const value: NotificationsDrawerContextValue = {
    isOpen,
    open,
    close,
    toggle: () => {
      if (isOpen) {
        close();
        return;
      }
      open();
    },
  };

  return (
    <NotificationsDrawerContext.Provider value={value}>
      {children}
    </NotificationsDrawerContext.Provider>
  );
}

function useNotificationsDrawer() {
  const context = useContext(NotificationsDrawerContext);
  if (!context) {
    throw new Error(
      'useNotificationsDrawer must be used within a NotificationsDrawerProvider',
    );
  }
  return context;
}

export { NotificationsDrawerProvider, useNotificationsDrawer };
