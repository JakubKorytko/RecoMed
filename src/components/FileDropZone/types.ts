import type { ReactNode } from 'react';
import type { ChatFile } from '#app/Chat/types';

type FileDropZoneProps = {
  children: ReactNode;
  onFiles: (files: ChatFile[]) => void;
  label: string;
  /** Fills the parent; otherwise the zone is as tall as its content. */
  fill?: boolean;
};

export type { FileDropZoneProps };
