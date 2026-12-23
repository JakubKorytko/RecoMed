import React from 'react';
import type { FileDropZoneProps } from './types';

/** Drag and drop exists only on web; see index.web.tsx. */
function FileDropZone({ children }: FileDropZoneProps) {
  return <>{children}</>;
}

export default FileDropZone;
