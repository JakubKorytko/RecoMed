import type { ReactNode } from 'react';
import type React from 'react';
import type { ScrollViewRef } from '@components/ScrollView/types';

type DetailWideLayoutProps = {
  details: ReactNode;
  thread: ReactNode;
  composer: ReactNode;
  setThreadScrollView: (scrollView: ScrollViewRef | null) => void;
  onThreadScroll?: (offsetY: number) => void;
  threadBorderColor: string;
  threadBackgroundColor: string;
  composerBorderColor: string;
  composerBackgroundColor: string;
};

type ThreadPaneLayoutProviderProps = {
  contentWidth: number | null;
  children: React.ReactNode;
};

export type { DetailWideLayoutProps, ThreadPaneLayoutProviderProps };
