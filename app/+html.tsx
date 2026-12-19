import { ScrollViewStyleReset } from 'expo-router/html';
import React from 'react';
import Colors from '@src/theme/colors';
import type { PropsWithChildren } from 'react';

// Brand-colored focus rings; low-specificity input rule lets component styles opt out.
const FOCUS_RING_CSS = `
[tabindex]:focus-visible, a:focus-visible, button:focus-visible {
  outline: 2px solid ${Colors.primary[500]};
  outline-offset: 3px;
}
:where(input, textarea):focus-visible {
  outline: 2px solid ${Colors.primary[500]}73;
  outline-offset: 0;
}
`;

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: FOCUS_RING_CSS }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
