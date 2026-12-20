import type { ReactNode } from 'react';
import type { ChatFile } from '#app/Chat/types';

type ChatDropZoneProps = {
  children: ReactNode;
  onFile: (file: ChatFile) => void;
};

export type { ChatDropZoneProps };
