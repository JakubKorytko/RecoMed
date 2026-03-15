import type { ReactNode } from 'react';

type NewDiscussionLayoutProps = {
  title: string;
  onBack: () => void;
  bottomInset: number;
  children: ReactNode;
  footer: ReactNode;
};

export type { NewDiscussionLayoutProps };
