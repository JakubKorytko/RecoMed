import type { ReactNode } from 'react';

type NewDiscussionLayoutProps = {
  title: string;
  onBack: () => void;
  children: ReactNode;
  footer: ReactNode;
};

export type { NewDiscussionLayoutProps };
