import { ScrollViewStyleReset } from 'expo-router/html';
import React from 'react';
import Colors from '@src/theme/colors';
import type { PropsWithChildren } from 'react';

// Dark page background avoids a white flash before the app mounts; iOS Safari zooms into inputs under 16px; focus rings use the brand color.
const FOCUS_RING_CSS = `
html, body { background-color: ${Colors.background.primary}; }
/* The reset hides body overflow, which also turns off the browser's pull to reload. */
body { overflow: visible; }
[tabindex]:focus-visible, a:focus-visible, button:focus-visible {
  outline: 2px solid ${Colors.primary[500]};
  outline-offset: 3px;
}
@supports (-webkit-touch-callout: none) {
  input, textarea, select { font-size: 16px !important; }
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
        <style>{FOCUS_RING_CSS}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
