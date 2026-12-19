import type React from 'react';

type FormSectionCardProps = {
  // Cascade plays once per session for each key.
  cascadeKey: string;
  // Position in the entrance cascade.
  index: number;
  title?: string;
  optional?: boolean;
  counter?: string;
  // Tints the counter with the accent color, e.g. when a limit is reached.
  counterAccent?: boolean;
  accentColor?: string;
  children: React.ReactNode;
};

export type { FormSectionCardProps };
