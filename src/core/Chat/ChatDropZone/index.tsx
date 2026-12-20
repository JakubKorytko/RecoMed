import React from 'react';
import type { ChatDropZoneProps } from './types';

/** Drag and drop exists only on web; see index.web.tsx. */
function ChatDropZone({ children }: ChatDropZoneProps) {
  return <>{children}</>;
}

export default ChatDropZone;
