import type { ReactNode } from 'react';
import type { APIStatusValue } from '@api';

type ApiStatusViewProps = {
  status: APIStatusValue;
  children?: ReactNode;
  loadingMessage?: string;
  offlineMessage?: string;
  failedMessage?: string;
  fatalMessage?: string;
  idleFallback?: ReactNode;
};

export type { ApiStatusViewProps };
