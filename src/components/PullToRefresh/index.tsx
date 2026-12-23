import React from 'react';
import type { PullToRefreshProps } from './types';

/** Native scroll views handle the refresh control themselves; see index.web.tsx. */
function PullToRefresh({ children }: PullToRefreshProps) {
  return <>{children}</>;
}

export default PullToRefresh;
