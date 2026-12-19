import type React from 'react';

type FormLayoutProps = {
  title: string;
  // Content width cap on wide layouts.
  maxWidth?: number;
  onBack: () => void;
  // Left column on wide layouts, first block on narrow ones.
  primary: React.ReactNode;
  secondary: React.ReactNode;
  submitLabel: string;
  submitting: boolean;
  onSubmit: () => void;
};

type ContentFrame = { x: number; width: number };

export type { ContentFrame, FormLayoutProps };
