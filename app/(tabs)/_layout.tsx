import React from 'react';
import { Tabs, useIsFocused } from 'expo-router';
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
      screenLayout={({ children }) => <FocusedOnly>{children}</FocusedOnly>}
    />
  );
}

export default TabLayout;
