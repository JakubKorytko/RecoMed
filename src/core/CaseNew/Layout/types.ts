import type { ReactNode } from 'react';

type CaseNewLayoutProps = {
  title: string;
  onBack: () => void;
  bottomInset: number;
  children: ReactNode;
  footer: ReactNode;
};

export type { CaseNewLayoutProps };
