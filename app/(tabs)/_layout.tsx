import React from 'react';
import { Tabs, useIsFocused } from 'expo-router';
import ErrorBoundary from '@components/ErrorBoundary';
import type { ReactNode } from 'react';

// A hidden tab is dropped, so a revisit loads fresh data.
function FocusedOnly({ children }: { children: ReactNode }) {
  return useIsFocused() ? children : null;
}

function TabLayout() {
  return (
    <Tabs
      // The browser Back button walks through every tab visit.
      backBehavior="fullHistory"
      tabBar={() => null}
      screenOptions={{ headerShown: false }}
      screenLayout={({ children }) => (
        <FocusedOnly>
          <ErrorBoundary>{children}</ErrorBoundary>
        </FocusedOnly>
      )}
    />
  );
}

export default TabLayout;
