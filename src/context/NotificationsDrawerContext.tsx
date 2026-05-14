import React, { createContext, useContext, useMemo } from 'react';
import { useGlobalSearchParams, usePathname, useRouter } from 'expo-router';
import type {
  NotificationsDrawerContextValue,
  NotificationsDrawerProviderProps,
} from './types';

const NotificationsDrawerContext =
  createContext<NotificationsDrawerContextValue | null>(null);

function NotificationsDrawerProvider({
  children,
}: NotificationsDrawerProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useGlobalSearchParams();
  const panel = params.panel;
  const isOpen = panel === 'notifications';

  const replaceParams = (nextParams: Record<string, string | string[]>) => {
    router.replace({
      pathname: pathname as never,
      params: nextParams,
    });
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

  const value = useMemo<NotificationsDrawerContextValue>(
    () => ({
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
    }),
    [close, isOpen, open],
  );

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
