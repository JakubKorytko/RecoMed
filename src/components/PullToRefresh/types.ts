import type { ReactElement, ReactNode } from 'react';
import type { RefreshControlProps } from 'react-native';

type PullToRefreshProps = {
  refreshControl?: ReactElement<RefreshControlProps>;
  children: ReactNode;
};

export type { PullToRefreshProps };
