import React, { createContext, useContext } from 'react';
import { useGlobalSearchParams, usePathname } from 'expo-router';
import { useAppRouter } from '@navigation';
import type { Href } from 'expo-router';
import type { KeepFetchedDataOption } from '@api';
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
  const pathname = usePathname();
  const params = useGlobalSearchParams();
  const panel = params.panel;
  const isOpen = panel === 'notifications';

  const replaceParams = (
    nextParams: Record<string, string | string[]>,
    keepFetchedData: KeepFetchedDataOption = true,
  ) => {
    router.replace(
      // usePathname() is a plain string, typed routes only know the literal paths
      { pathname, params: nextParams } as Href,
      { keepFetchedData },
    );
  };

  const open = () => {
    replaceParams({
      ...params,
      panel: 'notifications',
    });
  };

  const close = () => {
    const { panel: _panel, ...rest } = params;
    replaceParams(rest);
  };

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
